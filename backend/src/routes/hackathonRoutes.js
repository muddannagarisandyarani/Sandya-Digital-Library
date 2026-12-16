const express = require('express');
const { isMongoReady } = require('../config/db');
const Hackathon = require('../models/Hackathon');
const { createEmptyHackathonSlots } = require('../utils/progressCalc');
const { hackathonUpload, saveUploadedFile, deleteUploadedFile } = require('../middleware/upload');
const { readStore, writeStore, makeId } = require('../utils/localStore');
const { recordActivity } = require('../utils/activityLogger');

const router = express.Router();

const uploadFields = hackathonUpload.fields([
  { name: 'certificates', maxCount: 5 },
  { name: 'documents', maxCount: 5 },
  { name: 'images', maxCount: 5 },
]);

function parseArrayField(val) {
  if (!val) return [];
  if (Array.isArray(val)) return val.map((v) => String(v).trim()).filter(Boolean);
  try {
    const parsed = JSON.parse(val);
    if (Array.isArray(parsed)) return parsed.map((v) => String(v).trim()).filter(Boolean);
  } catch {
    // Comma-separated fallback
  }
  return String(val)
    .split(',')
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

async function processUploadedGroups(files = {}) {
  const certificates = [];
  const documents = [];
  const images = [];

  for (const f of files.certificates || []) {
    const meta = await saveUploadedFile(f, 'hackathons');
    certificates.push({ ...meta, category: 'certificate' });
  }
  for (const f of files.documents || []) {
    const meta = await saveUploadedFile(f, 'hackathons');
    documents.push({ ...meta, category: 'document' });
  }
  for (const f of files.images || []) {
    const meta = await saveUploadedFile(f, 'hackathons');
    images.push({ ...meta, category: 'image' });
  }
  return { certificates, documents, images };
}

function sortHackathons(list) {
  return [...list].sort((a, b) => {
    const slotA = a.slotNumber ?? 9999;
    const slotB = b.slotNumber ?? 9999;
    if (slotA !== slotB) return slotA - slotB;
    return new Date(b.createdAt || 0) - new Date(a.createdAt || 0);
  });
}

router.get('/', async (_req, res, next) => {
  try {
    if (isMongoReady()) {
      let items = await Hackathon.find().lean();
      if (items.length === 0) {
        items = await Hackathon.insertMany(createEmptyHackathonSlots());
        items = items.map((i) => i.toObject());
      }
      return res.json({ success: true, data: sortHackathons(items) });
    }

    const store = readStore();
    if (!Array.isArray(store.hackathons) || store.hackathons.length === 0) {
      const now = new Date().toISOString();
      store.hackathons = createEmptyHackathonSlots().map((h) => ({
        ...h,
        _id: makeId(),
        createdAt: now,
        updatedAt: now,
      }));
      writeStore(store);
    }
    return res.json({ success: true, data: sortHackathons(store.hackathons) });
  } catch (err) {
    next(err);
  }
});

router.post('/', uploadFields, async (req, res, next) => {
  try {
    const name = String(req.body.name || '').trim();
    if (!name) {
      return res.status(400).json({ success: false, message: 'Hackathon name is required.' });
    }

    const uploaded = await processUploadedGroups(req.files);
    const payload = {
      slotNumber: null,
      isEmpty: false,
      name,
      organizer: String(req.body.organizer || '').trim(),
      problemStatement: String(req.body.problemStatement || '').trim(),
      description: String(req.body.description || '').trim(),
      theme: String(req.body.theme || '').trim(),
      teamMembers: parseArrayField(req.body.teamMembers),
      technologies: parseArrayField(req.body.technologies),
      participationDate: String(req.body.participationDate || '').trim(),
      projectDeveloped: String(req.body.projectDeveloped || '').trim(),
      outcome: String(req.body.outcome || '').trim(),
      certificates: uploaded.certificates,
      documents: uploaded.documents,
      images: uploaded.images,
    };

    if (isMongoReady()) {
      const created = await Hackathon.create(payload);
      await recordActivity({
        type: 'hackathon',
        title: created.name,
        subtitle: created.organizer || created.theme || 'Hackathon Record',
        link: '/hackathons',
        refId: String(created._id),
      });
      return res.status(201).json({ success: true, data: created });
    }

    const store = readStore();
    const now = new Date().toISOString();
    const doc = {
      ...payload,
      _id: makeId(),
      certificates: payload.certificates.map((f) => ({ ...f, _id: makeId() })),
      documents: payload.documents.map((f) => ({ ...f, _id: makeId() })),
      images: payload.images.map((f) => ({ ...f, _id: makeId() })),
      createdAt: now,
      updatedAt: now,
    };
    store.hackathons = [...(store.hackathons || []), doc];
    writeStore(store);
    await recordActivity({
      type: 'hackathon',
      title: doc.name,
      subtitle: doc.organizer || doc.theme || 'Hackathon Record',
      link: '/hackathons',
      refId: doc._id,
    });
    return res.status(201).json({ success: true, data: doc });
  } catch (err) {
    next(err);
  }
});

router.put('/:id', uploadFields, async (req, res, next) => {
  try {
    const { id } = req.params;
    const removeIds = parseRemoveIds(req.body.removeFileIds);
    const uploaded = await processUploadedGroups(req.files);

    const buildUpdated = (existing) => {
      const nextName =
        req.body.name !== undefined ? String(req.body.name).trim() : existing.name;

      const filterAndCleanup = async (arr = []) => {
        const kept = [];
        for (const f of arr) {
          if (removeIds.has(String(f._id)) || removeIds.has(String(f.filename))) {
            await deleteUploadedFile(f, 'hackathons');
          } else {
            kept.push(f);
          }
        }
        return kept;
      };

      return { nextName, filterAndCleanup };
    };

    if (isMongoReady()) {
      const existing = await Hackathon.findById(id);
      if (!existing) {
        return res.status(404).json({ success: false, message: 'Hackathon not found.' });
      }
      const { nextName, filterAndCleanup } = buildUpdated(existing);
      if (!nextName) {
        return res.status(400).json({ success: false, message: 'Hackathon name is required.' });
      }

      existing.isEmpty = false;
      existing.name = nextName;
      if (req.body.organizer !== undefined) existing.organizer = String(req.body.organizer).trim();
      if (req.body.problemStatement !== undefined)
        existing.problemStatement = String(req.body.problemStatement).trim();
      if (req.body.description !== undefined)
        existing.description = String(req.body.description).trim();
      if (req.body.theme !== undefined) existing.theme = String(req.body.theme).trim();
      if (req.body.teamMembers !== undefined)
        existing.teamMembers = parseArrayField(req.body.teamMembers);
      if (req.body.technologies !== undefined)
        existing.technologies = parseArrayField(req.body.technologies);
      if (req.body.participationDate !== undefined)
        existing.participationDate = String(req.body.participationDate).trim();
      if (req.body.projectDeveloped !== undefined)
        existing.projectDeveloped = String(req.body.projectDeveloped).trim();
      if (req.body.outcome !== undefined) existing.outcome = String(req.body.outcome).trim();

      existing.certificates = [
        ...(await filterAndCleanup(existing.certificates)),
        ...uploaded.certificates,
      ];
      existing.documents = [
        ...(await filterAndCleanup(existing.documents)),
        ...uploaded.documents,
      ];
      existing.images = [...(await filterAndCleanup(existing.images)), ...uploaded.images];

      await existing.save();
      await recordActivity({
        type: 'hackathon',
        title: existing.name,
        subtitle: existing.organizer || existing.theme || 'Updated Hackathon',
        link: '/hackathons',
        refId: String(existing._id),
      });
      return res.json({ success: true, data: existing });
    }

    const store = readStore();
    const idx = (store.hackathons || []).findIndex((h) => h._id === id);
    if (idx === -1) {
      return res.status(404).json({ success: false, message: 'Hackathon not found.' });
    }
    const existing = store.hackathons[idx];
    const { nextName, filterAndCleanup } = buildUpdated(existing);
    if (!nextName) {
      return res.status(400).json({ success: false, message: 'Hackathon name is required.' });
    }

    const addIds = (arr) => arr.map((f) => ({ ...f, _id: makeId() }));
    const updated = {
      ...existing,
      isEmpty: false,
      name: nextName,
      organizer:
        req.body.organizer !== undefined ? String(req.body.organizer).trim() : existing.organizer,
      problemStatement:
        req.body.problemStatement !== undefined
          ? String(req.body.problemStatement).trim()
          : existing.problemStatement,
      description:
        req.body.description !== undefined
          ? String(req.body.description).trim()
          : existing.description,
      theme: req.body.theme !== undefined ? String(req.body.theme).trim() : existing.theme,
      teamMembers:
        req.body.teamMembers !== undefined
          ? parseArrayField(req.body.teamMembers)
          : existing.teamMembers,
      technologies:
        req.body.technologies !== undefined
          ? parseArrayField(req.body.technologies)
          : existing.technologies,
      participationDate:
        req.body.participationDate !== undefined
          ? String(req.body.participationDate).trim()
          : existing.participationDate,
      projectDeveloped:
        req.body.projectDeveloped !== undefined
          ? String(req.body.projectDeveloped).trim()
          : existing.projectDeveloped,
      outcome: req.body.outcome !== undefined ? String(req.body.outcome).trim() : existing.outcome,
      certificates: [
        ...(await filterAndCleanup(existing.certificates)),
        ...addIds(uploaded.certificates),
      ],
      documents: [...(await filterAndCleanup(existing.documents)), ...addIds(uploaded.documents)],
      images: [...(await filterAndCleanup(existing.images)), ...addIds(uploaded.images)],
      updatedAt: new Date().toISOString(),
    };

    store.hackathons[idx] = updated;
    writeStore(store);
    await recordActivity({
      type: 'hackathon',
      title: updated.name,
      subtitle: updated.organizer || updated.theme || 'Updated Hackathon',
      link: '/hackathons',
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

    const cleanupFiles = async (doc) => {
      for (const f of [...(doc.certificates || []), ...(doc.documents || []), ...(doc.images || [])]) {
        await deleteUploadedFile(f, 'hackathons');
      }
    };

    if (isMongoReady()) {
      const existing = await Hackathon.findById(id);
      if (!existing) {
        return res.status(404).json({ success: false, message: 'Hackathon not found.' });
      }
      await cleanupFiles(existing);

      // Keep the 5 core placeholder slots intact by resetting them to empty placeholders
      if (existing.slotNumber && existing.slotNumber >= 1 && existing.slotNumber <= 5) {
        Object.assign(existing, {
          isEmpty: true,
          name: '',
          organizer: '',
          problemStatement: '',
          description: '',
          theme: '',
          teamMembers: [],
          technologies: [],
          participationDate: '',
          projectDeveloped: '',
          outcome: '',
          certificates: [],
          documents: [],
          images: [],
        });
        await existing.save();
        return res.json({ success: true, message: 'Hackathon slot cleared.', data: existing });
      }

      await Hackathon.deleteOne({ _id: id });
      return res.json({ success: true, message: 'Hackathon deleted.' });
    }

    const store = readStore();
    const idx = (store.hackathons || []).findIndex((h) => h._id === id);
    if (idx === -1) {
      return res.status(404).json({ success: false, message: 'Hackathon not found.' });
    }
    const existing = store.hackathons[idx];
    await cleanupFiles(existing);

    if (existing.slotNumber && existing.slotNumber >= 1 && existing.slotNumber <= 5) {
      store.hackathons[idx] = {
        ...existing,
        isEmpty: true,
        name: '',
        organizer: '',
        problemStatement: '',
        description: '',
        theme: '',
        teamMembers: [],
        technologies: [],
        participationDate: '',
        projectDeveloped: '',
        outcome: '',
        certificates: [],
        documents: [],
        images: [],
        updatedAt: new Date().toISOString(),
      };
      writeStore(store);
      return res.json({
        success: true,
        message: 'Hackathon slot cleared.',
        data: store.hackathons[idx],
      });
    }

    store.hackathons.splice(idx, 1);
    writeStore(store);
    return res.json({ success: true, message: 'Hackathon deleted.' });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
