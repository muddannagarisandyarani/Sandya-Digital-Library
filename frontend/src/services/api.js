import { localLibraryStore } from '../utils/localLibraryStore';

const RAW_API_BASE = (import.meta.env.VITE_API_URL || '').replace(/\/+$/, '');
// In dev, Vite proxies /api to localhost:5000 if VITE_API_URL is omitted or matches
const API_BASE =
  import.meta.env.DEV && RAW_API_BASE === 'http://localhost:5000' ? '' : RAW_API_BASE;
// On static hosts (e.g. GitHub Pages) without a deployed backend URL, fall back to IndexedDB browser storage
const USE_LOCAL_STORE = import.meta.env.PROD && !API_BASE;

export function resolveApiUrl(path) {
  if (!path) return '';
  if (
    path.startsWith('http://') ||
    path.startsWith('https://') ||
    path.startsWith('data:') ||
    path.startsWith('blob:')
  ) {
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
  getHealth: () => (USE_LOCAL_STORE ? localLibraryStore.getHealth() : request('/api/health')),
  getDashboardSummary: () =>
    USE_LOCAL_STORE ? localLibraryStore.getDashboardSummary() : request('/api/dashboard/summary'),
  recordActivity: (payload) =>
    USE_LOCAL_STORE
      ? localLibraryStore.recordActivity(payload).catch(() => null)
      : request('/api/dashboard/activity', {
          method: 'POST',
          body: JSON.stringify(payload),
        }).catch(() => null),

  // Profile
  getProfile: () => (USE_LOCAL_STORE ? localLibraryStore.getProfile() : request('/api/profile')),
  updateProfile: (payload) =>
    USE_LOCAL_STORE
      ? localLibraryStore.updateProfile(payload)
      : request('/api/profile', {
          method: 'PUT',
          body: JSON.stringify(payload),
        }),

  // Hackathons
  getHackathons: () =>
    USE_LOCAL_STORE ? localLibraryStore.getHackathons() : request('/api/hackathons'),
  createHackathon: (formData) =>
    USE_LOCAL_STORE
      ? localLibraryStore.createHackathon(formData)
      : request('/api/hackathons', { method: 'POST', body: formData }),
  updateHackathon: (id, formData) =>
    USE_LOCAL_STORE
      ? localLibraryStore.updateHackathon(id, formData)
      : request(`/api/hackathons/${id}`, { method: 'PUT', body: formData }),
  deleteHackathon: (id) =>
    USE_LOCAL_STORE
      ? localLibraryStore.deleteHackathon(id)
      : request(`/api/hackathons/${id}`, { method: 'DELETE' }),

  // Projects
  getProjects: () => (USE_LOCAL_STORE ? localLibraryStore.getProjects() : request('/api/projects')),
  createProject: (formData) =>
    USE_LOCAL_STORE
      ? localLibraryStore.createProject(formData)
      : request('/api/projects', { method: 'POST', body: formData }),
  updateProject: (id, formData) =>
    USE_LOCAL_STORE
      ? localLibraryStore.updateProject(id, formData)
      : request(`/api/projects/${id}`, { method: 'PUT', body: formData }),
  deleteProject: (id) =>
    USE_LOCAL_STORE
      ? localLibraryStore.deleteProject(id)
      : request(`/api/projects/${id}`, { method: 'DELETE' }),

  // Skill Learn
  getLearningState: () =>
    USE_LOCAL_STORE ? localLibraryStore.getLearningState() : request('/api/learning'),
  createCategory: (payload) =>
    USE_LOCAL_STORE
      ? localLibraryStore.createCategory(payload)
      : request('/api/learning/categories', { method: 'POST', body: JSON.stringify(payload) }),
  updateCategory: (id, payload) =>
    USE_LOCAL_STORE
      ? localLibraryStore.updateCategory(id, payload)
      : request(`/api/learning/categories/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  deleteCategory: (id) =>
    USE_LOCAL_STORE
      ? localLibraryStore.deleteCategory(id)
      : request(`/api/learning/categories/${id}`, { method: 'DELETE' }),
  createCourse: (payload) =>
    USE_LOCAL_STORE
      ? localLibraryStore.createCourse(payload)
      : request('/api/learning/courses', { method: 'POST', body: JSON.stringify(payload) }),
  updateCourse: (id, payload) =>
    USE_LOCAL_STORE
      ? localLibraryStore.updateCourse(id, payload)
      : request(`/api/learning/courses/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  deleteCourse: (id) =>
    USE_LOCAL_STORE
      ? localLibraryStore.deleteCourse(id)
      : request(`/api/learning/courses/${id}`, { method: 'DELETE' }),
  createTopic: (courseId, payload) =>
    USE_LOCAL_STORE
      ? localLibraryStore.createTopic(courseId, payload)
      : request(`/api/learning/courses/${courseId}/topics`, {
          method: 'POST',
          body: JSON.stringify(payload),
        }),
  updateTopic: (courseId, topicId, payload) =>
    USE_LOCAL_STORE
      ? localLibraryStore.updateTopic(courseId, topicId, payload)
      : request(`/api/learning/courses/${courseId}/topics/${topicId}`, {
          method: 'PUT',
          body: JSON.stringify(payload),
        }),
  deleteTopic: (courseId, topicId) =>
    USE_LOCAL_STORE
      ? localLibraryStore.deleteTopic(courseId, topicId)
      : request(`/api/learning/courses/${courseId}/topics/${topicId}`, {
          method: 'DELETE',
        }),

  // Certifications
  getCertifications: () =>
    USE_LOCAL_STORE ? localLibraryStore.getCertifications() : request('/api/certifications'),
  createCertification: (formData) =>
    USE_LOCAL_STORE
      ? localLibraryStore.createCertification(formData)
      : request('/api/certifications', { method: 'POST', body: formData }),
  updateCertification: (id, formData) =>
    USE_LOCAL_STORE
      ? localLibraryStore.updateCertification(id, formData)
      : request(`/api/certifications/${id}`, { method: 'PUT', body: formData }),
  deleteCertification: (id) =>
    USE_LOCAL_STORE
      ? localLibraryStore.deleteCertification(id)
      : request(`/api/certifications/${id}`, { method: 'DELETE' }),

  // Careers
  getCareerProgress: () =>
    USE_LOCAL_STORE ? localLibraryStore.getCareerProgress() : request('/api/careers/progress'),
  updateCareerProgress: (payload) =>
    USE_LOCAL_STORE
      ? localLibraryStore.updateCareerProgress(payload)
      : request('/api/careers/progress', { method: 'PUT', body: JSON.stringify(payload) }),

  // Cloud Computing 5 Modules
  getCloudModules: () =>
    USE_LOCAL_STORE ? localLibraryStore.getCloudModules() : request('/api/cloud-modules'),
  updateCloudModule: (moduleNumber, payload) =>
    USE_LOCAL_STORE
      ? localLibraryStore.updateCloudModule(moduleNumber, payload)
      : request(`/api/cloud-modules/${moduleNumber}`, {
          method: 'PUT',
          body: JSON.stringify(payload),
        }),
  createCloudTopic: (moduleNumber, payload) =>
    USE_LOCAL_STORE
      ? localLibraryStore.createCloudTopic(moduleNumber, payload)
      : request(`/api/cloud-modules/${moduleNumber}/topics`, {
          method: 'POST',
          body: JSON.stringify(payload),
        }),
  updateCloudTopic: (moduleNumber, topicId, payload) =>
    USE_LOCAL_STORE
      ? localLibraryStore.updateCloudTopic(moduleNumber, topicId, payload)
      : request(`/api/cloud-modules/${moduleNumber}/topics/${topicId}`, {
          method: 'PUT',
          body: JSON.stringify(payload),
        }),
  deleteCloudTopic: (moduleNumber, topicId) =>
    USE_LOCAL_STORE
      ? localLibraryStore.deleteCloudTopic(moduleNumber, topicId)
      : request(`/api/cloud-modules/${moduleNumber}/topics/${topicId}`, {
          method: 'DELETE',
        }),
};
