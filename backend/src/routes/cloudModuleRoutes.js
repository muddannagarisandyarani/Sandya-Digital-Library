const express = require('express');
const { isMongoReady } = require('../config/db');
const CloudModule = require('../models/CloudModule');
const { createDefaultCloudModules } = require('../utils/progressCalc');
const { readStore, writeStore, makeId } = require('../utils/localStore');

const router = express.Router();

function sortModules(list = []) {
  return [...list].sort((a, b) => a.moduleNumber - b.moduleNumber);
}

function parseModuleNumber(param) {
  const num = Number(param);
  if (!Number.isInteger(num) || num < 1 || num > 5) return null;
  return num;
}

async function ensureLocalModules(store) {
  if (!Array.isArray(store.cloudModules) || store.cloudModules.length === 0) {
    const now = new Date().toISOString();
    store.cloudModules = createDefaultCloudModules().map((mod) => ({
      ...mod,
      _id: makeId(),
      topics: mod.topics.map((t) => ({ ...t, _id: makeId() })),
      createdAt: now,
      updatedAt: now,
    }));
    writeStore(store);
  }
  return store.cloudModules;
}

router.get('/', async (_req, res, next) => {
  try {
    if (isMongoReady()) {
      let modules = await CloudModule.find().sort({ moduleNumber: 1 }).lean();
      if (modules.length === 0) {
        modules = (await CloudModule.insertMany(createDefaultCloudModules())).map((m) =>
          m.toObject()
        );
      }
      return res.json({ success: true, data: sortModules(modules) });
    }

    const store = readStore();
    const modules = await ensureLocalModules(store);
    return res.json({ success: true, data: sortModules(modules) });
  } catch (err) {
    next(err);
  }
});

router.put('/:moduleNumber', async (req, res, next) => {
  try {
    const moduleNumber = parseModuleNumber(req.params.moduleNumber);
    if (!moduleNumber) {
      return res.status(400).json({ success: false, message: 'Module number must be between 1 and 5.' });
    }

    const title = req.body.title !== undefined ? String(req.body.title).trim() : undefined;
    const subtitle = req.body.subtitle !== undefined ? String(req.body.subtitle).trim() : undefined;
    const description =
      req.body.description !== undefined ? String(req.body.description).trim() : undefined;

    if (title !== undefined && !title) {
      return res.status(400).json({ success: false, message: 'Module title cannot be empty.' });
    }

    if (isMongoReady()) {
      const mod = await CloudModule.findOne({ moduleNumber });
      if (!mod) return res.status(404).json({ success: false, message: 'Module not found.' });
      if (title !== undefined) mod.title = title;
      if (subtitle !== undefined) mod.subtitle = subtitle;
      if (description !== undefined) mod.description = description;
      await mod.save();
      const all = await CloudModule.find().sort({ moduleNumber: 1 }).lean();
      return res.json({ success: true, data: mod, modules: all });
    }

    const store = readStore();
    const modules = await ensureLocalModules(store);
    const idx = modules.findIndex((m) => m.moduleNumber === moduleNumber);
    if (idx === -1) return res.status(404).json({ success: false, message: 'Module not found.' });

    modules[idx] = {
      ...modules[idx],
      ...(title !== undefined ? { title } : {}),
      ...(subtitle !== undefined ? { subtitle } : {}),
      ...(description !== undefined ? { description } : {}),
      updatedAt: new Date().toISOString(),
    };
    store.cloudModules = sortModules(modules);
    writeStore(store);
    return res.json({ success: true, data: modules[idx], modules: store.cloudModules });
  } catch (err) {
    next(err);
  }
});

router.post('/:moduleNumber/topics', async (req, res, next) => {
  try {
    const moduleNumber = parseModuleNumber(req.params.moduleNumber);
    if (!moduleNumber) {
      return res.status(400).json({ success: false, message: 'Module number must be between 1 and 5.' });
    }

    const title = String(req.body.title || '').trim();
    if (!title) {
      return res.status(400).json({ success: false, message: 'Topic title is required.' });
    }

    const topicPayload = {
      title,
      description: String(req.body.description || '').trim(),
      status: ['Not Started', 'In Progress', 'Completed'].includes(req.body.status)
        ? req.body.status
        : 'Not Started',
      isPlaceholder: Boolean(req.body.isPlaceholder),
    };

    if (isMongoReady()) {
      const mod = await CloudModule.findOne({ moduleNumber });
      if (!mod) return res.status(404).json({ success: false, message: 'Module not found.' });
      mod.topics.push(topicPayload);
      await mod.save();
      const all = await CloudModule.find().sort({ moduleNumber: 1 }).lean();
      return res.status(201).json({ success: true, data: mod, modules: all });
    }

    const store = readStore();
    const modules = await ensureLocalModules(store);
    const idx = modules.findIndex((m) => m.moduleNumber === moduleNumber);
    if (idx === -1) return res.status(404).json({ success: false, message: 'Module not found.' });

    const now = new Date().toISOString();
    const newTopic = { ...topicPayload, _id: makeId(), createdAt: now, updatedAt: now };
    modules[idx] = {
      ...modules[idx],
      topics: [...(modules[idx].topics || []), newTopic],
      updatedAt: now,
    };
    store.cloudModules = sortModules(modules);
    writeStore(store);
    return res.status(201).json({ success: true, data: modules[idx], modules: store.cloudModules });
  } catch (err) {
    next(err);
  }
});

router.put('/:moduleNumber/topics/:topicId', async (req, res, next) => {
  try {
    const moduleNumber = parseModuleNumber(req.params.moduleNumber);
    if (!moduleNumber) {
      return res.status(400).json({ success: false, message: 'Module number must be between 1 and 5.' });
    }
    const { topicId } = req.params;

    if (isMongoReady()) {
      const mod = await CloudModule.findOne({ moduleNumber });
      if (!mod) return res.status(404).json({ success: false, message: 'Module not found.' });
      const tIdx = mod.topics.findIndex((t) => String(t._id) === topicId);
      if (tIdx === -1) return res.status(404).json({ success: false, message: 'Topic not found in this module.' });

      if (req.body.title !== undefined) {
        const nextTitle = String(req.body.title).trim();
        if (!nextTitle) return res.status(400).json({ success: false, message: 'Topic title cannot be empty.' });
        mod.topics[tIdx].title = nextTitle;
      }
      if (req.body.description !== undefined) mod.topics[tIdx].description = String(req.body.description).trim();
      if (['Not Started', 'In Progress', 'Completed'].includes(req.body.status)) {
        mod.topics[tIdx].status = req.body.status;
      }
      if (req.body.isPlaceholder !== undefined) {
        mod.topics[tIdx].isPlaceholder = Boolean(req.body.isPlaceholder);
      } else if (req.body.title !== undefined) {
        mod.topics[tIdx].isPlaceholder = false;
      }

      await mod.save();
      const all = await CloudModule.find().sort({ moduleNumber: 1 }).lean();
      return res.json({ success: true, data: mod, modules: all });
    }

    const store = readStore();
    const modules = await ensureLocalModules(store);
    const mIdx = modules.findIndex((m) => m.moduleNumber === moduleNumber);
    if (mIdx === -1) return res.status(404).json({ success: false, message: 'Module not found.' });

    const topics = modules[mIdx].topics || [];
    const tIdx = topics.findIndex((t) => String(t._id) === topicId);
    if (tIdx === -1) return res.status(404).json({ success: false, message: 'Topic not found in this module.' });

    const nextTitle = req.body.title !== undefined ? String(req.body.title).trim() : topics[tIdx].title;
    if (!nextTitle) return res.status(400).json({ success: false, message: 'Topic title cannot be empty.' });

    const now = new Date().toISOString();
    topics[tIdx] = {
      ...topics[tIdx],
      title: nextTitle,
      description:
        req.body.description !== undefined
          ? String(req.body.description).trim()
          : topics[tIdx].description,
      status: ['Not Started', 'In Progress', 'Completed'].includes(req.body.status)
        ? req.body.status
        : topics[tIdx].status,
      isPlaceholder:
        req.body.isPlaceholder !== undefined
          ? Boolean(req.body.isPlaceholder)
          : req.body.title !== undefined
          ? false
          : topics[tIdx].isPlaceholder,
      updatedAt: now,
    };
    modules[mIdx] = { ...modules[mIdx], topics, updatedAt: now };
    store.cloudModules = sortModules(modules);
    writeStore(store);
    return res.json({ success: true, data: modules[mIdx], modules: store.cloudModules });
  } catch (err) {
    next(err);
  }
});

router.delete('/:moduleNumber/topics/:topicId', async (req, res, next) => {
  try {
    const moduleNumber = parseModuleNumber(req.params.moduleNumber);
    if (!moduleNumber) {
      return res.status(400).json({ success: false, message: 'Module number must be between 1 and 5.' });
    }
    const { topicId } = req.params;

    if (isMongoReady()) {
      const mod = await CloudModule.findOne({ moduleNumber });
      if (!mod) return res.status(404).json({ success: false, message: 'Module not found.' });
      mod.topics = mod.topics.filter((t) => String(t._id) !== topicId);
      await mod.save();
      const all = await CloudModule.find().sort({ moduleNumber: 1 }).lean();
      return res.json({ success: true, data: mod, modules: all });
    }

    const store = readStore();
    const modules = await ensureLocalModules(store);
    const mIdx = modules.findIndex((m) => m.moduleNumber === moduleNumber);
    if (mIdx === -1) return res.status(404).json({ success: false, message: 'Module not found.' });

    modules[mIdx] = {
      ...modules[mIdx],
      topics: (modules[mIdx].topics || []).filter((t) => String(t._id) !== topicId),
      updatedAt: new Date().toISOString(),
    };
    store.cloudModules = sortModules(modules);
    writeStore(store);
    return res.json({ success: true, data: modules[mIdx], modules: store.cloudModules });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
