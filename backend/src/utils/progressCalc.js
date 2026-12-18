const DEFAULT_PROFILE = {
  key: 'primary',
  name: 'M. Sandya Rani',
  rollNo: '24102A030063',
  branch: 'Data Science',
  section: '1',
  degree: 'B.Tech',
  college: 'Mohan Babu University',
  graduationYear: '2028',
  assistantProfessor: 'S.Bosubabu',
  quote: 'Small steps every day lead to big results.',
  photo: '/sandya.jpeg',
  github: 'https://github.com/muddannagarisandyarani',
  linkedin: 'https://www.linkedin.com/in/sandya-rani-3b547b378/',
  portfolio: '',
};

const DEFAULT_LEARNING_CATEGORIES = [
  { name: 'Programming Languages', slug: 'programming-languages', description: 'Python, Java, C++, JavaScript, and core language proficiency.', isDefault: true, order: 1 },
  { name: 'Data Structures and Algorithms', slug: 'data-structures-and-algorithms', description: 'Problem solving, complexity analysis, trees, graphs, and dynamic programming.', isDefault: true, order: 2 },
  { name: 'Database Management', slug: 'database-management', description: 'Relational databases, SQL, MongoDB, indexing, normalization, and transactions.', isDefault: true, order: 3 },
  { name: 'Computer Networks', slug: 'computer-networks', description: 'OSI/TCP-IP layers, HTTP/HTTPS, DNS, routing, sockets, and network security.', isDefault: true, order: 4 },
  { name: 'Operating Systems', slug: 'operating-systems', description: 'Processes, threads, CPU scheduling, memory management, deadlocks, and file systems.', isDefault: true, order: 5 },
  { name: 'Data Science', slug: 'data-science', description: 'Data wrangling, statistics, visualization, machine learning, and predictive modeling.', isDefault: true, order: 6 },
  { name: 'Cloud Computing', slug: 'cloud-computing', description: 'Cloud architecture, AWS/Azure/GCP services, virtualization, containers, and serverless.', isDefault: true, order: 7 },
  { name: 'Full Stack Development', slug: 'full-stack-development', description: 'Modern frontend frameworks, REST/GraphQL APIs, authentication, and deployment.', isDefault: true, order: 8 },
  { name: 'Software Development', slug: 'software-development', description: 'SDLC, Git workflows, design patterns, testing, CI/CD, and clean architecture.', isDefault: true, order: 9 },
  { name: 'Interview Preparation', slug: 'interview-preparation', description: 'Coding rounds, system design, core CS revision, behavioral & HR preparation.', isDefault: true, order: 10 },
];

function createEmptyHackathonSlots() {
  return [1, 2, 3, 4, 5].map((slotNumber) => ({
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
}

function createDefaultCloudModules() {
  return [1, 2, 3, 4, 5].map((moduleNumber) => ({
    moduleNumber,
    title: `Module ${moduleNumber}`,
    subtitle: `Cloud Computing — Unit ${moduleNumber}`,
    description: `Dedicated syllabus space for Module ${moduleNumber}. Add or edit topics belonging only to Module ${moduleNumber}.`,
    topics: [
      {
        title: `Topic ${moduleNumber}.1 (Syllabus Placeholder)`,
        description: `Click Edit to replace this placeholder with your actual Module ${moduleNumber} syllabus topic.`,
        status: 'Not Started',
        isPlaceholder: true,
      },
      {
        title: `Topic ${moduleNumber}.2 (Syllabus Placeholder)`,
        description: `Add additional Module ${moduleNumber} syllabus topics using the Add Topic button.`,
        status: 'Not Started',
        isPlaceholder: true,
      },
    ],
  }));
}

function clampPercent(val) {
  const n = Number(val);
  if (Number.isNaN(n)) return 0;
  return Math.max(0, Math.min(100, Math.round(n)));
}

function normalizeStatusFromProgress(progress, explicitStatus) {
  if (explicitStatus === 'Completed') return { status: 'Completed', progress: 100 };
  const clamped = clampPercent(progress);
  if (clamped >= 100) return { status: 'Completed', progress: 100 };
  if (clamped > 0) return { status: 'In Progress', progress: clamped };
  if (explicitStatus === 'In Progress') return { status: 'In Progress', progress: clamped };
  return { status: 'Not Started', progress: 0 };
}

function normalizeTopic(topic) {
  const subtopics = Array.isArray(topic.subtopics)
    ? topic.subtopics.map((s) => ({
        ...(s._id ? { _id: s._id } : {}),
        title: String(s.title || '').trim(),
        completed: Boolean(s.completed),
      })).filter((s) => s.title)
    : [];

  let progress = topic.progress;
  if ((progress === undefined || progress === null) && subtopics.length > 0) {
    const done = subtopics.filter((s) => s.completed).length;
    progress = Math.round((done / subtopics.length) * 100);
  }
  if (topic.status === 'Completed' && (progress === undefined || Number(progress) < 100)) {
    progress = 100;
  }
  if (topic.status === 'Not Started' && progress === undefined) {
    progress = 0;
  }

  const normalized = normalizeStatusFromProgress(progress ?? 0, topic.status);

  return {
    ...(topic._id ? { _id: topic._id } : {}),
    title: String(topic.title || '').trim(),
    description: String(topic.description || '').trim(),
    resources: Array.isArray(topic.resources)
      ? topic.resources
          .map((r) => ({
            ...(r._id ? { _id: r._id } : {}),
            title: String(r.title || '').trim(),
            url: String(r.url || '').trim(),
          }))
          .filter((r) => r.title && r.url)
      : [],
    subtopics,
    status: normalized.status,
    progress: normalized.progress,
    startDate: String(topic.startDate || '').trim(),
    completionDate: String(topic.completionDate || '').trim(),
    notes: String(topic.notes || ''),
    updatedAt: topic.updatedAt || new Date().toISOString(),
  };
}

function recalculateCourseProgress(course) {
  const topics = Array.isArray(course.topics) ? course.topics.map(normalizeTopic) : [];

  let completionPercentage = clampPercent(course.completionPercentage ?? 0);
  let status = course.status || 'Not Started';

  if (topics.length > 0) {
    const totalProgress = topics.reduce((sum, t) => sum + clampPercent(t.progress), 0);
    completionPercentage = Math.round(totalProgress / topics.length);
    if (completionPercentage >= 100) {
      status = 'Completed';
      completionPercentage = 100;
    } else if (completionPercentage > 0 || topics.some((t) => t.status === 'In Progress')) {
      status = 'In Progress';
    } else {
      status = 'Not Started';
    }
  } else {
    const subtopics = Array.isArray(course.subtopics) ? course.subtopics : [];
    if (
      (course.completionPercentage === undefined || course.completionPercentage === null) &&
      subtopics.length > 0
    ) {
      const done = subtopics.filter((s) => s.completed).length;
      completionPercentage = Math.round((done / subtopics.length) * 100);
    }
    const normalized = normalizeStatusFromProgress(completionPercentage, status);
    completionPercentage = normalized.progress;
    status = normalized.status;
  }

  return {
    ...course,
    topics,
    completionPercentage,
    status,
  };
}

function calculateLearningAnalytics(categories, courses) {
  const normalizedCourses = courses.map(recalculateCourseProgress);

  let completedCourses = 0;
  let ongoingCourses = 0;
  let notStartedCourses = 0;

  let totalTopics = 0;
  let completedTopics = 0;
  let ongoingTopics = 0;
  let notStartedTopics = 0;

  for (const c of normalizedCourses) {
    if (c.status === 'Completed') completedCourses += 1;
    else if (c.status === 'In Progress') ongoingCourses += 1;
    else notStartedCourses += 1;

    for (const t of c.topics || []) {
      totalTopics += 1;
      if (t.status === 'Completed') completedTopics += 1;
      else if (t.status === 'In Progress') ongoingTopics += 1;
      else notStartedTopics += 1;
    }
  }

  const remainingTopics = totalTopics - completedTopics;
  const overallProgress =
    normalizedCourses.length > 0
      ? Math.round(
          normalizedCourses.reduce((sum, c) => sum + clampPercent(c.completionPercentage), 0) /
            normalizedCourses.length
        )
      : 0;

  const categoryStats = categories.map((cat) => {
    const catId = String(cat._id || cat.id);
    const catCourses = normalizedCourses.filter((c) => String(c.categoryId) === catId);
    const catTopics = catCourses.flatMap((c) => c.topics || []);
    const catProgress =
      catCourses.length > 0
        ? Math.round(
            catCourses.reduce((sum, c) => sum + clampPercent(c.completionPercentage), 0) /
              catCourses.length
          )
        : 0;

    return {
      categoryId: catId,
      name: cat.name,
      courseCount: catCourses.length,
      topicCount: catTopics.length,
      completedTopics: catTopics.filter((t) => t.status === 'Completed').length,
      progress: catProgress,
    };
  });

  return {
    overallProgress,
    totalCourses: normalizedCourses.length,
    completedCourses,
    ongoingCourses,
    notStartedCourses,
    totalTopics,
    completedTopics,
    ongoingTopics,
    notStartedTopics,
    remainingTopics,
    categoryStats,
  };
}

module.exports = {
  DEFAULT_PROFILE,
  DEFAULT_LEARNING_CATEGORIES,
  createEmptyHackathonSlots,
  createDefaultCloudModules,
  clampPercent,
  normalizeTopic,
  recalculateCourseProgress,
  calculateLearningAnalytics,
};
