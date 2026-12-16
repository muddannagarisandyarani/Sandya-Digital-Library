const RAW_API_BASE = (import.meta.env.VITE_API_URL || '').replace(/\/+$/, '');
// In dev, Vite proxies /api to localhost:5000 if VITE_API_URL is omitted or matches
const API_BASE =
  import.meta.env.DEV && RAW_API_BASE === 'http://localhost:5000' ? '' : RAW_API_BASE;

export function resolveApiUrl(path) {
  if (!path) return '';
  if (path.startsWith('http://') || path.startsWith('https://') || path.startsWith('data:') || path.startsWith('blob:')) {
    return path;
  }
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${API_BASE}${normalized}`;
}

async function request(path, options = {}) {
  const url = `${API_BASE}${path}`;
  const isFormData = options.body instanceof FormData;
  const headers = {
    ...(isFormData ? {} : { 'Content-Type': 'application/json' }),
    ...(options.headers || {}),
  };

  const res = await fetch(url, {
    ...options,
    headers,
  });

  const contentType = res.headers.get('content-type') || '';
  const data = contentType.includes('application/json') ? await res.json() : null;

  if (!res.ok) {
    throw new Error(data?.message || `Request failed (${res.status})`);
  }
  return data;
}

export const api = {
  // Health & Dashboard
  getHealth: () => request('/api/health'),
  getDashboardSummary: () => request('/api/dashboard/summary'),
  recordActivity: (payload) =>
    request('/api/dashboard/activity', {
      method: 'POST',
      body: JSON.stringify(payload),
    }).catch(() => null),

  // Profile
  getProfile: () => request('/api/profile'),
  updateProfile: (payload) =>
    request('/api/profile', {
      method: 'PUT',
      body: JSON.stringify(payload),
    }),

  // Hackathons
  getHackathons: () => request('/api/hackathons'),
  createHackathon: (formData) =>
    request('/api/hackathons', { method: 'POST', body: formData }),
  updateHackathon: (id, formData) =>
    request(`/api/hackathons/${id}`, { method: 'PUT', body: formData }),
  deleteHackathon: (id) =>
    request(`/api/hackathons/${id}`, { method: 'DELETE' }),

  // Projects
  getProjects: () => request('/api/projects'),
  createProject: (formData) =>
    request('/api/projects', { method: 'POST', body: formData }),
  updateProject: (id, formData) =>
    request(`/api/projects/${id}`, { method: 'PUT', body: formData }),
  deleteProject: (id) =>
    request(`/api/projects/${id}`, { method: 'DELETE' }),

  // Skill Learn
  getLearningState: () => request('/api/learning'),
  createCategory: (payload) =>
    request('/api/learning/categories', { method: 'POST', body: JSON.stringify(payload) }),
  updateCategory: (id, payload) =>
    request(`/api/learning/categories/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  deleteCategory: (id) =>
    request(`/api/learning/categories/${id}`, { method: 'DELETE' }),
  createCourse: (payload) =>
    request('/api/learning/courses', { method: 'POST', body: JSON.stringify(payload) }),
  updateCourse: (id, payload) =>
    request(`/api/learning/courses/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  deleteCourse: (id) =>
    request(`/api/learning/courses/${id}`, { method: 'DELETE' }),
  createTopic: (courseId, payload) =>
    request(`/api/learning/courses/${courseId}/topics`, {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  updateTopic: (courseId, topicId, payload) =>
    request(`/api/learning/courses/${courseId}/topics/${topicId}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    }),
  deleteTopic: (courseId, topicId) =>
    request(`/api/learning/courses/${courseId}/topics/${topicId}`, {
      method: 'DELETE',
    }),

  // Certifications
  getCertifications: () => request('/api/certifications'),
  createCertification: (formData) =>
    request('/api/certifications', { method: 'POST', body: formData }),
  updateCertification: (id, formData) =>
    request(`/api/certifications/${id}`, { method: 'PUT', body: formData }),
  deleteCertification: (id) =>
    request(`/api/certifications/${id}`, { method: 'DELETE' }),

  // Careers
  getCareerProgress: () => request('/api/careers/progress'),
  updateCareerProgress: (payload) =>
    request('/api/careers/progress', { method: 'PUT', body: JSON.stringify(payload) }),
};
