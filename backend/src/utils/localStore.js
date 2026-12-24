const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const {
  DEFAULT_PROFILE,
  DEFAULT_LEARNING_CATEGORIES,
  createEmptyHackathonSlots,
  createDefaultProjects,
  createDefaultCloudModules,
} = require('./progressCalc');

const DATA_DIR = path.join(__dirname, '..', '..', '.data');
const UPLOADS_DIR = path.join(DATA_DIR, 'uploads');
const STORE_PATH = path.join(DATA_DIR, 'store.json');

function ensureDirs() {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  if (!fs.existsSync(UPLOADS_DIR)) fs.mkdirSync(UPLOADS_DIR, { recursive: true });
}

function makeId() {
  return crypto.randomBytes(12).toString('hex');
}

function buildInitialStore() {
  const now = new Date().toISOString();
  return {
    profile: { ...DEFAULT_PROFILE, _id: makeId(), createdAt: now, updatedAt: now },
    hackathons: createEmptyHackathonSlots().map((h) => ({
      ...h,
      _id: makeId(),
      createdAt: now,
      updatedAt: now,
    })),
    projects: createDefaultProjects().map((p) => ({
      ...p,
      _id: makeId(),
      createdAt: now,
      updatedAt: now,
    })),
    projectsSeeded: true,
    learningCategories: DEFAULT_LEARNING_CATEGORIES.map((c) => ({
      ...c,
      _id: makeId(),
      createdAt: now,
      updatedAt: now,
    })),
    learningCourses: [],
    cloudModules: createDefaultCloudModules().map((mod) => ({
      ...mod,
      _id: makeId(),
      topics: mod.topics.map((t) => ({ ...t, _id: makeId() })),
      createdAt: now,
      updatedAt: now,
    })),
    certifications: [],
    careerProgress: {
      key: 'primary',
      exploredRoles: [],
      targetRoles: [],
      completedRoadmapSteps: {},
      notes: {},
      updatedAt: now,
    },
    recentActivity: [],
  };
}

function readStore() {
  ensureDirs();
  if (!fs.existsSync(STORE_PATH)) {
    const initial = buildInitialStore();
    fs.writeFileSync(STORE_PATH, JSON.stringify(initial, null, 2), 'utf8');
    return initial;
  }
  try {
    const raw = fs.readFileSync(STORE_PATH, 'utf8');
    const parsed = JSON.parse(raw);
    return {
      ...buildInitialStore(),
      ...parsed,
    };
  } catch {
    const initial = buildInitialStore();
    fs.writeFileSync(STORE_PATH, JSON.stringify(initial, null, 2), 'utf8');
    return initial;
  }
}

function writeStore(nextStore) {
  ensureDirs();
  fs.writeFileSync(STORE_PATH, JSON.stringify(nextStore, null, 2), 'utf8');
  return nextStore;
}

module.exports = {
  UPLOADS_DIR,
  makeId,
  readStore,
  writeStore,
};
