import React, { useCallback, useEffect, useState } from 'react';
import {
  Award,
  CheckCircle2,
  Edit3,
  ExternalLink,
  Eye,
  FolderGit2,
  Github,
  Globe,
  Image as ImageIcon,
  Plus,
  Search,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { api, resolveApiUrl } from '../services/api';
import FilePreviewModal from '../components/FilePreviewModal';
import ConfirmModal from '../components/ConfirmModal';

const EMPTY_FORM = {
  name: '',
  description: '',
  problemStatement: '',
  technologies: '',
  category: '',
  githubUrl: '',
  liveUrl: '',
  keyFeatures: '',
  achievement: '',
  status: 'In Progress',
  outcomes: '',
};

const STATUS_BADGE = {
  Completed: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30',
  'In Progress': 'bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 border-cyan-500/30',
  Planned: 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30',
  'On Hold': 'bg-slate-500/15 text-slate-700 dark:text-slate-300 border-slate-500/30',
};

export default function ProjectsPage() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [error, setError] = useState('');

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [newScreenshots, setNewScreenshots] = useState([]);
  const [removeScreenshotIds, setRemoveScreenshotIds] = useState([]);
  const [saving, setSaving] = useState(false);

  const [detailProject, setDetailProject] = useState(null);
  const [previewFile, setPreviewFile] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(null);

  const loadProjects = useCallback(async () => {
    try {
      setLoading(true);
      const res = await api.getProjects();
      setProjects(res.data || []);
      setError('');
    } catch (err) {
      setError(err.message || 'Failed to load projects.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadProjects();
  }, [loadProjects]);

  const openModal = (project = null) => {
    setEditing(project);
    setForm(
      project
        ? {
            name: project.name || '',
            description: project.description || '',
            problemStatement: project.problemStatement || '',
            technologies: (project.technologies || []).join(', '),
            category: project.category || '',
            githubUrl: project.githubUrl || '',
            liveUrl: project.liveUrl || '',
            keyFeatures: (project.keyFeatures || []).join('\n'),
            achievement: project.achievement || '',
            status: project.status || 'In Progress',
            outcomes: project.outcomes || '',
          }
        : EMPTY_FORM
    );
    setNewScreenshots([]);
    setRemoveScreenshotIds([]);
    setModalOpen(true);
    setError('');
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) {
      setError('Project name is required.');
      return;
    }
    setSaving(true);
    setError('');
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => fd.append(k, v));
      if (removeScreenshotIds.length > 0) {
        fd.append('removeScreenshotIds', JSON.stringify(removeScreenshotIds));
      }
      newScreenshots.forEach((f) => fd.append('screenshots', f));

      if (editing) {
        await api.updateProject(editing._id, fd);
      } else {
        await api.createProject(fd);
      }
      setModalOpen(false);
      await loadProjects();
    } catch (err) {
      setError(err.message || 'Failed to save project.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!confirmDelete) return;
    try {
      await api.deleteProject(confirmDelete._id);
      setConfirmDelete(null);
      if (detailProject?._id === confirmDelete._id) setDetailProject(null);
      await loadProjects();
    } catch (err) {
      setError(err.message || 'Failed to delete project.');
    }
  };

  const filtered = projects.filter((p) => {
    const matchesStatus = statusFilter === 'All' || p.status === statusFilter;
    const q = search.trim().toLowerCase();
    const matchesQuery =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.category?.toLowerCase().includes(q) ||
      (p.technologies || []).some((t) => t.toLowerCase().includes(q));
    return matchesStatus && matchesQuery;
  });

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-1">
            <FolderGit2 className="w-4 h-4" />
            <span>Personal Project Vault</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            Projects
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
            Add and manage your academic, Data Science, Cloud, and Full Stack projects with
            screenshots, GitHub links, and live deployments.
          </p>
        </div>

        <button
          type="button"
          onClick={() => openModal(null)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 text-white text-xs font-bold shadow-lg shadow-emerald-500/20 hover:brightness-110 cursor-pointer self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Add Project</span>
        </button>
      </div>

      {/* Filters */}
      {projects.length > 0 && (
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search projects by name, category, or technology..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white dark:bg-[#0b1329] border border-slate-200 dark:border-slate-800 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-cyan-500"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3.5 py-2.5 rounded-xl bg-white dark:bg-[#0b1329] border border-slate-200 dark:border-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200"
          >
            {['All', 'Planned', 'In Progress', 'Completed', 'On Hold'].map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </select>
        </div>
      )}

      {error && (
        <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-600 dark:text-rose-300 text-xs font-medium">
          {error}
        </div>
      )}

      {/* Empty State or Project Cards */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {[1, 2, 3].map((n) => (
            <div key={n} className="h-60 rounded-2xl glass-card animate-pulse" />
          ))}
        </div>
      ) : projects.length === 0 ? (
        <div className="rounded-3xl border-2 border-dashed border-slate-300 dark:border-slate-700 p-10 text-center space-y-4">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center">
            <FolderGit2 className="w-7 h-7" />
          </div>
          <div className="max-w-md mx-auto space-y-1.5">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              No projects added yet
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              Your Projects vault starts empty so every entry reflects your real work. Click below
              to add your first project.
            </p>
          </div>
          <button
            type="button"
            onClick={() => openModal(null)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 text-white text-xs font-bold shadow cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add Your First Project</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((project) => (
            <div
              key={project._id}
              className="rounded-2xl glass-card glass-card-hover overflow-hidden flex flex-col justify-between"
            >
              <div>
                {project.screenshots?.[0] ? (
                  <div
                    onClick={() => setPreviewFile(project.screenshots[0])}
                    className="h-40 w-full overflow-hidden bg-slate-100 dark:bg-slate-900 cursor-pointer relative group"
                  >
                    <img
                      src={resolveApiUrl(project.screenshots[0].url)}
                      alt={project.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                ) : (
                  <div className="h-24 w-full bg-gradient-to-r from-emerald-500/10 via-cyan-500/10 to-blue-500/10 flex items-center px-5 justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      {project.category || 'Project'}
                    </span>
                    <FolderGit2 className="w-6 h-6 text-emerald-500/60" />
                  </div>
                )}

                <div className="p-5 space-y-3.5">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      {project.category && (
                        <div className="text-[10px] font-bold uppercase tracking-wider text-cyan-600 dark:text-cyan-400 mb-0.5 truncate">
                          {project.category}
                        </div>
                      )}
                      <h3 className="text-base font-bold text-slate-900 dark:text-white leading-snug">
                        {project.name}
                      </h3>
                    </div>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold border shrink-0 ${
                        STATUS_BADGE[project.status] || STATUS_BADGE['In Progress']
                      }`}
                    >
                      {project.status}
                    </span>
                  </div>

                  {project.achievement && (
                    <div className="inline-flex items-start gap-1.5 px-2.5 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-700 dark:text-amber-300 text-[11px] font-semibold w-full">
                      <Award className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                      <span>{project.achievement}</span>
                    </div>
                  )}

                  {project.problemStatement && (
                    <div className="rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800/80 p-3 space-y-1">
                      <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        Problem Statement
                      </div>
                      <p className="text-xs text-slate-700 dark:text-slate-300 line-clamp-2 leading-relaxed">
                        {project.problemStatement}
                      </p>
                    </div>
                  )}

                  {project.description && (
                    <div className="space-y-1">
                      <div className="text-[10px] font-bold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
                        Proposed Solution
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-3 leading-relaxed">
                        {project.description}
                      </p>
                    </div>
                  )}

                  {project.keyFeatures?.length > 0 && (
                    <div className="space-y-1">
                      <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        Key Features
                      </div>
                      <ul className="space-y-1">
                        {project.keyFeatures.slice(0, 3).map((feat, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-1.5 text-[11px] text-slate-600 dark:text-slate-300"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                            <span className="line-clamp-1">{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {project.technologies?.length > 0 && (
                    <div className="space-y-1.5">
                      <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        Technologies Used
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {project.technologies.map((t) => (
                          <span
                            key={t}
                            className="px-2 py-0.5 rounded-md bg-cyan-500/10 border border-cyan-500/20 text-cyan-700 dark:text-cyan-300 text-[10px] font-semibold"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="px-5 py-3.5 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setDetailProject(project)}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-cyan-500/15 hover:bg-cyan-500/25 text-cyan-700 dark:text-cyan-300 text-xs font-semibold cursor-pointer transition-colors"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>View Details</span>
                  </button>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="Open Live Demo"
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-700 dark:text-emerald-300 text-xs font-semibold transition-colors"
                    >
                      <Globe className="w-3.5 h-3.5" />
                      <span>Live Demo</span>
                      <ExternalLink className="w-3 h-3 opacity-75" />
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="Open GitHub Repository"
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold transition-colors"
                    >
                      <Github className="w-3.5 h-3.5" />
                      <span>GitHub</span>
                    </a>
                  )}
                </div>

                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => openModal(project)}
                    className="p-1.5 rounded-lg text-slate-500 hover:text-cyan-500 cursor-pointer"
                    title="Edit project"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmDelete(project)}
                    className="p-1.5 rounded-lg text-slate-500 hover:text-rose-500 cursor-pointer"
                    title="Delete project"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add / Edit Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm animate-fadeIn">
          <div className="w-full max-w-3xl max-h-[90vh] rounded-3xl bg-white dark:bg-[#0b1329] border border-slate-200 dark:border-slate-700 shadow-2xl flex flex-col overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                {editing ? 'Edit Project' : 'Add New Project'}
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-1.5 rounded-xl text-slate-400 hover:text-slate-800 dark:hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="p-5 space-y-4 overflow-y-auto">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
                    Project Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                    className="w-full rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
                    Project Category
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Data Science, Cloud, Full Stack"
                    value={form.category}
                    onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))}
                    className="w-full rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
                    Development Status
                  </label>
                  <select
                    value={form.status}
                    onChange={(e) => setForm((p) => ({ ...p, status: e.target.value }))}
                    className="w-full rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs text-slate-900 dark:text-white"
                  >
                    {['Planned', 'In Progress', 'Completed', 'On Hold'].map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
                    Technologies Used (comma-separated)
                  </label>
                  <input
                    type="text"
                    placeholder="React, Node.js, MongoDB, Python"
                    value={form.technologies}
                    onChange={(e) => setForm((p) => ({ ...p, technologies: e.target.value }))}
                    className="w-full rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
                    GitHub Repository URL
                  </label>
                  <input
                    type="url"
                    placeholder="https://github.com/..."
                    value={form.githubUrl}
                    onChange={(e) => setForm((p) => ({ ...p, githubUrl: e.target.value }))}
                    className="w-full rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
                    Live Deployment URL
                  </label>
                  <input
                    type="url"
                    placeholder="https://..."
                    value={form.liveUrl}
                    onChange={(e) => setForm((p) => ({ ...p, liveUrl: e.target.value }))}
                    className="w-full rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs text-slate-900 dark:text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
                  Proposed Solution / Description
                </label>
                <textarea
                  rows={2}
                  value={form.description}
                  onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
                  className="w-full rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
                  Achievement (Optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g. IBM Hackathon project selected for regional round"
                  value={form.achievement}
                  onChange={(e) => setForm((p) => ({ ...p, achievement: e.target.value }))}
                  className="w-full rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
                  Problem Statement
                </label>
                <textarea
                  rows={2}
                  value={form.problemStatement}
                  onChange={(e) => setForm((p) => ({ ...p, problemStatement: e.target.value }))}
                  className="w-full rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs text-slate-900 dark:text-white"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
                    Key Features (one per line or comma-separated)
                  </label>
                  <textarea
                    rows={3}
                    value={form.keyFeatures}
                    onChange={(e) => setForm((p) => ({ ...p, keyFeatures: e.target.value }))}
                    className="w-full rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
                    Project Outcomes
                  </label>
                  <textarea
                    rows={3}
                    value={form.outcomes}
                    onChange={(e) => setForm((p) => ({ ...p, outcomes: e.target.value }))}
                    className="w-full rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs text-slate-900 dark:text-white"
                  />
                </div>
              </div>

              {editing?.screenshots?.length > 0 && (
                <div className="space-y-2 p-3 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800">
                  <div className="text-[11px] font-bold uppercase text-slate-500">
                    Existing Screenshots (click to mark for removal)
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {editing.screenshots.map((s) => {
                      const id = String(s._id || s.filename);
                      const marked = removeScreenshotIds.includes(id);
                      return (
                        <button
                          key={id}
                          type="button"
                          onClick={() =>
                            setRemoveScreenshotIds((prev) =>
                              prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
                            )
                          }
                          className={`relative rounded-xl overflow-hidden border-2 cursor-pointer ${
                            marked ? 'border-rose-500 opacity-40' : 'border-slate-300 dark:border-slate-700'
                          }`}
                        >
                          <img
                            src={resolveApiUrl(s.url)}
                            alt={s.originalName}
                            className="w-16 h-16 object-cover"
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              <label className="flex flex-col items-center justify-center p-4 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 hover:border-emerald-500 cursor-pointer text-center">
                <Upload className="w-5 h-5 text-emerald-500 mb-1" />
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                  Upload Project Screenshots
                </span>
                <span className="text-[11px] text-slate-400">
                  {newScreenshots.length
                    ? `${newScreenshots.length} screenshot(s) selected`
                    : 'PNG, JPG, WebP images'}
                </span>
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={(e) => setNewScreenshots(Array.from(e.target.files || []))}
                  className="hidden"
                />
              </label>

              <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-5 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 text-white text-xs font-bold shadow cursor-pointer disabled:opacity-60"
                >
                  {saving ? 'Saving...' : 'Save Project'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Detail Modal */}
      {detailProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm animate-fadeIn">
          <div className="w-full max-w-3xl max-h-[88vh] rounded-3xl bg-white dark:bg-[#0b1329] border border-slate-200 dark:border-slate-700 shadow-2xl flex flex-col overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  {detailProject.name}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {detailProject.category} • {detailProject.status}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setDetailProject(null)}
                className="p-1.5 rounded-xl text-slate-400 hover:text-slate-800 dark:hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 space-y-4 overflow-y-auto text-xs sm:text-sm">
              <div className="flex flex-wrap gap-2">
                {detailProject.githubUrl && (
                  <a
                    href={detailProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900 text-white text-xs font-semibold"
                  >
                    <Github className="w-4 h-4" />
                    <span>Open GitHub Repo</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
                {detailProject.liveUrl && (
                  <a
                    href={detailProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-600 text-white text-xs font-semibold"
                  >
                    <Globe className="w-4 h-4" />
                    <span>Open Live Deployment</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>

              {detailProject.achievement && (
                <div className="inline-flex items-start gap-2 px-3.5 py-2.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-700 dark:text-amber-300 text-xs font-semibold w-full">
                  <Award className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{detailProject.achievement}</span>
                </div>
              )}

              {detailProject.problemStatement && (
                <div>
                  <div className="text-[11px] font-bold uppercase text-slate-400 mb-1">
                    Problem Statement
                  </div>
                  <p className="text-slate-700 dark:text-slate-200 leading-relaxed">
                    {detailProject.problemStatement}
                  </p>
                </div>
              )}

              {detailProject.description && (
                <div>
                  <div className="text-[11px] font-bold uppercase text-slate-400 mb-1">
                    Proposed Solution
                  </div>
                  <p className="text-slate-700 dark:text-slate-200 leading-relaxed">
                    {detailProject.description}
                  </p>
                </div>
              )}

              {detailProject.technologies?.length > 0 && (
                <div>
                  <div className="text-[11px] font-bold uppercase text-slate-400 mb-1.5">
                    Technologies Used
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {detailProject.technologies.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-1 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-cyan-700 dark:text-cyan-300 text-xs font-semibold"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {detailProject.keyFeatures?.length > 0 && (
                <div>
                  <div className="text-[11px] font-bold uppercase text-slate-400 mb-1">
                    Key Features
                  </div>
                  <ul className="space-y-1">
                    {detailProject.keyFeatures.map((feat, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2 text-slate-700 dark:text-slate-200"
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {detailProject.outcomes && (
                <div>
                  <div className="text-[11px] font-bold uppercase text-slate-400 mb-1">
                    Outcomes
                  </div>
                  <p className="text-slate-700 dark:text-slate-200">{detailProject.outcomes}</p>
                </div>
              )}

              {detailProject.screenshots?.length > 0 && (
                <div className="space-y-2">
                  <div className="text-[11px] font-bold uppercase text-slate-400 flex items-center gap-1">
                    <ImageIcon className="w-3.5 h-3.5" />
                    <span>Screenshots</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {detailProject.screenshots.map((s) => (
                      <button
                        key={s._id || s.filename}
                        type="button"
                        onClick={() => setPreviewFile(s)}
                        className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 hover:border-cyan-500 cursor-pointer"
                      >
                        <img
                          src={resolveApiUrl(s.url)}
                          alt={s.originalName}
                          className="w-full h-44 object-cover"
                        />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      <FilePreviewModal file={previewFile} onClose={() => setPreviewFile(null)} />
      <ConfirmModal
        isOpen={Boolean(confirmDelete)}
        title="Delete Project"
        message={`Delete "${confirmDelete?.name}" and its uploaded screenshots permanently?`}
        confirmLabel="Delete"
        onConfirm={handleDelete}
        onCancel={() => setConfirmDelete(null)}
      />
    </div>
  );
}
