import React, { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Cloud,
  Edit3,
  ExternalLink,
  Layers,
  Plus,
  Trash2,
  X,
} from 'lucide-react';
import { api } from '../services/api';
import ConfirmModal from '../components/ConfirmModal';

const MODULE_ACCENTS = {
  1: 'from-sky-500 to-cyan-500',
  2: 'from-blue-500 to-indigo-500',
  3: 'from-cyan-500 to-teal-500',
  4: 'from-indigo-500 to-violet-500',
  5: 'from-blue-600 to-cyan-500',
};

const STATUS_BADGE = {
  Completed: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30',
  'In Progress': 'bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 border-cyan-500/30',
  'Not Started': 'bg-slate-500/15 text-slate-600 dark:text-slate-300 border-slate-500/30',
};

const CLOUD_LAB_URL = 'https://muddannagarisandyarani.github.io/Cloud-Computing-Lab/profile';

export default function CloudComputingPage() {
  const [modules, setModules] = useState([]);
  const [selectedModuleNumber, setSelectedModuleNumber] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Edit Module Modal
  const [editModuleModal, setEditModuleModal] = useState(null);
  const [moduleForm, setModuleForm] = useState({ title: '', subtitle: '', description: '' });

  // Add/Edit Topic Modal
  const [topicModal, setTopicModal] = useState({ open: false, moduleNumber: 1, editing: null });
  const [topicForm, setTopicForm] = useState({
    title: '',
    description: '',
    status: 'Not Started',
  });

  const [confirmDelete, setConfirmDelete] = useState(null);
  const [saving, setSaving] = useState(false);

  const loadModules = useCallback(async () => {
    try {
      setLoading(true);
      const res = await api.getCloudModules();
      const sorted = [...(res?.data || [])].sort((a, b) => a.moduleNumber - b.moduleNumber);
      setModules(sorted);
      setError('');
    } catch (err) {
      setError(err.message || 'Failed to load Cloud Computing modules.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadModules();
  }, [loadModules]);

  const activeModule =
    modules.find((m) => m.moduleNumber === selectedModuleNumber) || modules[0] || null;

  const openEditModule = (mod) => {
    setEditModuleModal(mod);
    setModuleForm({
      title: mod.title || `Module ${mod.moduleNumber}`,
      subtitle: mod.subtitle || '',
      description: mod.description || '',
    });
  };

  const handleSaveModule = async (e) => {
    e.preventDefault();
    if (!editModuleModal || !moduleForm.title.trim()) return;
    setSaving(true);
    try {
      const res = await api.updateCloudModule(editModuleModal.moduleNumber, moduleForm);
      if (res?.modules) {
        setModules([...res.modules].sort((a, b) => a.moduleNumber - b.moduleNumber));
      } else {
        await loadModules();
      }
      setEditModuleModal(null);
    } catch (err) {
      setError(err.message || 'Failed to update module.');
    } finally {
      setSaving(false);
    }
  };

  const openTopicModal = (moduleNumber, editing = null) => {
    setTopicModal({ open: true, moduleNumber, editing });
    setTopicForm({
      title: editing?.title || '',
      description: editing?.description || '',
      status: editing?.status || 'Not Started',
    });
  };

  const handleSaveTopic = async (e) => {
    e.preventDefault();
    if (!topicForm.title.trim()) return;
    setSaving(true);
    try {
      const res = topicModal.editing
        ? await api.updateCloudTopic(topicModal.moduleNumber, topicModal.editing._id, {
            ...topicForm,
            isPlaceholder: false,
          })
        : await api.createCloudTopic(topicModal.moduleNumber, {
            ...topicForm,
            isPlaceholder: false,
          });
      if (res?.modules) {
        setModules([...res.modules].sort((a, b) => a.moduleNumber - b.moduleNumber));
      } else {
        await loadModules();
      }
      setTopicModal({ open: false, moduleNumber: selectedModuleNumber, editing: null });
    } catch (err) {
      setError(err.message || 'Failed to save topic.');
    } finally {
      setSaving(false);
    }
  };

  const handleToggleTopicStatus = async (mod, topic) => {
    const order = ['Not Started', 'In Progress', 'Completed'];
    const nextStatus = order[(order.indexOf(topic.status) + 1) % order.length];
    try {
      const res = await api.updateCloudTopic(mod.moduleNumber, topic._id, { status: nextStatus });
      if (res?.modules) {
        setModules([...res.modules].sort((a, b) => a.moduleNumber - b.moduleNumber));
      }
    } catch (err) {
      setError(err.message || 'Failed to update topic status.');
    }
  };

  const handleConfirmDeleteTopic = async () => {
    if (!confirmDelete) return;
    try {
      const res = await api.deleteCloudTopic(confirmDelete.moduleNumber, confirmDelete.topic._id);
      if (res?.modules) {
        setModules([...res.modules].sort((a, b) => a.moduleNumber - b.moduleNumber));
      } else {
        await loadModules();
      }
      setConfirmDelete(null);
    } catch (err) {
      setError(err.message || 'Failed to delete topic.');
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Breadcrumb & Top Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
          <Link to="/" className="hover:text-cyan-500">
            Home
          </Link>
          <span>/</span>
          <span className="text-slate-900 dark:text-white font-semibold">Cloud Computing</span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:text-cyan-500"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Home</span>
          </Link>
          <a
            href={CLOUD_LAB_URL}
            target="_self"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-600 text-white text-xs font-bold shadow-sm hover:brightness-110 transition-all"
          >
            <Cloud className="w-3.5 h-3.5" />
            <span>Open Cloud Computing Lab</span>
            <ExternalLink className="w-3 h-3 opacity-80" />
          </a>
        </div>
      </div>

      {/* Section Header */}
      <div className="rounded-3xl glass-card p-6 lg:p-7 space-y-2">
        <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400">
          <Cloud className="w-4 h-4" />
          <span>Cloud Computing • 5 Syllabus Modules</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
          Cloud Computing Modules
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-3xl leading-relaxed">
          All 5 Cloud Computing modules are organized separately below. Select any module card to
          view, edit, or add only the syllabus topics belonging to that module.
        </p>
      </div>

      {error && (
        <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-600 dark:text-rose-300 text-xs font-medium">
          {error}
        </div>
      )}

      {/* 5 Separate Module Cards */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {[1, 2, 3, 4, 5].map((n) => (
            <div key={n} className="h-36 rounded-2xl glass-card animate-pulse" />
          ))}
        </div>
      ) : (
        <>
          <section aria-label="Cloud Computing Modules">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {modules.map((mod) => {
                const isSelected = activeModule?.moduleNumber === mod.moduleNumber;
                const topics = mod.topics || [];
                const completedCount = topics.filter((t) => t.status === 'Completed').length;
                const accent = MODULE_ACCENTS[mod.moduleNumber] || MODULE_ACCENTS[1];

                return (
                  <button
                    key={mod.moduleNumber}
                    type="button"
                    onClick={() => setSelectedModuleNumber(mod.moduleNumber)}
                    className={`text-left rounded-2xl p-4 transition-all cursor-pointer flex flex-col justify-between gap-3 border ${
                      isSelected
                        ? 'glass-card border-cyan-500 dark:border-cyan-400 ring-2 ring-cyan-500/30 shadow-lg shadow-cyan-500/10'
                        : 'glass-card glass-card-hover border-slate-200 dark:border-slate-800'
                    }`}
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <div
                          className={`w-9 h-9 rounded-xl bg-gradient-to-br ${accent} text-white flex items-center justify-center font-extrabold text-sm shadow-sm`}
                        >
                          {mod.moduleNumber}
                        </div>
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                            isSelected
                              ? 'bg-cyan-500/15 text-cyan-700 dark:text-cyan-300'
                              : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
                          }`}
                        >
                          Module {mod.moduleNumber}
                        </span>
                      </div>

                      <div>
                        <h2 className="text-sm font-bold text-slate-900 dark:text-white line-clamp-1">
                          {mod.title}
                        </h2>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-1 mt-0.5">
                          {mod.subtitle || `Unit ${mod.moduleNumber}`}
                        </p>
                      </div>
                    </div>

                    <div className="pt-2 border-t border-slate-200 dark:border-slate-800/80 flex items-center justify-between text-[11px]">
                      <span className="font-semibold text-slate-600 dark:text-slate-300">
                        {topics.length} {topics.length === 1 ? 'Topic' : 'Topics'}
                      </span>
                      <span className="text-cyan-600 dark:text-cyan-400 font-semibold">
                        {completedCount}/{topics.length} done
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Active Module Topics Section (Strictly shows ONLY the selected module's topics) */}
          {activeModule && (
            <section
              key={activeModule.moduleNumber}
              aria-label={`Module ${activeModule.moduleNumber} Topics`}
              className="rounded-2xl glass-card p-5 sm:p-6 space-y-5 animate-fadeIn"
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
                <div className="space-y-1.5">
                  <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-700 dark:text-cyan-300 text-[11px] font-bold">
                    <Layers className="w-3.5 h-3.5" />
                    <span>Module {activeModule.moduleNumber} Syllabus Topics</span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
                    {activeModule.title}
                    {activeModule.subtitle ? ` — ${activeModule.subtitle}` : ''}
                  </h2>
                  {activeModule.description && (
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-3xl">
                      {activeModule.description}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => openEditModule(activeModule)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-cyan-500/50 text-xs font-semibold cursor-pointer"
                  >
                    <Edit3 className="w-3.5 h-3.5 text-cyan-500" />
                    <span>Edit Module {activeModule.moduleNumber}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => openTopicModal(activeModule.moduleNumber, null)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white text-xs font-bold shadow-md shadow-cyan-500/20 hover:brightness-110 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Topic to Module {activeModule.moduleNumber}</span>
                  </button>
                </div>
              </div>

              {/* Topics List strictly for activeModule */}
              {(activeModule.topics || []).length === 0 ? (
                <div className="rounded-2xl border-2 border-dashed border-slate-300 dark:border-slate-700 p-8 text-center space-y-3">
                  <BookOpen className="w-8 h-8 mx-auto text-slate-400" />
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                    No topics added inside Module {activeModule.moduleNumber} yet.
                  </p>
                  <button
                    type="button"
                    onClick={() => openTopicModal(activeModule.moduleNumber, null)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 text-xs font-bold cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add First Topic</span>
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  {activeModule.topics.map((topic, idx) => (
                    <div
                      key={topic._id || `${activeModule.moduleNumber}-${idx}`}
                      className="rounded-xl bg-slate-50/90 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div className="flex items-start gap-3 min-w-0">
                        <button
                          type="button"
                          onClick={() => handleToggleTopicStatus(activeModule, topic)}
                          title="Click to cycle status (Not Started → In Progress → Completed)"
                          className={`mt-0.5 shrink-0 cursor-pointer ${
                            topic.status === 'Completed'
                              ? 'text-emerald-500'
                              : topic.status === 'In Progress'
                              ? 'text-cyan-500'
                              : 'text-slate-400 hover:text-cyan-500'
                          }`}
                        >
                          <CheckCircle2 className="w-5 h-5" />
                        </button>

                        <div className="space-y-1 min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-[11px] font-bold text-cyan-600 dark:text-cyan-400">
                              {activeModule.moduleNumber}.{idx + 1}
                            </span>
                            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                              {topic.title}
                            </h3>
                            {topic.isPlaceholder && (
                              <span className="px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-700 dark:text-amber-300 text-[10px] font-bold">
                                Placeholder
                              </span>
                            )}
                          </div>
                          {topic.description && (
                            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                              {topic.description}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                        <button
                          type="button"
                          onClick={() => handleToggleTopicStatus(activeModule, topic)}
                          className={`px-2.5 py-1 rounded-full text-[11px] font-bold border cursor-pointer ${
                            STATUS_BADGE[topic.status] || STATUS_BADGE['Not Started']
                          }`}
                        >
                          {topic.status}
                        </button>
                        <button
                          type="button"
                          onClick={() => openTopicModal(activeModule.moduleNumber, topic)}
                          className="p-2 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:text-cyan-500 cursor-pointer"
                          title="Edit topic"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setConfirmDelete({ moduleNumber: activeModule.moduleNumber, topic })
                          }
                          className="p-2 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:text-rose-500 cursor-pointer"
                          title="Delete topic"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          )}
        </>
      )}

      {/* Edit Module Modal */}
      {editModuleModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm animate-fadeIn">
          <div className="w-full max-w-lg rounded-3xl bg-white dark:bg-[#0b1329] border border-slate-200 dark:border-slate-700 shadow-2xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Edit Module {editModuleModal.moduleNumber}
              </h3>
              <button
                type="button"
                onClick={() => setEditModuleModal(null)}
                className="p-1 text-slate-400 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSaveModule} className="space-y-3">
              <div>
                <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
                  Module Title *
                </label>
                <input
                  type="text"
                  required
                  value={moduleForm.title}
                  onChange={(e) => setModuleForm((p) => ({ ...p, title: e.target.value }))}
                  className="w-full rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs text-slate-900 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
                  Unit / Topic Area Subtitle
                </label>
                <input
                  type="text"
                  value={moduleForm.subtitle}
                  onChange={(e) => setModuleForm((p) => ({ ...p, subtitle: e.target.value }))}
                  className="w-full rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs text-slate-900 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
                  Module Overview
                </label>
                <textarea
                  rows={3}
                  value={moduleForm.description}
                  onChange={(e) => setModuleForm((p) => ({ ...p, description: e.target.value }))}
                  className="w-full rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs text-slate-900 dark:text-white"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setEditModuleModal(null)}
                  className="px-4 py-2 rounded-xl bg-slate-200 dark:bg-slate-800 text-xs font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white text-xs font-bold cursor-pointer"
                >
                  {saving ? 'Saving...' : 'Save Module'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add / Edit Topic Modal */}
      {topicModal.open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm animate-fadeIn">
          <div className="w-full max-w-lg rounded-3xl bg-white dark:bg-[#0b1329] border border-slate-200 dark:border-slate-700 shadow-2xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                {topicModal.editing
                  ? `Edit Topic — Module ${topicModal.moduleNumber}`
                  : `Add Topic to Module ${topicModal.moduleNumber}`}
              </h3>
              <button
                type="button"
                onClick={() =>
                  setTopicModal({ open: false, moduleNumber: selectedModuleNumber, editing: null })
                }
                className="p-1 text-slate-400 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSaveTopic} className="space-y-3">
              <div>
                <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
                  Topic Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder={`Enter Module ${topicModal.moduleNumber} syllabus topic`}
                  value={topicForm.title}
                  onChange={(e) => setTopicForm((p) => ({ ...p, title: e.target.value }))}
                  className="w-full rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs text-slate-900 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
                  Topic Description / Notes
                </label>
                <textarea
                  rows={3}
                  value={topicForm.description}
                  onChange={(e) => setTopicForm((p) => ({ ...p, description: e.target.value }))}
                  className="w-full rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs text-slate-900 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
                  Status
                </label>
                <select
                  value={topicForm.status}
                  onChange={(e) => setTopicForm((p) => ({ ...p, status: e.target.value }))}
                  className="w-full rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs text-slate-900 dark:text-white"
                >
                  {['Not Started', 'In Progress', 'Completed'].map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() =>
                    setTopicModal({
                      open: false,
                      moduleNumber: selectedModuleNumber,
                      editing: null,
                    })
                  }
                  className="px-4 py-2 rounded-xl bg-slate-200 dark:bg-slate-800 text-xs font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white text-xs font-bold cursor-pointer"
                >
                  {saving ? 'Saving...' : 'Save Topic'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmModal
        isOpen={Boolean(confirmDelete)}
        title="Delete Topic"
        message={`Delete "${confirmDelete?.topic?.title}" from Module ${confirmDelete?.moduleNumber}?`}
        confirmLabel="Delete"
        onConfirm={handleConfirmDeleteTopic}
        onCancel={() => setConfirmDelete(null)}
      />
    </div>
  );
}
