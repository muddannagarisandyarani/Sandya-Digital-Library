import { DEFAULT_STUDENT_PROFILE } from '../components/StudentIdCard';

const DB_NAME = 'sandyas_digital_library_v1';
const DB_VERSION = 1;
const STORE_KV = 'kv';
const STORE_FILES = 'files';

const DEFAULT_CATEGORIES = [
  { _id: 'cat-1', name: 'Programming Languages', slug: 'programming-languages', description: 'Python, Java, C++, JavaScript, and core language proficiency.', isDefault: true, order: 1 },
  { _id: 'cat-2', name: 'Data Structures and Algorithms', slug: 'data-structures-and-algorithms', description: 'Problem solving, complexity analysis, trees, graphs, and dynamic programming.', isDefault: true, order: 2 },
  { _id: 'cat-3', name: 'Database Management', slug: 'database-management', description: 'Relational databases, SQL, MongoDB, indexing, normalization, and transactions.', isDefault: true, order: 3 },
  { _id: 'cat-4', name: 'Computer Networks', slug: 'computer-networks', description: 'OSI/TCP-IP layers, HTTP/HTTPS, DNS, routing, sockets, and network security.', isDefault: true, order: 4 },
  { _id: 'cat-5', name: 'Operating Systems', slug: 'operating-systems', description: 'Processes, threads, CPU scheduling, memory management, deadlocks, and file systems.', isDefault: true, order: 5 },
  { _id: 'cat-6', name: 'Data Science', slug: 'data-science', description: 'Data wrangling, statistics, visualization, machine learning, and predictive modeling.', isDefault: true, order: 6 },
  { _id: 'cat-7', name: 'Cloud Computing', slug: 'cloud-computing', description: 'Cloud architecture, AWS/Azure/GCP services, virtualization, containers, and serverless.', isDefault: true, order: 7 },
  { _id: 'cat-8', name: 'Full Stack Development', slug: 'full-stack-development', description: 'Modern frontend frameworks, REST/GraphQL APIs, authentication, and deployment.', isDefault: true, order: 8 },
  { _id: 'cat-9', name: 'Software Development', slug: 'software-development', description: 'SDLC, Git workflows, design patterns, testing, CI/CD, and clean architecture.', isDefault: true, order: 9 },
  { _id: 'cat-10', name: 'Interview Preparation', slug: 'interview-preparation', description: 'Coding rounds, system design, core CS revision, behavioral & HR preparation.', isDefault: true, order: 10 },
];

function createDefaultProjects() {
  const now = new Date().toISOString();
  return [
    {
      _id: 'proj-ai-astra',
      seedKey: 'ai-astra-multi-agent',
      name: 'AI ASTRA – Multi-Agent AI System',
      category: 'Multi-Agent AI',
      status: 'Completed',
      problemStatement:
        'Handling research, coding, testing, strategy and file analysis separately is time-consuming. Users need a unified intelligent system that can coordinate multiple specialized tasks.',
      description:
        'AI ASTRA is a multi-agent AI system built using LangGraph and LangChain. An orchestrator coordinates specialized agents such as Research, Coding, Testing, Strategy and File Analysis to process user requests and generate a combined response.',
      technologies: ['Python', 'LangChain', 'LangGraph', 'Streamlit'],
      keyFeatures: [
        'Central orchestrator coordinating specialized AI agents',
        'Dedicated Research, Coding, Testing, Strategy, and File Analysis agents',
        'Unified multi-step workflow execution and synthesized final response',
      ],
      achievement: 'IBM Hackathon project selected for the regional round.',
      outcomes: 'IBM Hackathon project selected for the regional round.',
      liveUrl: 'https://ai-astra-multi-agent.onrender.com',
      githubUrl: '',
      screenshots: [],
      createdAt: now,
      updatedAt: now,
    },
    {
      _id: 'proj-ds-lab-portal',
      seedKey: 'ds-lab-portal',
      name: 'DS Lab Portal',
      category: 'Data Science & Web Portal',
      status: 'Completed',
      problemStatement:
        'Students face difficulties accessing data science laboratory experiments, source code, outputs and learning resources from different locations.',
      description:
        'A centralized web portal that organizes data science laboratory experiments, programs, outputs and learning resources in one platform.',
      technologies: ['React', 'Vite', 'JavaScript', 'Node.js', 'Express.js', 'MongoDB Atlas'],
      keyFeatures: [
        'Organized 5 Data Science modules and 10 laboratory experiments',
        'In-browser Python execution and Matplotlib visualization outputs',
        'Centralized source code, experiment documentation, and student profile',
      ],
      achievement: '',
      outcomes: 'Centralized Data Science digital library live on GitHub Pages.',
      liveUrl: 'https://muddannagarisandyarani.github.io/Ds-lab/',
      githubUrl: 'https://github.com/muddannagarisandyarani/Ds-lab',
      screenshots: [],
      createdAt: now,
      updatedAt: now,
    },
    {
      _id: 'proj-cloud-computing-lab',
      seedKey: 'cloud-computing-lab-portal',
      name: 'Cloud Computing Lab Portal',
      category: 'Cloud Computing & Full Stack',
      status: 'Completed',
      problemStatement:
        'Students need a structured and accessible platform to learn Cloud Computing laboratory concepts and access their module-wise topics and academic resources.',
      description:
        'A dedicated Cloud Computing Lab website containing five separate modules with organized topics and a student profile section.',
      technologies: [
        'React',
        'Vite',
        'JavaScript',
        'Node.js',
        'Express.js',
        'MongoDB Atlas',
        'Mongoose',
        'Multer',
      ],
      keyFeatures: [
        'Dedicated student academic profile and Cloud Computing portal overview',
        'Organized courseware modules with PDF viewing and downloads',
        'Lab experiments workspace with code, outputs, and file attachments',
      ],
      achievement: '',
      outcomes: 'Dedicated Cloud Computing Lab portal deployed live on GitHub Pages.',
      liveUrl: 'https://muddannagarisandyarani.github.io/Cloud-Computing-Lab/profile',
      githubUrl: 'https://github.com/muddannagarisandyarani/Cloud-Computing-Lab',
      screenshots: [],
      createdAt: now,
      updatedAt: now,
    },
  ];
}

async function ensureSeededProjects() {
  const seeded = await getKv('projectsSeeded', false);
  const current = await getKv('projects', []);
  if (seeded) return current;

  const existingKeys = new Set(
    current.map((p) => p.seedKey || String(p.name || '').trim().toLowerCase())
  );
  const defaults = createDefaultProjects().filter(
    (d) => !existingKeys.has(d.seedKey) && !existingKeys.has(d.name.toLowerCase())
  );
  const merged = [...current, ...defaults];
  await setKv('projects', merged);
  await setKv('projectsSeeded', true);
  return merged;
}

function createDefaultCloudModules() {
  return [1, 2, 3, 4, 5].map((moduleNumber) => ({
    _id: `cc-mod-${moduleNumber}`,
    moduleNumber,
    title: `Module ${moduleNumber}`,
    subtitle: `Cloud Computing — Unit ${moduleNumber}`,
    description: `Dedicated syllabus space for Module ${moduleNumber}. Add or edit topics belonging only to Module ${moduleNumber}.`,
    topics: [
      {
        _id: `cc-topic-${moduleNumber}-1`,
        title: `Topic ${moduleNumber}.1 (Syllabus Placeholder)`,
        description: `Click Edit to replace this placeholder with your actual Module ${moduleNumber} syllabus topic.`,
        status: 'Not Started',
        isPlaceholder: true,
      },
      {
        _id: `cc-topic-${moduleNumber}-2`,
        title: `Topic ${moduleNumber}.2 (Syllabus Placeholder)`,
        description: `Add additional Module ${moduleNumber} syllabus topics using the Add Topic button.`,
        status: 'Not Started',
        isPlaceholder: true,
      },
    ],
  }));
}

const blobCache = new Map();

function makeId(prefix = 'id') {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return `${prefix}_${crypto.randomUUID()}`;
  }
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}

function openDb() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_KV)) {
        db.createObjectStore(STORE_KV, { keyPath: 'key' });
      }
      if (!db.objectStoreNames.contains(STORE_FILES)) {
        db.createObjectStore(STORE_FILES, { keyPath: 'id' });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error || new Error('Failed to open IndexedDB.'));
  });
}

async function getKv(key, fallback) {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_KV, 'readonly');
    const req = tx.objectStore(STORE_KV).get(key);
    tx.oncomplete = () => {
      db.close();
      resolve(req.result ? req.result.value : fallback);
    };
    tx.onerror = () => {
      db.close();
      reject(tx.error);
    };
  });
}

async function setKv(key, value) {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_KV, 'readwrite');
    tx.objectStore(STORE_KV).put({ key, value });
    tx.oncomplete = () => {
      db.close();
      resolve(value);
    };
    tx.onerror = () => {
      db.close();
      reject(tx.error);
    };
  });
}

async function saveFile(file, category = 'document') {
  if (!(file instanceof Blob)) return null;
  const id = makeId('file');
  const buffer = await file.arrayBuffer();
  const mimetype = file.type || 'application/octet-stream';
  const db = await openDb();
  await new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_FILES, 'readwrite');
    tx.objectStore(STORE_FILES).put({ id, name: file.name, mimetype, size: file.size, buffer });
    tx.oncomplete = () => {
      db.close();
      resolve();
    };
    tx.onerror = () => {
      db.close();
      reject(tx.error);
    };
  });
  const url = URL.createObjectURL(new Blob([buffer], { type: mimetype }));
  blobCache.set(id, url);
  return {
    _id: id,
    filename: id,
    originalName: file.name,
    mimetype,
    size: file.size,
    url,
    category,
    uploadedAt: new Date().toISOString(),
  };
}

async function hydrateFiles(files = []) {
  const out = [];
  for (const f of files) {
    if (!f) continue;
    const id = f._id || f.filename;
    let url = blobCache.get(id);
    if (!url && id) {
      const db = await openDb();
      const stored = await new Promise((resolve) => {
        const tx = db.transaction(STORE_FILES, 'readonly');
        const req = tx.objectStore(STORE_FILES).get(id);
        tx.oncomplete = () => {
          db.close();
          resolve(req.result || null);
        };
        tx.onerror = () => {
          db.close();
          resolve(null);
        };
      });
      if (stored?.buffer) {
        url = URL.createObjectURL(new Blob([stored.buffer], { type: stored.mimetype || f.mimetype }));
        blobCache.set(id, url);
      }
    }
    out.push({ ...f, url: url || f.url });
  }
  return out;
}

async function deleteStoredFile(f) {
  const id = f?._id || f?.filename;
  if (!id) return;
  blobCache.delete(id);
  const db = await openDb();
  await new Promise((resolve) => {
    const tx = db.transaction(STORE_FILES, 'readwrite');
    tx.objectStore(STORE_FILES).delete(id);
    tx.oncomplete = () => {
      db.close();
      resolve();
    };
    tx.onerror = () => {
      db.close();
      resolve();
    };
  });
}

function parseList(val) {
  if (!val) return [];
  if (Array.isArray(val)) return val.map((v) => String(v).trim()).filter(Boolean);
  try {
    const p = JSON.parse(val);
    if (Array.isArray(p)) return p.map((v) => String(v).trim()).filter(Boolean);
  } catch {
    // fallback
  }
  return String(val).split(/[,\n]/).map((v) => v.trim()).filter(Boolean);
}

function clamp(n) {
  const num = Number(n);
  return Number.isNaN(num) ? 0 : Math.max(0, Math.min(100, Math.round(num)));
}

function recalcCourse(course) {
  const topics = (course.topics || []).map((t) => {
    const subtopics = (t.subtopics || []).filter((s) => s.title);
    let progress = t.progress;
    if ((progress === undefined || progress === null) && subtopics.length > 0) {
      progress = Math.round((subtopics.filter((s) => s.completed).length / subtopics.length) * 100);
    }
    if (t.status === 'Completed') progress = 100;
    progress = clamp(progress ?? 0);
    const status = progress >= 100 ? 'Completed' : progress > 0 || t.status === 'In Progress' ? 'In Progress' : 'Not Started';
    return { ...t, subtopics, progress, status };
  });

  let completionPercentage = clamp(course.completionPercentage ?? 0);
  let status = course.status || 'Not Started';
  if (topics.length > 0) {
    completionPercentage = Math.round(topics.reduce((s, t) => s + t.progress, 0) / topics.length);
    status = completionPercentage >= 100 ? 'Completed' : completionPercentage > 0 || topics.some((t) => t.status === 'In Progress') ? 'In Progress' : 'Not Started';
  } else {
    if (status === 'Completed') completionPercentage = 100;
    else if (completionPercentage >= 100) status = 'Completed';
    else if (completionPercentage > 0) status = 'In Progress';
  }
  return { ...course, topics, completionPercentage, status };
}

function computeLearning(categories, rawCourses) {
  const courses = rawCourses.map(recalcCourse);
  let completedCourses = 0;
  let ongoingCourses = 0;
  let totalTopics = 0;
  let completedTopics = 0;
  let ongoingTopics = 0;

  for (const c of courses) {
    if (c.status === 'Completed') completedCourses++;
    else if (c.status === 'In Progress') ongoingCourses++;
    for (const t of c.topics || []) {
      totalTopics++;
      if (t.status === 'Completed') completedTopics++;
      else if (t.status === 'In Progress') ongoingTopics++;
    }
  }

  const overallProgress = courses.length > 0
    ? Math.round(courses.reduce((s, c) => s + c.completionPercentage, 0) / courses.length)
    : 0;

  const categoryStats = categories.map((cat) => {
    const catCourses = courses.filter((c) => String(c.categoryId) === String(cat._id));
    const catTopics = catCourses.flatMap((c) => c.topics || []);
    const progress = catCourses.length > 0
      ? Math.round(catCourses.reduce((s, c) => s + c.completionPercentage, 0) / catCourses.length)
      : 0;
    return {
      categoryId: cat._id,
      name: cat.name,
      courseCount: catCourses.length,
      topicCount: catTopics.length,
      completedTopics: catTopics.filter((t) => t.status === 'Completed').length,
      progress,
    };
  });

  return {
    categories,
    courses,
    analytics: {
      overallProgress,
      totalCourses: courses.length,
      completedCourses,
      ongoingCourses,
      totalTopics,
      completedTopics,
      ongoingTopics,
      remainingTopics: totalTopics - completedTopics,
      categoryStats,
    },
  };
}

async function logActivity({ type, title, subtitle = '', link = '', isExternal = false, refId = '' }) {
  const list = await getKv('recentActivity', []);
  const filtered = list.filter((i) => (refId ? !(i.type === type && i.refId === refId) : !(i.type === type && i.title === title)));
  const entry = { _id: makeId('act'), type, title, subtitle, link, isExternal, refId, accessedAt: new Date().toISOString() };
  await setKv('recentActivity', [entry, ...filtered].slice(0, 40));
  return entry;
}

export const localLibraryStore = {
  async getHealth() {
    return { success: true, status: 'ok', db: { connected: true, mode: 'browser-storage' } };
  },

  async recordActivity(payload) {
    const data = await logActivity(payload);
    return { success: true, data };
  },

  async getProfile() {
    const data = await getKv('profile', DEFAULT_STUDENT_PROFILE);
    return { success: true, data };
  },

  async updateProfile(payload) {
    const current = await getKv('profile', DEFAULT_STUDENT_PROFILE);
    const updated = { ...current, ...payload, updatedAt: new Date().toISOString() };
    await setKv('profile', updated);
    return { success: true, data: updated };
  },

  async getDashboardSummary() {
    const [categories, courses, certs, projects, hackathons, careerProg, activities] = await Promise.all([
      getKv('categories', DEFAULT_CATEGORIES),
      getKv('courses', []),
      getKv('certifications', []),
      ensureSeededProjects(),
      getKv('hackathons', []),
      getKv('careerProgress', { exploredRoles: [], targetRoles: [], completedRoadmapSteps: {} }),
      getKv('recentActivity', []),
    ]);
    const learningState = computeLearning(categories, courses);
    const explored = careerProg?.exploredRoles?.length || 0;
    return {
      success: true,
      data: {
        learning: learningState.analytics,
        totalCertifications: certs.length,
        totalProjects: projects.length,
        totalHackathonsFilled: hackathons.filter((h) => !h.isEmpty).length,
        careerPreparation: {
          exploredRoles: explored,
          totalRoles: 14,
          progressPercentage: Math.min(100, Math.round((explored / 14) * 100)),
          targetRoles: careerProg?.targetRoles || [],
        },
        recentActivity: activities.slice(0, 16),
      },
    };
  },

  async getHackathons() {
    let list = await getKv('hackathons', null);
    if (!list || list.length === 0) {
      list = [1, 2, 3, 4, 5].map((slotNumber) => ({
        _id: makeId('hack'),
        slotNumber,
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
      }));
      await setKv('hackathons', list);
    }
    const hydrated = await Promise.all(
      list.map(async (h) => ({
        ...h,
        certificates: await hydrateFiles(h.certificates),
        documents: await hydrateFiles(h.documents),
        images: await hydrateFiles(h.images),
      }))
    );
    return { success: true, data: hydrated };
  },

  async createHackathon(fd) {
    const list = (await this.getHackathons()).data;
    const certs = (await Promise.all(fd.getAll('certificates').map((f) => saveFile(f, 'certificate')))).filter(Boolean);
    const docs = (await Promise.all(fd.getAll('documents').map((f) => saveFile(f, 'document')))).filter(Boolean);
    const imgs = (await Promise.all(fd.getAll('images').map((f) => saveFile(f, 'image')))).filter(Boolean);
    const doc = {
      _id: makeId('hack'),
      slotNumber: null,
      isEmpty: false,
      name: String(fd.get('name') || '').trim(),
      organizer: String(fd.get('organizer') || '').trim(),
      problemStatement: String(fd.get('problemStatement') || '').trim(),
      description: String(fd.get('description') || '').trim(),
      theme: String(fd.get('theme') || '').trim(),
      teamMembers: parseList(fd.get('teamMembers')),
      technologies: parseList(fd.get('technologies')),
      participationDate: String(fd.get('participationDate') || '').trim(),
      projectDeveloped: String(fd.get('projectDeveloped') || '').trim(),
      outcome: String(fd.get('outcome') || '').trim(),
      certificates: certs,
      documents: docs,
      images: imgs,
      createdAt: new Date().toISOString(),
    };
    await setKv('hackathons', [...list, doc]);
    await logActivity({ type: 'hackathon', title: doc.name, subtitle: doc.organizer || 'Hackathon', link: '/hackathons', refId: doc._id });
    return { success: true, data: doc };
  },

  async updateHackathon(id, fd) {
    const list = await getKv('hackathons', []);
    const idx = list.findIndex((h) => h._id === id);
    if (idx === -1) throw new Error('Hackathon not found.');
    const existing = list[idx];
    const removeIds = new Set(parseList(fd.get('removeFileIds')));

    const keepOrDelete = async (arr = []) => {
      const kept = [];
      for (const f of arr) {
        if (removeIds.has(String(f._id))) await deleteStoredFile(f);
        else kept.push(f);
      }
      return kept;
    };

    const certs = [...(await keepOrDelete(existing.certificates)), ...(await Promise.all(fd.getAll('certificates').map((f) => saveFile(f, 'certificate')))).filter(Boolean)];
    const docs = [...(await keepOrDelete(existing.documents)), ...(await Promise.all(fd.getAll('documents').map((f) => saveFile(f, 'document')))).filter(Boolean)];
    const imgs = [...(await keepOrDelete(existing.images)), ...(await Promise.all(fd.getAll('images').map((f) => saveFile(f, 'image')))).filter(Boolean)];

    const updated = {
      ...existing,
      isEmpty: false,
      name: String(fd.get('name') || existing.name).trim(),
      organizer: String(fd.get('organizer') ?? existing.organizer).trim(),
      problemStatement: String(fd.get('problemStatement') ?? existing.problemStatement).trim(),
      description: String(fd.get('description') ?? existing.description).trim(),
      theme: String(fd.get('theme') ?? existing.theme).trim(),
      teamMembers: fd.has('teamMembers') ? parseList(fd.get('teamMembers')) : existing.teamMembers,
      technologies: fd.has('technologies') ? parseList(fd.get('technologies')) : existing.technologies,
      participationDate: String(fd.get('participationDate') ?? existing.participationDate).trim(),
      projectDeveloped: String(fd.get('projectDeveloped') ?? existing.projectDeveloped).trim(),
      outcome: String(fd.get('outcome') ?? existing.outcome).trim(),
      certificates: certs,
      documents: docs,
      images: imgs,
      updatedAt: new Date().toISOString(),
    };
    list[idx] = updated;
    await setKv('hackathons', list);
    await logActivity({ type: 'hackathon', title: updated.name, subtitle: updated.organizer || 'Updated Hackathon', link: '/hackathons', refId: updated._id });
    return { success: true, data: updated };
  },

  async deleteHackathon(id) {
    const list = await getKv('hackathons', []);
    const idx = list.findIndex((h) => h._id === id);
    if (idx === -1) return { success: true };
    const existing = list[idx];
    for (const f of [...(existing.certificates || []), ...(existing.documents || []), ...(existing.images || [])]) {
      await deleteStoredFile(f);
    }
    if (existing.slotNumber && existing.slotNumber <= 5) {
      list[idx] = { ...existing, isEmpty: true, name: '', organizer: '', problemStatement: '', description: '', theme: '', teamMembers: [], technologies: [], participationDate: '', projectDeveloped: '', outcome: '', certificates: [], documents: [], images: [] };
    } else {
      list.splice(idx, 1);
    }
    await setKv('hackathons', list);
    return { success: true, data: list[idx] };
  },

  async getProjects() {
    const list = await ensureSeededProjects();
    const hydrated = await Promise.all(list.map(async (p) => ({ ...p, screenshots: await hydrateFiles(p.screenshots) })));
    return { success: true, data: hydrated };
  },

  async createProject(fd) {
    const list = await ensureSeededProjects();
    const shots = (await Promise.all(fd.getAll('screenshots').map((f) => saveFile(f, 'image')))).filter(Boolean);
    const doc = {
      _id: makeId('proj'),
      name: String(fd.get('name') || '').trim(),
      description: String(fd.get('description') || '').trim(),
      problemStatement: String(fd.get('problemStatement') || '').trim(),
      technologies: parseList(fd.get('technologies')),
      category: String(fd.get('category') || 'General').trim(),
      githubUrl: String(fd.get('githubUrl') || '').trim(),
      liveUrl: String(fd.get('liveUrl') || '').trim(),
      keyFeatures: parseList(fd.get('keyFeatures')),
      achievement: String(fd.get('achievement') || '').trim(),
      status: String(fd.get('status') || 'In Progress'),
      outcomes: String(fd.get('outcomes') || '').trim(),
      screenshots: shots,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    await setKv('projects', [doc, ...list]);
    await logActivity({ type: 'project', title: doc.name, subtitle: doc.category || doc.status, link: '/projects', refId: doc._id });
    return { success: true, data: doc };
  },

  async updateProject(id, fd) {
    const list = await ensureSeededProjects();
    const idx = list.findIndex((p) => p._id === id);
    if (idx === -1) throw new Error('Project not found.');
    const existing = list[idx];
    const removeIds = new Set(parseList(fd.get('removeScreenshotIds')));
    const kept = [];
    for (const s of existing.screenshots || []) {
      if (removeIds.has(String(s._id))) await deleteStoredFile(s);
      else kept.push(s);
    }
    const added = (await Promise.all(fd.getAll('screenshots').map((f) => saveFile(f, 'image')))).filter(Boolean);
    const updated = {
      ...existing,
      name: String(fd.get('name') || existing.name).trim(),
      description: String(fd.get('description') ?? existing.description).trim(),
      problemStatement: String(fd.get('problemStatement') ?? existing.problemStatement).trim(),
      technologies: fd.has('technologies') ? parseList(fd.get('technologies')) : existing.technologies,
      category: String(fd.get('category') ?? existing.category).trim(),
      githubUrl: String(fd.get('githubUrl') ?? existing.githubUrl).trim(),
      liveUrl: String(fd.get('liveUrl') ?? existing.liveUrl).trim(),
      keyFeatures: fd.has('keyFeatures') ? parseList(fd.get('keyFeatures')) : existing.keyFeatures,
      achievement: fd.has('achievement') ? String(fd.get('achievement') || '').trim() : existing.achievement,
      status: String(fd.get('status') || existing.status),
      outcomes: String(fd.get('outcomes') ?? existing.outcomes).trim(),
      screenshots: [...kept, ...added],
      updatedAt: new Date().toISOString(),
    };
    list[idx] = updated;
    await setKv('projects', list);
    await logActivity({ type: 'project', title: updated.name, subtitle: `Updated • ${updated.status}`, link: '/projects', refId: updated._id });
    return { success: true, data: updated };
  },

  async deleteProject(id) {
    const list = await getKv('projects', []);
    const idx = list.findIndex((p) => p._id === id);
    if (idx !== -1) {
      for (const s of list[idx].screenshots || []) await deleteStoredFile(s);
      list.splice(idx, 1);
      await setKv('projects', list);
    }
    return { success: true };
  },

  async getLearningState() {
    const categories = await getKv('categories', DEFAULT_CATEGORIES);
    const courses = await getKv('courses', []);
    return { success: true, data: computeLearning(categories, courses) };
  },

  async createCategory(payload) {
    const categories = await getKv('categories', DEFAULT_CATEGORIES);
    const created = {
      _id: makeId('cat'),
      name: String(payload.name || '').trim(),
      slug: String(payload.name || '').toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      description: String(payload.description || '').trim(),
      isDefault: false,
      order: categories.length + 1,
    };
    const next = [...categories, created];
    await setKv('categories', next);
    const courses = await getKv('courses', []);
    return { success: true, data: created, state: computeLearning(next, courses) };
  },

  async updateCategory(id, payload) {
    const categories = await getKv('categories', DEFAULT_CATEGORIES);
    const next = categories.map((c) =>
      c._id === id
        ? {
            ...c,
            ...(payload.name !== undefined ? { name: String(payload.name).trim() } : {}),
            ...(payload.description !== undefined ? { description: String(payload.description).trim() } : {}),
          }
        : c
    );
    await setKv('categories', next);
    const courses = await getKv('courses', []);
    return { success: true, state: computeLearning(next, courses) };
  },

  async deleteCategory(id) {
    const categories = (await getKv('categories', DEFAULT_CATEGORIES)).filter((c) => c._id !== id);
    const courses = (await getKv('courses', [])).filter((c) => c.categoryId !== id);
    await setKv('categories', categories);
    await setKv('courses', courses);
    return { success: true, state: computeLearning(categories, courses) };
  },

  async createCourse(payload) {
    const categories = await getKv('categories', DEFAULT_CATEGORIES);
    const courses = await getKv('courses', []);
    const doc = recalcCourse({ ...payload, _id: makeId('course'), topics: payload.topics || [], createdAt: new Date().toISOString() });
    const next = [doc, ...courses];
    await setKv('courses', next);
    await logActivity({ type: 'course', title: doc.name, subtitle: `${doc.completionPercentage}% • ${doc.status}`, link: '/skills', refId: doc._id });
    return { success: true, data: doc, state: computeLearning(categories, next) };
  },

  async updateCourse(id, payload) {
    const categories = await getKv('categories', DEFAULT_CATEGORIES);
    const courses = await getKv('courses', []);
    const idx = courses.findIndex((c) => c._id === id);
    if (idx === -1) throw new Error('Course not found.');
    const updated = recalcCourse({ ...courses[idx], ...payload, updatedAt: new Date().toISOString() });
    courses[idx] = updated;
    await setKv('courses', courses);
    await logActivity({ type: 'course', title: updated.name, subtitle: `${updated.completionPercentage}% • ${updated.status}`, link: '/skills', refId: updated._id });
    return { success: true, data: updated, state: computeLearning(categories, courses) };
  },

  async deleteCourse(id) {
    const categories = await getKv('categories', DEFAULT_CATEGORIES);
    const courses = (await getKv('courses', [])).filter((c) => c._id !== id);
    await setKv('courses', courses);
    return { success: true, state: computeLearning(categories, courses) };
  },

  async createTopic(courseId, payload) {
    const categories = await getKv('categories', DEFAULT_CATEGORIES);
    const courses = await getKv('courses', []);
    const idx = courses.findIndex((c) => c._id === courseId);
    if (idx === -1) throw new Error('Course not found.');
    const newTopic = { ...payload, _id: makeId('topic'), updatedAt: new Date().toISOString() };
    courses[idx] = recalcCourse({ ...courses[idx], topics: [...(courses[idx].topics || []), newTopic] });
    await setKv('courses', courses);
    await logActivity({ type: 'topic', title: newTopic.title, subtitle: `${courses[idx].name} • ${newTopic.progress || 0}%`, link: '/skills', refId: `${courseId}:${newTopic._id}` });
    return { success: true, data: courses[idx], state: computeLearning(categories, courses) };
  },

  async updateTopic(courseId, topicId, payload) {
    const categories = await getKv('categories', DEFAULT_CATEGORIES);
    const courses = await getKv('courses', []);
    const cIdx = courses.findIndex((c) => c._id === courseId);
    if (cIdx === -1) throw new Error('Course not found.');
    const nextTopics = (courses[cIdx].topics || []).map((t) => (t._id === topicId ? { ...t, ...payload, _id: topicId, updatedAt: new Date().toISOString() } : t));
    courses[cIdx] = recalcCourse({ ...courses[cIdx], topics: nextTopics });
    await setKv('courses', courses);
    const updatedT = courses[cIdx].topics.find((t) => t._id === topicId);
    if (updatedT) {
      await logActivity({ type: 'topic', title: updatedT.title, subtitle: `${courses[cIdx].name} • ${updatedT.progress}%`, link: '/skills', refId: `${courseId}:${topicId}` });
    }
    return { success: true, data: courses[cIdx], state: computeLearning(categories, courses) };
  },

  async deleteTopic(courseId, topicId) {
    const categories = await getKv('categories', DEFAULT_CATEGORIES);
    const courses = await getKv('courses', []);
    const cIdx = courses.findIndex((c) => c._id === courseId);
    if (cIdx !== -1) {
      courses[cIdx] = recalcCourse({ ...courses[cIdx], topics: (courses[cIdx].topics || []).filter((t) => t._id !== topicId) });
      await setKv('courses', courses);
    }
    return { success: true, state: computeLearning(categories, courses) };
  },

  async getCertifications() {
    const list = await getKv('certifications', []);
    const hydrated = await Promise.all(
      list.map(async (c) => ({
        ...c,
        certificateFile: c.certificateFile ? (await hydrateFiles([c.certificateFile]))[0] : null,
      }))
    );
    return { success: true, data: hydrated };
  },

  async createCertification(fd) {
    const list = await getKv('certifications', []);
    const file = fd.get('certificateFile');
    const savedFile = file && file instanceof Blob && file.size > 0 ? await saveFile(file, 'certificate') : null;
    const doc = {
      _id: makeId('cert'),
      name: String(fd.get('name') || '').trim(),
      issuingOrganization: String(fd.get('issuingOrganization') || '').trim(),
      issueDate: String(fd.get('issueDate') || '').trim(),
      expirationDate: String(fd.get('expirationDate') || '').trim(),
      credentialId: String(fd.get('credentialId') || '').trim(),
      verificationUrl: String(fd.get('verificationUrl') || '').trim(),
      description: String(fd.get('description') || '').trim(),
      relatedSkills: parseList(fd.get('relatedSkills')),
      certificateFile: savedFile,
      createdAt: new Date().toISOString(),
    };
    await setKv('certifications', [doc, ...list]);
    await logActivity({ type: 'certification', title: doc.name, subtitle: doc.issuingOrganization, link: '/certifications', refId: doc._id });
    return { success: true, data: doc };
  },

  async updateCertification(id, fd) {
    const list = await getKv('certifications', []);
    const idx = list.findIndex((c) => c._id === id);
    if (idx === -1) throw new Error('Certification not found.');
    const existing = list[idx];
    let nextFile = existing.certificateFile;
    if (fd.get('removeFile') === 'true' && nextFile) {
      await deleteStoredFile(nextFile);
      nextFile = null;
    }
    const newFile = fd.get('certificateFile');
    if (newFile && newFile instanceof Blob && newFile.size > 0) {
      if (nextFile) await deleteStoredFile(nextFile);
      nextFile = await saveFile(newFile, 'certificate');
    }
    const updated = {
      ...existing,
      name: String(fd.get('name') || existing.name).trim(),
      issuingOrganization: String(fd.get('issuingOrganization') || existing.issuingOrganization).trim(),
      issueDate: String(fd.get('issueDate') || existing.issueDate).trim(),
      expirationDate: String(fd.get('expirationDate') ?? existing.expirationDate).trim(),
      credentialId: String(fd.get('credentialId') ?? existing.credentialId).trim(),
      verificationUrl: String(fd.get('verificationUrl') ?? existing.verificationUrl).trim(),
      description: String(fd.get('description') ?? existing.description).trim(),
      relatedSkills: fd.has('relatedSkills') ? parseList(fd.get('relatedSkills')) : existing.relatedSkills,
      certificateFile: nextFile,
      updatedAt: new Date().toISOString(),
    };
    list[idx] = updated;
    await setKv('certifications', list);
    await logActivity({ type: 'certification', title: updated.name, subtitle: updated.issuingOrganization, link: '/certifications', refId: updated._id });
    return { success: true, data: updated };
  },

  async deleteCertification(id) {
    const list = await getKv('certifications', []);
    const idx = list.findIndex((c) => c._id === id);
    if (idx !== -1) {
      if (list[idx].certificateFile) await deleteStoredFile(list[idx].certificateFile);
      list.splice(idx, 1);
      await setKv('certifications', list);
    }
    return { success: true };
  },

  async getCareerProgress() {
    const data = await getKv('careerProgress', { exploredRoles: [], targetRoles: [], completedRoadmapSteps: {} });
    return { success: true, data };
  },

  async updateCareerProgress(payload) {
    const current = await getKv('careerProgress', { exploredRoles: [], targetRoles: [], completedRoadmapSteps: {} });
    const updated = { ...current, ...payload };
    delete updated.lastViewedRole;
    await setKv('careerProgress', updated);
    if (payload.lastViewedRole?.title) {
      await logActivity({
        type: 'career',
        title: payload.lastViewedRole.title,
        subtitle: 'Career Roadmap Explored',
        link: `/careers/${payload.lastViewedRole.slug}`,
        refId: payload.lastViewedRole.slug,
      });
    }
    return { success: true, data: updated };
  },

  async getCloudModules() {
    let list = await getKv('cloudModules', null);
    if (!Array.isArray(list) || list.length === 0) {
      list = createDefaultCloudModules();
      await setKv('cloudModules', list);
    }
    const sorted = [...list].sort((a, b) => a.moduleNumber - b.moduleNumber);
    return { success: true, data: sorted };
  },

  async updateCloudModule(moduleNumber, payload) {
    const list = (await this.getCloudModules()).data;
    const idx = list.findIndex((m) => m.moduleNumber === Number(moduleNumber));
    if (idx === -1) throw new Error('Module not found.');
    list[idx] = {
      ...list[idx],
      ...(payload.title !== undefined ? { title: String(payload.title).trim() } : {}),
      ...(payload.subtitle !== undefined ? { subtitle: String(payload.subtitle).trim() } : {}),
      ...(payload.description !== undefined ? { description: String(payload.description).trim() } : {}),
      updatedAt: new Date().toISOString(),
    };
    await setKv('cloudModules', list);
    return { success: true, data: list[idx], modules: list };
  },

  async createCloudTopic(moduleNumber, payload) {
    const list = (await this.getCloudModules()).data;
    const idx = list.findIndex((m) => m.moduleNumber === Number(moduleNumber));
    if (idx === -1) throw new Error('Module not found.');
    const newTopic = {
      _id: makeId('cctopic'),
      title: String(payload.title || '').trim(),
      description: String(payload.description || '').trim(),
      status: payload.status || 'Not Started',
      isPlaceholder: Boolean(payload.isPlaceholder),
    };
    list[idx] = {
      ...list[idx],
      topics: [...(list[idx].topics || []), newTopic],
      updatedAt: new Date().toISOString(),
    };
    await setKv('cloudModules', list);
    return { success: true, data: list[idx], modules: list };
  },

  async updateCloudTopic(moduleNumber, topicId, payload) {
    const list = (await this.getCloudModules()).data;
    const idx = list.findIndex((m) => m.moduleNumber === Number(moduleNumber));
    if (idx === -1) throw new Error('Module not found.');
    list[idx] = {
      ...list[idx],
      topics: (list[idx].topics || []).map((t) =>
        t._id === topicId
          ? {
              ...t,
              ...(payload.title !== undefined ? { title: String(payload.title).trim() } : {}),
              ...(payload.description !== undefined ? { description: String(payload.description).trim() } : {}),
              ...(payload.status !== undefined ? { status: payload.status } : {}),
              isPlaceholder:
                payload.isPlaceholder !== undefined
                  ? Boolean(payload.isPlaceholder)
                  : payload.title !== undefined
                  ? false
                  : t.isPlaceholder,
            }
          : t
      ),
      updatedAt: new Date().toISOString(),
    };
    await setKv('cloudModules', list);
    return { success: true, data: list[idx], modules: list };
  },

  async deleteCloudTopic(moduleNumber, topicId) {
    const list = (await this.getCloudModules()).data;
    const idx = list.findIndex((m) => m.moduleNumber === Number(moduleNumber));
    if (idx === -1) throw new Error('Module not found.');
    list[idx] = {
      ...list[idx],
      topics: (list[idx].topics || []).filter((t) => t._id !== topicId),
      updatedAt: new Date().toISOString(),
    };
    await setKv('cloudModules', list);
    return { success: true, data: list[idx], modules: list };
  },
};
