const express = require('express');
const { isMongoReady } = require('../config/db');
const Profile = require('../models/Profile');
const { DEFAULT_PROFILE } = require('../utils/progressCalc');
const { readStore, writeStore, makeId } = require('../utils/localStore');

const router = express.Router();

router.get('/', async (_req, res, next) => {
  try {
    if (isMongoReady()) {
      let profile = await Profile.findOne({ key: 'primary' }).lean();
      if (!profile) {
        profile = (await Profile.create(DEFAULT_PROFILE)).toObject();
      }
      return res.json({ success: true, data: profile });
    }

    const store = readStore();
    return res.json({ success: true, data: store.profile });
  } catch (err) {
    next(err);
  }
});

router.put('/', async (req, res, next) => {
  try {
    const allowedFields = [
      'name',
      'rollNo',
      'branch',
      'section',
      'degree',
      'college',
      'graduationYear',
      'assistantProfessor',
      'quote',
      'photo',
      'github',
      'linkedin',
      'portfolio',
    ];
    const updates = {};
    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updates[field] = String(req.body[field]).trim();
      }
    }

    if (!updates.name && updates.name !== undefined) {
      return res.status(400).json({ success: false, message: 'Student name cannot be empty.' });
    }

    if (isMongoReady()) {
      let profile = await Profile.findOne({ key: 'primary' });
      if (!profile) {
        profile = await Profile.create({ ...DEFAULT_PROFILE, ...updates });
      } else {
        Object.assign(profile, updates);
        await profile.save();
      }
      return res.json({ success: true, data: profile.toObject() });
    }

    const store = readStore();
    store.profile = {
      ...DEFAULT_PROFILE,
      ...(store.profile || {}),
      ...updates,
      _id: store.profile?._id || makeId(),
      updatedAt: new Date().toISOString(),
    };
    writeStore(store);
    return res.json({ success: true, data: store.profile });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
