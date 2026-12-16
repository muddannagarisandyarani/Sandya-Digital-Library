const express = require('express');
const { isMongoReady } = require('../config/db');
const LearningCategory = require('../models/LearningCategory');
const LearningCourse = require('../models/LearningCourse');
const {
  DEFAULT_LEARNING_CATEGORIES,
  recalculateCourseProgress,
  calculateLearningAnalytics,
  normalizeTopic,
} = require('../utils/progressCalc');
const { readStore, writeStore, makeId } = require('../utils/localStore');
const { recordActivity } = require('../utils/activityLogger');

const router = express.Router();

function slugify(text) {
  return (
    String(text || '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '') || `cat-${Date.now()}`
  );
}

async function getFullState() {
  if (isMongoReady()) {
    let categories = await LearningCategory.find().sort({ order: 1, createdAt: 1 }).lean();
    if (categories.length === 0) {
      categories = (await LearningCategory.insertMany(DEFAULT_LEARNING_CATEGORIES)).map((c) =>
        c.toObject()
      );
    }
    const rawCourses = await LearningCourse.find().sort({ updatedAt: -1 }).lean();
    const courses = rawCourses.map(recalculateCourseProgress);
    const analytics = calculateLearningAnalytics(categories, courses);
    return { categories, courses, analytics };
  }

  const store = readStore();
  if (!Array.isArray(store.learningCategories) || store.learningCategories.length === 0) {
    const now = new Date().toISOString();
    store.learningCategories = DEFAULT_LEARNING_CATEGORIES.map((c) => ({
      ...c,
      _id: makeId(),
      createdAt: now,
      updatedAt: now,
    }));
    writeStore(store);
  }
  const categories = [...store.learningCategories].sort(
    (a, b) => (a.order ?? 100) - (b.order ?? 100)
  );
  const courses = (store.learningCourses || []).map(recalculateCourseProgress);
  const analytics = calculateLearningAnalytics(categories, courses);
  return { categories, courses, analytics };
}

router.get('/', async (_req, res, next) => {
  try {
    const data = await getFullState();
    return res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
});

// Categories
router.post('/categories', async (req, res, next) => {
  try {
    const name = String(req.body.name || '').trim();
    const description = String(req.body.description || '').trim();
    if (!name) {
      return res.status(400).json({ success: false, message: 'Category name is required.' });
    }
    const baseSlug = slugify(name);

    if (isMongoReady()) {
      const existing = await LearningCategory.findOne({ slug: baseSlug });
      const slug = existing ? `${baseSlug}-${Date.now().toString().slice(-4)}` : baseSlug;
      const count = await LearningCategory.countDocuments();
      const created = await LearningCategory.create({
        name,
        slug,
        description,
        isDefault: false,
        order: count + 1,
      });
      const state = await getFullState();
      return res.status(201).json({ success: true, data: created, state });
    }

    const store = readStore();
    const now = new Date().toISOString();
    const slugExists = (store.learningCategories || []).some((c) => c.slug === baseSlug);
    const created = {
      _id: makeId(),
      name,
      slug: slugExists ? `${baseSlug}-${Date.now().toString().slice(-4)}` : baseSlug,
      description,
      isDefault: false,
      order: (store.learningCategories || []).length + 1,
      createdAt: now,
      updatedAt: now,
    };
    store.learningCategories = [...(store.learningCategories || []), created];
    writeStore(store);
    const state = await getFullState();
    return res.status(201).json({ success: true, data: created, state });
  } catch (err) {
    next(err);
  }
});

router.put('/categories/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const name = req.body.name !== undefined ? String(req.body.name).trim() : undefined;
    const description =
      req.body.description !== undefined ? String(req.body.description).trim() : undefined;

    if (isMongoReady()) {
      const cat = await LearningCategory.findById(id);
      if (!cat) return res.status(404).json({ success: false, message: 'Category not found.' });
      if (name !== undefined) {
        if (!name) return res.status(400).json({ success: false, message: 'Name cannot be empty.' });
        cat.name = name;
      }
      if (description !== undefined) cat.description = description;
      await cat.save();
      const state = await getFullState();
      return res.json({ success: true, data: cat, state });
    }

    const store = readStore();
    const idx = (store.learningCategories || []).findIndex((c) => c._id === id);
    if (idx === -1) return res.status(404).json({ success: false, message: 'Category not found.' });
    if (name !== undefined && !name) {
      return res.status(400).json({ success: false, message: 'Name cannot be empty.' });
    }
    store.learningCategories[idx] = {
      ...store.learningCategories[idx],
      ...(name !== undefined ? { name } : {}),
      ...(description !== undefined ? { description } : {}),
      updatedAt: new Date().toISOString(),
    };
    writeStore(store);
    const state = await getFullState();
    return res.json({ success: true, data: store.learningCategories[idx], state });
  } catch (err) {
    next(err);
  }
});

router.delete('/categories/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    if (isMongoReady()) {
      const cat = await LearningCategory.findById(id);
      if (!cat) return res.status(404).json({ success: false, message: 'Category not found.' });
      await LearningCourse.deleteMany({ categoryId: String(id) });
      await LearningCategory.deleteOne({ _id: id });
      const state = await getFullState();
      return res.json({ success: true, state });
    }

    const store = readStore();
    const idx = (store.learningCategories || []).findIndex((c) => c._id === id);
    if (idx === -1) return res.status(404).json({ success: false, message: 'Category not found.' });
    store.learningCategories.splice(idx, 1);
    store.learningCourses = (store.learningCourses || []).filter((c) => c.categoryId !== id);
    writeStore(store);
    const state = await getFullState();
    return res.json({ success: true, state });
  } catch (err) {
    next(err);
  }
});

// Courses
router.post('/courses', async (req, res, next) => {
  try {
    const categoryId = String(req.body.categoryId || '').trim();
    const name = String(req.body.name || '').trim();
    if (!categoryId || !name) {
      return res
        .status(400)
        .json({ success: false, message: 'Category and course/topic name are required.' });
    }

    const basePayload = recalculateCourseProgress({
      categoryId,
      name,
      description: String(req.body.description || '').trim(),
      resources: Array.isArray(req.body.resources) ? req.body.resources : [],
      subtopics: Array.isArray(req.body.subtopics) ? req.body.subtopics : [],
      status: req.body.status || 'Not Started',
      completionPercentage: req.body.completionPercentage ?? 0,
      startDate: String(req.body.startDate || '').trim(),
      completionDate: String(req.body.completionDate || '').trim(),
      notes: String(req.body.notes || ''),
      topics: Array.isArray(req.body.topics) ? req.body.topics : [],
    });

    if (isMongoReady()) {
      const created = await LearningCourse.create(basePayload);
      await recordActivity({
        type: 'course',
        title: created.name,
        subtitle: `${created.completionPercentage}% • ${created.status}`,
        link: '/skills',
        refId: String(created._id),
      });
      const state = await getFullState();
      return res.status(201).json({ success: true, data: created, state });
    }

    const store = readStore();
    const now = new Date().toISOString();
    const doc = {
      ...basePayload,
      _id: makeId(),
      topics: (basePayload.topics || []).map((t) => ({ ...t, _id: makeId() })),
      createdAt: now,
      updatedAt: now,
    };
    store.learningCourses = [doc, ...(store.learningCourses || [])];
    writeStore(store);
    await recordActivity({
      type: 'course',
      title: doc.name,
      subtitle: `${doc.completionPercentage}% • ${doc.status}`,
      link: '/skills',
      refId: doc._id,
    });
    const state = await getFullState();
    return res.status(201).json({ success: true, data: doc, state });
  } catch (err) {
    next(err);
  }
});

router.put('/courses/:id', async (req, res, next) => {
  try {
    const { id } = req.params;

    if (isMongoReady()) {
      const existing = await LearningCourse.findById(id);
      if (!existing) return res.status(404).json({ success: false, message: 'Course not found.' });

      const merged = recalculateCourseProgress({
        ...existing.toObject(),
        ...(req.body.categoryId !== undefined ? { categoryId: String(req.body.categoryId) } : {}),
        ...(req.body.name !== undefined ? { name: String(req.body.name).trim() } : {}),
        ...(req.body.description !== undefined
          ? { description: String(req.body.description).trim() }
          : {}),
        ...(req.body.resources !== undefined ? { resources: req.body.resources } : {}),
        ...(req.body.subtopics !== undefined ? { subtopics: req.body.subtopics } : {}),
        ...(req.body.status !== undefined ? { status: req.body.status } : {}),
        ...(req.body.completionPercentage !== undefined
          ? { completionPercentage: req.body.completionPercentage }
          : {}),
        ...(req.body.startDate !== undefined
          ? { startDate: String(req.body.startDate).trim() }
          : {}),
        ...(req.body.completionDate !== undefined
          ? { completionDate: String(req.body.completionDate).trim() }
          : {}),
        ...(req.body.notes !== undefined ? { notes: String(req.body.notes) } : {}),
        ...(req.body.topics !== undefined ? { topics: req.body.topics } : {}),
      });

      if (!merged.name) {
        return res.status(400).json({ success: false, message: 'Course name cannot be empty.' });
      }

      Object.assign(existing, merged);
      await existing.save();
      await recordActivity({
        type: 'course',
        title: existing.name,
        subtitle: `${existing.completionPercentage}% • ${existing.status}`,
        link: '/skills',
        refId: String(existing._id),
      });
      const state = await getFullState();
      return res.json({ success: true, data: existing, state });
    }

    const store = readStore();
    const idx = (store.learningCourses || []).findIndex((c) => c._id === id);
    if (idx === -1) return res.status(404).json({ success: false, message: 'Course not found.' });
    const existing = store.learningCourses[idx];

    const merged = recalculateCourseProgress({
      ...existing,
      ...(req.body.categoryId !== undefined ? { categoryId: String(req.body.categoryId) } : {}),
      ...(req.body.name !== undefined ? { name: String(req.body.name).trim() } : {}),
      ...(req.body.description !== undefined
        ? { description: String(req.body.description).trim() }
        : {}),
      ...(req.body.resources !== undefined ? { resources: req.body.resources } : {}),
      ...(req.body.subtopics !== undefined ? { subtopics: req.body.subtopics } : {}),
      ...(req.body.status !== undefined ? { status: req.body.status } : {}),
      ...(req.body.completionPercentage !== undefined
        ? { completionPercentage: req.body.completionPercentage }
        : {}),
      ...(req.body.startDate !== undefined ? { startDate: String(req.body.startDate).trim() } : {}),
      ...(req.body.completionDate !== undefined
        ? { completionDate: String(req.body.completionDate).trim() }
        : {}),
      ...(req.body.notes !== undefined ? { notes: String(req.body.notes) } : {}),
      ...(req.body.topics !== undefined ? { topics: req.body.topics } : {}),
      updatedAt: new Date().toISOString(),
    });

    if (!merged.name) {
      return res.status(400).json({ success: false, message: 'Course name cannot be empty.' });
    }

    merged.topics = (merged.topics || []).map((t) => ({ ...t, _id: t._id || makeId() }));
    store.learningCourses[idx] = merged;
    writeStore(store);
    await recordActivity({
      type: 'course',
      title: merged.name,
      subtitle: `${merged.completionPercentage}% • ${merged.status}`,
      link: '/skills',
      refId: merged._id,
    });
    const state = await getFullState();
    return res.json({ success: true, data: merged, state });
  } catch (err) {
    next(err);
  }
});

router.delete('/courses/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    if (isMongoReady()) {
      const deleted = await LearningCourse.findByIdAndDelete(id);
      if (!deleted) return res.status(404).json({ success: false, message: 'Course not found.' });
      const state = await getFullState();
      return res.json({ success: true, state });
    }

    const store = readStore();
    const idx = (store.learningCourses || []).findIndex((c) => c._id === id);
    if (idx === -1) return res.status(404).json({ success: false, message: 'Course not found.' });
    store.learningCourses.splice(idx, 1);
    writeStore(store);
    const state = await getFullState();
    return res.json({ success: true, state });
  } catch (err) {
    next(err);
  }
});

// Topics inside a course
router.post('/courses/:courseId/topics', async (req, res, next) => {
  try {
    const { courseId } = req.params;
    const title = String(req.body.title || '').trim();
    if (!title) {
      return res.status(400).json({ success: false, message: 'Topic title is required.' });
    }
    const topicPayload = normalizeTopic({ ...req.body, title });

    if (isMongoReady()) {
      const course = await LearningCourse.findById(courseId);
      if (!course) return res.status(404).json({ success: false, message: 'Course not found.' });
      course.topics.push(topicPayload);
      const recalculated = recalculateCourseProgress(course.toObject());
      course.topics = recalculated.topics;
      course.completionPercentage = recalculated.completionPercentage;
      course.status = recalculated.status;
      await course.save();

      await recordActivity({
        type: 'topic',
        title: topicPayload.title,
        subtitle: `${course.name} • ${topicPayload.progress}%`,
        link: '/skills',
        refId: `${courseId}:${course.topics[course.topics.length - 1]._id}`,
      });
      const state = await getFullState();
      return res.status(201).json({ success: true, data: course, state });
    }

    const store = readStore();
    const idx = (store.learningCourses || []).findIndex((c) => c._id === courseId);
    if (idx === -1) return res.status(404).json({ success: false, message: 'Course not found.' });
    const newTopic = { ...topicPayload, _id: makeId() };
    const updatedCourse = recalculateCourseProgress({
      ...store.learningCourses[idx],
      topics: [...(store.learningCourses[idx].topics || []), newTopic],
      updatedAt: new Date().toISOString(),
    });
    store.learningCourses[idx] = updatedCourse;
    writeStore(store);

    await recordActivity({
      type: 'topic',
      title: newTopic.title,
      subtitle: `${updatedCourse.name} • ${newTopic.progress}%`,
      link: '/skills',
      refId: `${courseId}:${newTopic._id}`,
    });
    const state = await getFullState();
    return res.status(201).json({ success: true, data: updatedCourse, state });
  } catch (err) {
    next(err);
  }
});

router.put('/courses/:courseId/topics/:topicId', async (req, res, next) => {
  try {
    const { courseId, topicId } = req.params;

    if (isMongoReady()) {
      const course = await LearningCourse.findById(courseId);
      if (!course) return res.status(404).json({ success: false, message: 'Course not found.' });
      const tIdx = course.topics.findIndex((t) => String(t._id) === topicId);
      if (tIdx === -1) return res.status(404).json({ success: false, message: 'Topic not found.' });

      const current = course.topics[tIdx].toObject();
      const updatedTopic = normalizeTopic({
        ...current,
        ...req.body,
        _id: current._id,
        updatedAt: new Date().toISOString(),
      });
      if (!updatedTopic.title) {
        return res.status(400).json({ success: false, message: 'Topic title cannot be empty.' });
      }
      course.topics[tIdx] = updatedTopic;
      const recalculated = recalculateCourseProgress(course.toObject());
      course.topics = recalculated.topics;
      course.completionPercentage = recalculated.completionPercentage;
      course.status = recalculated.status;
      await course.save();

      await recordActivity({
        type: 'topic',
        title: updatedTopic.title,
        subtitle: `${course.name} • ${updatedTopic.progress}%`,
        link: '/skills',
        refId: `${courseId}:${topicId}`,
      });
      const state = await getFullState();
      return res.json({ success: true, data: course, state });
    }

    const store = readStore();
    const cIdx = (store.learningCourses || []).findIndex((c) => c._id === courseId);
    if (cIdx === -1) return res.status(404).json({ success: false, message: 'Course not found.' });
    const course = store.learningCourses[cIdx];
    const tIdx = (course.topics || []).findIndex((t) => t._id === topicId);
    if (tIdx === -1) return res.status(404).json({ success: false, message: 'Topic not found.' });

    const updatedTopic = normalizeTopic({
      ...course.topics[tIdx],
      ...req.body,
      _id: topicId,
      updatedAt: new Date().toISOString(),
    });
    if (!updatedTopic.title) {
      return res.status(400).json({ success: false, message: 'Topic title cannot be empty.' });
    }
    const nextTopics = [...course.topics];
    nextTopics[tIdx] = updatedTopic;
    const updatedCourse = recalculateCourseProgress({
      ...course,
      topics: nextTopics,
      updatedAt: new Date().toISOString(),
    });
    store.learningCourses[cIdx] = updatedCourse;
    writeStore(store);

    await recordActivity({
      type: 'topic',
      title: updatedTopic.title,
      subtitle: `${updatedCourse.name} • ${updatedTopic.progress}%`,
      link: '/skills',
      refId: `${courseId}:${topicId}`,
    });
    const state = await getFullState();
    return res.json({ success: true, data: updatedCourse, state });
  } catch (err) {
    next(err);
  }
});

router.delete('/courses/:courseId/topics/:topicId', async (req, res, next) => {
  try {
    const { courseId, topicId } = req.params;

    if (isMongoReady()) {
      const course = await LearningCourse.findById(courseId);
      if (!course) return res.status(404).json({ success: false, message: 'Course not found.' });
      course.topics = course.topics.filter((t) => String(t._id) !== topicId);
      const recalculated = recalculateCourseProgress(course.toObject());
      course.topics = recalculated.topics;
      course.completionPercentage = recalculated.completionPercentage;
      course.status = recalculated.status;
      await course.save();
      const state = await getFullState();
      return res.json({ success: true, data: course, state });
    }

    const store = readStore();
    const cIdx = (store.learningCourses || []).findIndex((c) => c._id === courseId);
    if (cIdx === -1) return res.status(404).json({ success: false, message: 'Course not found.' });
    const course = store.learningCourses[cIdx];
    const updatedCourse = recalculateCourseProgress({
      ...course,
      topics: (course.topics || []).filter((t) => t._id !== topicId),
      updatedAt: new Date().toISOString(),
    });
    store.learningCourses[cIdx] = updatedCourse;
    writeStore(store);
    const state = await getFullState();
    return res.json({ success: true, data: updatedCourse, state });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
