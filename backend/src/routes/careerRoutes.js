const express = require('express');
const { isMongoReady } = require('../config/db');
const CareerProgress = require('../models/CareerProgress');
const { readStore, writeStore } = require('../utils/localStore');
const { recordActivity } = require('../utils/activityLogger');

const router = express.Router();

const DEFAULT_CAREER_PROGRESS = {
  key: 'primary',
  exploredRoles: [],
  targetRoles: [],
  completedRoadmapSteps: {},
  notes: {},
};

router.get('/progress', async (_req, res, next) => {
  try {
    if (isMongoReady()) {
      let prog = await CareerProgress.findOne({ key: 'primary' }).lean();
      if (!prog) {
        prog = (await CareerProgress.create(DEFAULT_CAREER_PROGRESS)).toObject();
      }
      return res.json({ success: true, data: prog });
    }

    const store = readStore();
    return res.json({
      success: true,
      data: store.careerProgress || DEFAULT_CAREER_PROGRESS,
    });
  } catch (err) {
    next(err);
  }
});

router.put('/progress', async (req, res, next) => {
  try {
    const { exploredRoles, targetRoles, completedRoadmapSteps, notes, lastViewedRole } = req.body;

    if (isMongoReady()) {
      let prog = await CareerProgress.findOne({ key: 'primary' });
      if (!prog) {
        prog = await CareerProgress.create(DEFAULT_CAREER_PROGRESS);
      }
      if (Array.isArray(exploredRoles)) prog.exploredRoles = exploredRoles;
      if (Array.isArray(targetRoles)) prog.targetRoles = targetRoles;
      if (completedRoadmapSteps && typeof completedRoadmapSteps === 'object') {
        prog.completedRoadmapSteps = completedRoadmapSteps;
      }
      if (notes && typeof notes === 'object') {
        prog.notes = notes;
      }
      await prog.save();
      if (lastViewedRole?.title) {
        await recordActivity({
          type: 'career',
          title: lastViewedRole.title,
          subtitle: 'Career Roadmap Explored',
          link: `/careers/${lastViewedRole.slug}`,
          refId: lastViewedRole.slug,
        });
      }
      return res.json({ success: true, data: prog.toObject() });
    }

    const store = readStore();
    const current = store.careerProgress || { ...DEFAULT_CAREER_PROGRESS };
    const updated = {
      ...current,
      ...(Array.isArray(exploredRoles) ? { exploredRoles } : {}),
      ...(Array.isArray(targetRoles) ? { targetRoles } : {}),
      ...(completedRoadmapSteps && typeof completedRoadmapSteps === 'object'
        ? { completedRoadmapSteps }
        : {}),
      ...(notes && typeof notes === 'object' ? { notes } : {}),
      updatedAt: new Date().toISOString(),
    };
    store.careerProgress = updated;
    writeStore(store);

    if (lastViewedRole?.title) {
      await recordActivity({
        type: 'career',
        title: lastViewedRole.title,
        subtitle: 'Career Roadmap Explored',
        link: `/careers/${lastViewedRole.slug}`,
        refId: lastViewedRole.slug,
      });
    }
    return res.json({ success: true, data: updated });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
