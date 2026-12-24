const express = require('express');
const { isMongoReady } = require('../config/db');
const LearningCategory = require('../models/LearningCategory');
const LearningCourse = require('../models/LearningCourse');
const Certification = require('../models/Certification');
const Project = require('../models/Project');
const Hackathon = require('../models/Hackathon');
const CareerProgress = require('../models/CareerProgress');
const RecentActivity = require('../models/RecentActivity');
const {
  DEFAULT_LEARNING_CATEGORIES,
  createDefaultProjects,
  calculateLearningAnalytics,
} = require('../utils/progressCalc');
const { readStore, writeStore, makeId } = require('../utils/localStore');
const { recordActivity } = require('../utils/activityLogger');

const router = express.Router();

router.get('/summary', async (_req, res, next) => {
  try {
    if (isMongoReady()) {
      let categories = await LearningCategory.find().sort({ order: 1, createdAt: 1 }).lean();
      if (categories.length === 0) {
        categories = await LearningCategory.insertMany(DEFAULT_LEARNING_CATEGORIES);
      }
      if ((await Project.countDocuments()) === 0) {
        await Project.insertMany(createDefaultProjects());
      }
      const [courses, certCount, projectCount, filledHackathons, careerProg, activities] =
        await Promise.all([
          LearningCourse.find().lean(),
          Certification.countDocuments(),
          Project.countDocuments(),
          Hackathon.countDocuments({ isEmpty: false }),
          CareerProgress.findOne({ key: 'primary' }).lean(),
          RecentActivity.find().sort({ accessedAt: -1 }).limit(16).lean(),
        ]);

      const learning = calculateLearningAnalytics(categories, courses);
      const exploredCount = careerProg?.exploredRoles?.length || 0;
      const careerProgressPct = Math.min(100, Math.round((exploredCount / 14) * 100));

      return res.json({
        success: true,
        data: {
          learning,
          totalCertifications: certCount,
          totalProjects: projectCount,
          totalHackathonsFilled: filledHackathons,
          careerPreparation: {
            exploredRoles: exploredCount,
            totalRoles: 14,
            progressPercentage: careerProgressPct,
            targetRoles: careerProg?.targetRoles || [],
          },
          recentActivity: activities,
        },
      });
    }

    const store = readStore();
    if (!store.projectsSeeded && (store.projects || []).length === 0) {
      const now = new Date().toISOString();
      store.projects = createDefaultProjects().map((p) => ({
        ...p,
        _id: makeId(),
        createdAt: now,
        updatedAt: now,
      }));
      store.projectsSeeded = true;
      writeStore(store);
    }
    const learning = calculateLearningAnalytics(
      store.learningCategories || [],
      store.learningCourses || []
    );
    const filledHackathons = (store.hackathons || []).filter((h) => !h.isEmpty).length;
    const exploredCount = store.careerProgress?.exploredRoles?.length || 0;

    return res.json({
      success: true,
      data: {
        learning,
        totalCertifications: (store.certifications || []).length,
        totalProjects: (store.projects || []).length,
        totalHackathonsFilled: filledHackathons,
        careerPreparation: {
          exploredRoles: exploredCount,
          totalRoles: 14,
          progressPercentage: Math.min(100, Math.round((exploredCount / 14) * 100)),
          targetRoles: store.careerProgress?.targetRoles || [],
        },
        recentActivity: (store.recentActivity || []).slice(0, 16),
      },
    });
  } catch (err) {
    next(err);
  }
});

router.post('/activity', async (req, res, next) => {
  try {
    const { type, title, subtitle, link, isExternal, refId } = req.body;
    if (!type || !title) {
      return res.status(400).json({ success: false, message: 'Activity type and title are required.' });
    }
    const entry = await recordActivity({ type, title, subtitle, link, isExternal, refId });
    return res.status(201).json({ success: true, data: entry });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
