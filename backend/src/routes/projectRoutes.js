const express = require('express');
const { isMongoReady } = require('../config/db');
const Project = require('../models/Project');
const { projectUpload, saveUploadedFile, deleteUploadedFile } = require('../middleware/upload');
const { readStore, writeStore, makeId } = require('../utils/localStore');
const { createDefaultProjects } = require('../utils/progressCalc');
const { recordActivity } = require('../utils/activityLogger');

const router = express.Router();

function parseList(val) {
  if (!val) return [];
  if (Array.isArray(val)) return val.map((v) => String(v).trim()).filter(Boolean);
  try {
    const parsed = JSON.parse(val);
    if (Array.isArray(parsed)) return parsed.map((v) => String(v).trim()).filter(Boolean);
  } catch {
    // Fallback comma/newline split
  }
  return String(val)
    .split(/[,\n]/)
    .map((v) => v.trim())
    .filter(Boolean);
}

function parseRemoveIds(val) {
  if (!val) return new Set();
  try {
    const parsed = Array.isArray(val) ? val : JSON.parse(val);
    return new Set((Array.isArray(parsed) ? parsed : []).map(String));
  } catch {
    return new Set();
  }
}

async function ensureDefaultProjectsMongo() {
  const count = await Project.countDocuments();
  if (count > 0) return;
  const defaults = createDefaultProjects();
  for (const item of defaults) {
    const exists = await Project.findOne({
      $or: [{ seedKey: item.seedKey }, { name: item.name }],
    }).lean();
    if (!exists) {
      await Project.create(item);
    }
  }
}

function ensureDefaultProjectsLocal(store) {
  if (store.projectsSeeded) return store.projects || [];
  const defaults = createDefaultProjects();
  const existing = store.projects || [];
  const existingKeys = new Set(existing.map((p) => p.seedKey || p.name.toLowerCase()));
  const now = new Date().toISOString();
  const toAdd = defaults
    .filter((d) => !existingKeys.has(d.seedKey) && !existingKeys.has(d.name.toLowerCase()))
    .map((d) => ({ ...d, _id: makeId(), createdAt: now, updatedAt: now }));
  store.projects = [...existing, ...toAdd];
  store.projectsSeeded = true;
  writeStore(store);
  return store.projects;
}

router.get('/', async (_req, res, next) => {
  try {
    if (isMongoReady()) {
      await ensureDefaultProjectsMongo();
      const projects = await Project.find().sort({ createdAt: 1 }).lean();
      return res.json({ success: true, data: projects });
    }
    const store = readStore();
    const projects = ensureDefaultProjectsLocal(store);
    return res.json({ success: true, data: projects });
  } catch (err) {
    next(err);
  }
});

router.post('/', projectUpload.array('screenshots', 10), async (req, res, next) => {
  try {
    const name = String(req.body.name || '').trim();
    if (!name) {
      return res.status(400).json({ success: false, message: 'Project name is required.' });
    }

    const screenshots = [];
    for (const file of req.files || []) {
      screenshots.push(await saveUploadedFile(file, 'projects'));
    }

    const payload = {
      name,
      description: String(req.body.description || '').trim(),
      problemStatement: String(req.body.problemStatement || '').trim(),
      technologies: parseList(req.body.technologies),
      category: String(req.body.category || 'General').trim(),
      githubUrl: String(req.body.githubUrl || '').trim(),
      liveUrl: String(req.body.liveUrl || '').trim(),
      keyFeatures: parseList(req.body.keyFeatures),
      achievement: String(req.body.achievement || '').trim(),
      status: req.body.status || 'In Progress',
      outcomes: String(req.body.outcomes || '').trim(),
      screenshots,
    };

    if (isMongoReady()) {
      const created = await Project.create(payload);
      await recordActivity({
        type: 'project',
        title: created.name,
        subtitle: created.category || created.status,
        link: '/projects',
        refId: String(created._id),
      });
      return res.status(201).json({ success: true, data: created });
    }

    const store = readStore();
    const now = new Date().toISOString();
    const doc = {
      ...payload,
      _id: makeId(),
      screenshots: payload.screenshots.map((s) => ({ ...s, _id: makeId() })),
      createdAt: now,
      updatedAt: now,
    };
    store.projects = [doc, ...(store.projects || [])];
    writeStore(store);
    await recordActivity({
      type: 'project',
      title: doc.name,
      subtitle: doc.category || doc.status,
      link: '/projects',
      refId: doc._id,
    });
    return res.status(201).json({ success: true, data: doc });
  } catch (err) {
    next(err);
  }
});

router.put('/:id', projectUpload.array('screenshots', 10), async (req, res, next) => {
  try {
    const { id } = req.params;
    const removeIds = parseRemoveIds(req.body.removeScreenshotIds);
    const addedScreenshots = [];
    for (const file of req.files || []) {
      addedScreenshots.push(await saveUploadedFile(file, 'projects'));
    }

    if (isMongoReady()) {
      const existing = await Project.findById(id);
      if (!existing) {
        return res.status(404).json({ success: false, message: 'Project not found.' });
      }
      const nextName = req.body.name !== undefined ? String(req.body.name).trim() : existing.name;
      if (!nextName) {
        return res.status(400).json({ success: false, message: 'Project name cannot be empty.' });
      }

      const kept = [];
      for (const s of existing.screenshots || []) {
        if (removeIds.has(String(s._id)) || removeIds.has(String(s.filename))) {
          await deleteUploadedFile(s, 'projects');
        } else {
          kept.push(s);
        }
      }

      existing.name = nextName;
      if (req.body.description !== undefined)
        existing.description = String(req.body.description).trim();
      if (req.body.problemStatement !== undefined)
        existing.problemStatement = String(req.body.problemStatement).trim();
      if (req.body.technologies !== undefined)
        existing.technologies = parseList(req.body.technologies);
      if (req.body.category !== undefined) existing.category = String(req.body.category).trim();
      if (req.body.githubUrl !== undefined) existing.githubUrl = String(req.body.githubUrl).trim();
      if (req.body.liveUrl !== undefined) existing.liveUrl = String(req.body.liveUrl).trim();
      if (req.body.keyFeatures !== undefined)
        existing.keyFeatures = parseList(req.body.keyFeatures);
      if (req.body.achievement !== undefined)
        existing.achievement = String(req.body.achievement).trim();
      if (req.body.status !== undefined) existing.status = req.body.status;
      if (req.body.outcomes !== undefined) existing.outcomes = String(req.body.outcomes).trim();
      existing.screenshots = [...kept, ...addedScreenshots];

      await existing.save();
      await recordActivity({
        type: 'project',
        title: existing.name,
        subtitle: `Updated • ${existing.status}`,
        link: '/projects',
        refId: String(existing._id),
      });
      return res.json({ success: true, data: existing });
    }

    const store = readStore();
    const idx = (store.projects || []).findIndex((p) => p._id === id);
    if (idx === -1) {
      return res.status(404).json({ success: false, message: 'Project not found.' });
    }
    const existing = store.projects[idx];
    const nextName = req.body.name !== undefined ? String(req.body.name).trim() : existing.name;
    if (!nextName) {
      return res.status(400).json({ success: false, message: 'Project name cannot be empty.' });
    }

    const kept = [];
    for (const s of existing.screenshots || []) {
      if (removeIds.has(String(s._id)) || removeIds.has(String(s.filename))) {
        await deleteUploadedFile(s, 'projects');
      } else {
        kept.push(s);
      }
    }

    const updated = {
      ...existing,
      name: nextName,
      description:
        req.body.description !== undefined
          ? String(req.body.description).trim()
          : existing.description,
      problemStatement:
        req.body.problemStatement !== undefined
          ? String(req.body.problemStatement).trim()
          : existing.problemStatement,
      technologies:
        req.body.technologies !== undefined
          ? parseList(req.body.technologies)
          : existing.technologies,
      category:
        req.body.category !== undefined ? String(req.body.category).trim() : existing.category,
      githubUrl:
        req.body.githubUrl !== undefined ? String(req.body.githubUrl).trim() : existing.githubUrl,
      liveUrl: req.body.liveUrl !== undefined ? String(req.body.liveUrl).trim() : existing.liveUrl,
      keyFeatures:
        req.body.keyFeatures !== undefined
          ? parseList(req.body.keyFeatures)
          : existing.keyFeatures,
      achievement:
        req.body.achievement !== undefined
          ? String(req.body.achievement).trim()
          : existing.achievement,
      status: req.body.status !== undefined ? req.body.status : existing.status,
      outcomes:
        req.body.outcomes !== undefined ? String(req.body.outcomes).trim() : existing.outcomes,
      screenshots: [...kept, ...addedScreenshots.map((s) => ({ ...s, _id: makeId() }))],
      updatedAt: new Date().toISOString(),
    };
    store.projects[idx] = updated;
    writeStore(store);
    await recordActivity({
      type: 'project',
      title: updated.name,
      subtitle: `Updated • ${updated.status}`,
      link: '/projects',
      refId: updated._id,
    });
    return res.json({ success: true, data: updated });
  } catch (err) {
    next(err);
  }
});

router.delete('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;

    if (isMongoReady()) {
      const existing = await Project.findById(id);
      if (!existing) {
        return res.status(404).json({ success: false, message: 'Project not found.' });
      }
      for (const s of existing.screenshots || []) {
        await deleteUploadedFile(s, 'projects');
      }
      await Project.deleteOne({ _id: id });
      return res.json({ success: true, message: 'Project deleted successfully.' });
    }

    const store = readStore();
    const idx = (store.projects || []).findIndex((p) => p._id === id);
    if (idx === -1) {
      return res.status(404).json({ success: false, message: 'Project not found.' });
    }
    for (const s of store.projects[idx].screenshots || []) {
      await deleteUploadedFile(s, 'projects');
    }
    store.projects.splice(idx, 1);
    writeStore(store);
    return res.json({ success: true, message: 'Project deleted successfully.' });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
