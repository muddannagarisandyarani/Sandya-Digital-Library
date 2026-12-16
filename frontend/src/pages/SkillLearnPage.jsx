import React, { useCallback, useEffect, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  Edit3,
  ExternalLink,
  FolderPlus,
  Layers,
  Link2,
  Plus,
  StickyNote,
  Trash2,
  X,
} from 'lucide-react';
import { api } from '../services/api';
import ConfirmModal from '../components/ConfirmModal';

const STATUS_COLORS = {
  Completed: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30',
  'In Progress': 'bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 border-cyan-500/30',
  'Not Started': 'bg-slate-500/15 text-slate-600 dark:text-slate-300 border-slate-500/30',
};

export default function SkillLearnPage() {
  const [state, setState] = useState({ categories: [], courses: [], analytics: null });
  const [selectedCategoryId, setSelectedCategoryId] = useState('all');
  const [expandedCourses, setExpandedCourses] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Category Modal
  const [catModalOpen, setCatModalOpen] = useState(false);
  const [catForm, setCatForm] = useState({ name: '', description: '' });

  // Course Modal
  const [courseModal, setCourseModal] = useState({ open: false, editing: null });
  const [courseForm, setCourseForm] = useState({
    categoryId: '',
    name: '',
    description: '',
    status: 'Not Started',
    completionPercentage: 0,
    startDate: '',
    completionDate: '',
    notes: '',
    resources: [],
  });
  const [newCourseRes, setNewCourseRes] = useState({ title: '', url: '' });

  // Topic Modal
  const [topicModal, setTopicModal] = useState({ open: false, courseId: null, editing: null });
  const [topicForm, setTopicForm] = useState({
    title: '',
    description: '',
    status: 'Not Started',
    progress: 0,
    startDate: '',
    completionDate: '',
    notes: '',
    resources: [],
    subtopics: [],
  });
  const [newTopicRes, setNewTopicRes] = useState({ title: '', url: '' });
  const [newSubtopicTitle, setNewSubtopicTitle] = useState('');

  const [confirmTarget, setConfirmTarget] = useState(null);
  const [saving, setSaving] = useState(false);

  const loadLearning = useCallback(async () => {
    try {
      setLoading(true);
      const res = await api.getLearningState();
      if (res?.data) setState(res.data);
      setError('');
    } catch (err) {
      setError(err.message || 'Failed to load learning data.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadLearning();
  }, [loadLearning]);

  const applyServerState = (res) => {
    if (res?.state) setState(res.state);
  };

  const handleAddCategory = async (e) => {
    e.preventDefault();
    if (!catForm.name.trim()) return;
    setSaving(true);
    try {
      const res = await api.createCategory(catForm);
      applyServerState(res);
      setCatModalOpen(false);
      setCatForm({ name: '', description: '' });
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const openCourseModal = (editing = null) => {
    const defaultCat =
      editing?.categoryId ||
      (selectedCategoryId !== 'all' ? selectedCategoryId : state.categories[0]?._id || '');
    setCourseModal({ open: true, editing });
    setCourseForm({
      categoryId: defaultCat,
      name: editing?.name || '',
      description: editing?.description || '',
      status: editing?.status || 'Not Started',
      completionPercentage: editing?.completionPercentage ?? 0,
      startDate: editing?.startDate || '',
      completionDate: editing?.completionDate || '',
      notes: editing?.notes || '',
      resources: editing?.resources || [],
    });
    setNewCourseRes({ title: '', url: '' });
  };

  const handleSaveCourse = async (e) => {
    e.preventDefault();
    if (!courseForm.name.trim() || !courseForm.categoryId) return;
    setSaving(true);
    try {
      const res = courseModal.editing
        ? await api.updateCourse(courseModal.editing._id, courseForm)
        : await api.createCourse(courseForm);
      applyServerState(res);
      if (res?.data?._id) {
        setExpandedCourses((prev) => ({ ...prev, [res.data._id]: true }));
      }
      setCourseModal({ open: false, editing: null });
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const openTopicModal = (courseId, editing = null) => {
    setTopicModal({ open: true, courseId, editing });
    setTopicForm({
      title: editing?.title || '',
      description: editing?.description || '',
      status: editing?.status || 'Not Started',
      progress: editing?.progress ?? 0,
      startDate: editing?.startDate || '',
      completionDate: editing?.completionDate || '',
      notes: editing?.notes || '',
      resources: editing?.resources || [],
      subtopics: editing?.subtopics || [],
    });
    setNewTopicRes({ title: '', url: '' });
    setNewSubtopicTitle('');
  };

  const handleSaveTopic = async (e) => {
    e.preventDefault();
    if (!topicForm.title.trim()) return;
    setSaving(true);
    try {
      const res = topicModal.editing
        ? await api.updateTopic(topicModal.courseId, topicModal.editing._id, topicForm)
        : await api.createTopic(topicModal.courseId, topicForm);
      applyServerState(res);
      setTopicModal({ open: false, courseId: null, editing: null });
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleQuickTopicComplete = async (courseId, topic) => {
    const isCompleted = topic.status === 'Completed';
    const nextStatus = isCompleted ? 'Not Started' : 'Completed';
    const nextProgress = isCompleted ? 0 : 100;
    try {
      const res = await api.updateTopic(courseId, topic._id, {
        ...topic,
        status: nextStatus,
        progress: nextProgress,
        completionDate: !isCompleted ? new Date().toISOString().slice(0, 10) : '',
      });
      applyServerState(res);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleToggleSubtopicInline = async (courseId, topic, subIdx) => {
    const nextSubtopics = (topic.subtopics || []).map((s, idx) =>
      idx === subIdx ? { ...s, completed: !s.completed } : s
    );
    const done = nextSubtopics.filter((s) => s.completed).length;
    const progress = nextSubtopics.length > 0 ? Math.round((done / nextSubtopics.length) * 100) : topic.progress;
    const status = progress >= 100 ? 'Completed' : progress > 0 ? 'In Progress' : 'Not Started';

    try {
      const res = await api.updateTopic(courseId, topic._id, {
        ...topic,
        subtopics: nextSubtopics,
        progress,
        status,
      });
      applyServerState(res);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleConfirmDelete = async () => {
    if (!confirmTarget) return;
    try {
      let res;
      if (confirmTarget.kind === 'category') {
        res = await api.deleteCategory(confirmTarget.id);
        if (selectedCategoryId === confirmTarget.id) setSelectedCategoryId('all');
      } else if (confirmTarget.kind === 'course') {
        res = await api.deleteCourse(confirmTarget.id);
      } else if (confirmTarget.kind === 'topic') {
        res = await api.deleteTopic(confirmTarget.courseId, confirmTarget.id);
      }
      applyServerState(res);
      setConfirmTarget(null);
    } catch (err) {
      setError(err.message);
    }
  };

  const analytics = state.analytics || {
    overallProgress: 0,
    totalCourses: 0,
    completedCourses: 0,
    ongoingCourses: 0,
    totalTopics: 0,
    completedTopics: 0,
    ongoingTopics: 0,
    remainingTopics: 0,
    categoryStats: [],
  };

  const visibleCourses =
    selectedCategoryId === 'all'
      ? state.courses
      : state.courses.filter((c) => String(c.categoryId) === String(selectedCategoryId));

  const getCategoryName = (catId) =>
    state.categories.find((c) => String(c._id) === String(catId))?.name || 'Uncategorized';

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-violet-600 dark:text-violet-400 mb-1">
            <BookOpen className="w-4 h-4" />
            <span>Personal Learning Management System</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            Skill Learn
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
            Organize courses, topics, subtopics, resources, and personal notes with automatic
            progress calculation and persistent database storage.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setCatModalOpen(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 text-xs font-bold hover:border-violet-500/50 cursor-pointer"
          >
            <FolderPlus className="w-4 h-4 text-violet-500" />
            <span>New Category</span>
          </button>
          <button
            type="button"
            onClick={() => openCourseModal(null)}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-purple-600 text-white text-xs font-bold shadow-lg shadow-violet-500/20 hover:brightness-110 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add Course / Subject</span>
          </button>
        </div>
      </div>

      {error && (
        <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-600 dark:text-rose-300 text-xs font-medium">
          {error}
        </div>
      )}

      {/* Overall Analytics Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="col-span-2 lg:col-span-1 rounded-2xl glass-card p-4 space-y-2">
          <div className="text-[11px] font-bold uppercase text-slate-500">Overall Progress</div>
          <div className="text-2xl font-extrabold text-violet-600 dark:text-violet-400">
            {analytics.overallProgress}%
          </div>
          <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-violet-600 to-cyan-500 transition-all duration-300"
              style={{ width: `${analytics.overallProgress}%` }}
            />
          </div>
        </div>
        {[
          { label: 'Total Courses', val: analytics.totalCourses, sub: `${analytics.completedCourses} completed` },
          { label: 'Completed Topics', val: analytics.completedTopics, sub: `of ${analytics.totalTopics} total` },
          { label: 'Ongoing Topics', val: analytics.ongoingTopics, sub: 'currently in progress' },
          { label: 'Remaining Topics', val: analytics.remainingTopics, sub: 'yet to complete' },
        ].map((s) => (
          <div key={s.label} className="rounded-2xl glass-card p-4">
            <div className="text-[11px] font-bold uppercase text-slate-500">{s.label}</div>
            <div className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1">
              {s.val}
            </div>
            <div className="text-[11px] text-slate-400">{s.sub}</div>
          </div>
        ))}
      </div>

      {/* Main Split Layout: Categories Sidebar + Courses/Topics Area */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Categories Column */}
        <aside className="lg:col-span-4 rounded-2xl glass-card p-4 space-y-2">
          <div className="flex items-center justify-between pb-2 border-b border-slate-200 dark:border-slate-800">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200 flex items-center gap-1.5">
              <Layers className="w-4 h-4 text-violet-500" />
              <span>Learning Categories ({state.categories.length})</span>
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setSelectedCategoryId('all')}
            className={`w-full text-left px-3 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center justify-between ${
              selectedCategoryId === 'all'
                ? 'bg-gradient-to-r from-violet-600 to-purple-600 text-white shadow'
                : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70'
            }`}
          >
            <span>All Categories</span>
            <span>{state.courses.length} courses</span>
          </button>

          <div className="space-y-1.5 max-h-[540px] overflow-y-auto pr-1">
            {state.categories.map((cat) => {
              const stat = analytics.categoryStats?.find(
                (s) => String(s.categoryId) === String(cat._id)
              ) || { courseCount: 0, progress: 0 };
              const active = String(selectedCategoryId) === String(cat._id);
              return (
                <div
                  key={cat._id}
                  className={`rounded-xl p-2.5 border transition-all ${
                    active
                      ? 'bg-violet-500/10 border-violet-500/40'
                      : 'border-transparent hover:bg-slate-100/70 dark:hover:bg-slate-800/40'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedCategoryId(cat._id)}
                      className="flex-1 text-left cursor-pointer min-w-0"
                    >
                      <div className="text-xs font-bold text-slate-900 dark:text-white truncate">
                        {cat.name}
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400">
                        {stat.courseCount} course(s) • {stat.progress}%
                      </div>
                    </button>
                    {!cat.isDefault && (
                      <button
                        type="button"
                        onClick={() =>
                          setConfirmTarget({
                            kind: 'category',
                            id: cat._id,
                            label: cat.name,
                          })
                        }
                        className="p-1 text-slate-400 hover:text-rose-500 cursor-pointer"
                        title="Delete custom category"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                  <div className="mt-1.5 w-full h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                    <div
                      className="h-full bg-violet-500 transition-all duration-300"
                      style={{ width: `${stat.progress}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </aside>

        {/* Courses & Topics Column */}
        <div className="lg:col-span-8 space-y-4">
          {loading ? (
            <div className="h-64 rounded-2xl glass-card animate-pulse" />
          ) : visibleCourses.length === 0 ? (
            <div className="rounded-3xl border-2 border-dashed border-slate-300 dark:border-slate-700 p-10 text-center space-y-4">
              <div className="w-12 h-12 mx-auto rounded-2xl bg-violet-500/10 text-violet-500 flex items-center justify-center">
                <BookOpen className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  No courses or topics in this category yet
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto">
                  Start by adding a course or topic. Add individual topics inside a course and
                  course completion percentage will calculate automatically.
                </p>
              </div>
              <button
                type="button"
                onClick={() => openCourseModal(null)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-violet-600 to-purple-600 text-white text-xs font-bold cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Add Course / Topic</span>
              </button>
            </div>
          ) : (
            visibleCourses.map((course) => {
              const isExpanded = expandedCourses[course._id] ?? true;
              const topics = course.topics || [];
              return (
                <div key={course._id} className="rounded-2xl glass-card overflow-hidden">
                  {/* Course Header */}
                  <div className="p-5 space-y-3">
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                      <div className="space-y-1 flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="px-2 py-0.5 rounded-md bg-violet-500/10 text-violet-700 dark:text-violet-300 text-[10px] font-bold">
                            {getCategoryName(course.categoryId)}
                          </span>
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${
                              STATUS_COLORS[course.status] || STATUS_COLORS['Not Started']
                            }`}
                          >
                            {course.status}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedCourses((p) => ({ ...p, [course._id]: !isExpanded }))
                          }
                          className="flex items-center gap-2 text-left cursor-pointer group"
                        >
                          {isExpanded ? (
                            <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                          ) : (
                            <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
                          )}
                          <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white group-hover:text-violet-500">
                            {course.name}
                          </h3>
                        </button>
                        {course.description && (
                          <p className="text-xs text-slate-600 dark:text-slate-400 pl-6">
                            {course.description}
                          </p>
                        )}
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => openTopicModal(course._id, null)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-violet-500/15 text-violet-700 dark:text-violet-300 text-xs font-bold hover:bg-violet-500/25 cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>Add Topic</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => openCourseModal(course)}
                          className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-cyan-500 cursor-pointer"
                          title="Edit course"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setConfirmTarget({
                              kind: 'course',
                              id: course._id,
                              label: course.name,
                            })
                          }
                          className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-rose-500 cursor-pointer"
                          title="Delete course"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    {/* Course Progress Bar */}
                    <div className="space-y-1 pl-6">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-slate-500 dark:text-slate-400">
                          {topics.length > 0
                            ? `Auto-calculated from ${topics.length} topic(s)`
                            : 'Course progress'}
                        </span>
                        <span className="font-extrabold text-violet-600 dark:text-violet-400">
                          {course.completionPercentage}%
                        </span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-violet-600 via-cyan-500 to-emerald-400 transition-all duration-300"
                          style={{ width: `${course.completionPercentage}%` }}
                        />
                      </div>
                    </div>

                    {/* Course Notes & Resources */}
                    {(course.notes || course.resources?.length > 0) && (
                      <div className="pl-6 flex flex-wrap items-center gap-3 text-xs pt-1">
                        {course.resources?.map((r, idx) => (
                          <a
                            key={idx}
                            href={r.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-cyan-600 dark:text-cyan-400 font-medium hover:underline"
                          >
                            <Link2 className="w-3 h-3" />
                            <span>{r.title}</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        ))}
                        {course.notes && (
                          <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400">
                            <StickyNote className="w-3.5 h-3.5 text-amber-500" />
                            <span className="line-clamp-1">{course.notes}</span>
                          </span>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Expanded Topics List */}
                  {isExpanded && (
                    <div className="border-t border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/40 p-4 space-y-2.5">
                      {topics.length === 0 ? (
                        <div className="text-center py-4 text-xs text-slate-500 dark:text-slate-400">
                          No topics added yet. Click &ldquo;Add Topic&rdquo; to track individual
                          topics and subtopics.
                        </div>
                      ) : (
                        topics.map((topic) => (
                          <div
                            key={topic._id}
                            className="rounded-xl bg-white dark:bg-[#0b1329] border border-slate-200 dark:border-slate-800 p-3.5 space-y-2.5"
                          >
                            <div className="flex items-start justify-between gap-3">
                              <div className="flex items-start gap-2.5 min-w-0">
                                <button
                                  type="button"
                                  onClick={() => handleQuickTopicComplete(course._id, topic)}
                                  title={
                                    topic.status === 'Completed'
                                      ? 'Mark as Not Started'
                                      : 'Mark as Completed'
                                  }
                                  className={`mt-0.5 cursor-pointer shrink-0 ${
                                    topic.status === 'Completed'
                                      ? 'text-emerald-500'
                                      : 'text-slate-400 hover:text-emerald-500'
                                  }`}
                                >
                                  <CheckCircle2 className="w-5 h-5" />
                                </button>
                                <div className="min-w-0">
                                  <div className="flex flex-wrap items-center gap-2">
                                    <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                                      {topic.title}
                                    </span>
                                    <span
                                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${
                                        STATUS_COLORS[topic.status] || STATUS_COLORS['Not Started']
                                      }`}
                                    >
                                      {topic.status} ({topic.progress}%)
                                    </span>
                                  </div>
                                  {topic.description && (
                                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                                      {topic.description}
                                    </p>
                                  )}
                                </div>
                              </div>

                              <div className="flex items-center gap-1 shrink-0">
                                <button
                                  type="button"
                                  onClick={() => openTopicModal(course._id, topic)}
                                  className="p-1.5 rounded-lg text-slate-500 hover:text-cyan-500 cursor-pointer"
                                  title="Edit topic"
                                >
                                  <Edit3 className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() =>
                                    setConfirmTarget({
                                      kind: 'topic',
                                      courseId: course._id,
                                      id: topic._id,
                                      label: topic.title,
                                    })
                                  }
                                  className="p-1.5 rounded-lg text-slate-500 hover:text-rose-500 cursor-pointer"
                                  title="Delete topic"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>

                            {/* Topic Progress Bar */}
                            <div className="w-full h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                              <div
                                className="h-full bg-cyan-500 transition-all duration-300"
                                style={{ width: `${topic.progress}%` }}
                              />
                            </div>

                            {/* Subtopics */}
                            {topic.subtopics?.length > 0 && (
                              <div className="flex flex-wrap gap-2 pt-1">
                                {topic.subtopics.map((sub, sIdx) => (
                                  <button
                                    key={sub._id || sIdx}
                                    type="button"
                                    onClick={() =>
                                      handleToggleSubtopicInline(course._id, topic, sIdx)
                                    }
                                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-medium border cursor-pointer transition-all ${
                                      sub.completed
                                        ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-700 dark:text-emerald-300 line-through'
                                        : 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                                    }`}
                                  >
                                    <CheckCircle2 className="w-3 h-3" />
                                    <span>{sub.title}</span>
                                  </button>
                                ))}
                              </div>
                            )}

                            {/* Topic Resources & Notes */}
                            {(topic.resources?.length > 0 || topic.notes || topic.startDate) && (
                              <div className="flex flex-wrap items-center gap-2.5 text-[11px] text-slate-500 dark:text-slate-400 pt-1">
                                {topic.startDate && (
                                  <span className="inline-flex items-center gap-1">
                                    <Clock className="w-3 h-3" />
                                    {topic.startDate}
                                    {topic.completionDate ? ` → ${topic.completionDate}` : ''}
                                  </span>
                                )}
                                {topic.resources?.map((r, idx) => (
                                  <a
                                    key={idx}
                                    href={r.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1 text-cyan-600 dark:text-cyan-400 hover:underline"
                                  >
                                    <Link2 className="w-3 h-3" />
                                    <span>{r.title}</span>
                                  </a>
                                ))}
                                {topic.notes && (
                                  <span className="inline-flex items-center gap-1">
                                    <StickyNote className="w-3 h-3 text-amber-500" />
                                    <span>{topic.notes}</span>
                                  </span>
                                )}
                              </div>
                            )}
                          </div>
                        ))
                      )}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Add Category Modal */}
      {catModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm animate-fadeIn">
          <div className="w-full max-w-md rounded-3xl bg-white dark:bg-[#0b1329] border border-slate-200 dark:border-slate-700 shadow-2xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Create Learning Category
              </h3>
              <button
                type="button"
                onClick={() => setCatModalOpen(false)}
                className="p-1 text-slate-400 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleAddCategory} className="space-y-3">
              <div>
                <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
                  Category Name *
                </label>
                <input
                  type="text"
                  required
                  value={catForm.name}
                  onChange={(e) => setCatForm((p) => ({ ...p, name: e.target.value }))}
                  className="w-full rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs text-slate-900 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
                  Description
                </label>
                <textarea
                  rows={2}
                  value={catForm.description}
                  onChange={(e) => setCatForm((p) => ({ ...p, description: e.target.value }))}
                  className="w-full rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs text-slate-900 dark:text-white"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setCatModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-200 dark:bg-slate-800 text-xs font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-4 py-2 rounded-xl bg-violet-600 text-white text-xs font-bold cursor-pointer"
                >
                  Create Category
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Course Modal */}
      {courseModal.open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm animate-fadeIn">
          <div className="w-full max-w-2xl max-h-[90vh] rounded-3xl bg-white dark:bg-[#0b1329] border border-slate-200 dark:border-slate-700 shadow-2xl flex flex-col overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                {courseModal.editing ? 'Edit Course / Subject' : 'Add Course / Subject'}
              </h3>
              <button
                type="button"
                onClick={() => setCourseModal({ open: false, editing: null })}
                className="p-1 text-slate-400 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSaveCourse} className="p-5 space-y-4 overflow-y-auto">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
                    Category *
                  </label>
                  <select
                    required
                    value={courseForm.categoryId}
                    onChange={(e) => setCourseForm((p) => ({ ...p, categoryId: e.target.value }))}
                    className="w-full rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs text-slate-900 dark:text-white"
                  >
                    {state.categories.map((c) => (
                      <option key={c._id} value={c._id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
                    Course / Topic Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={courseForm.name}
                    onChange={(e) => setCourseForm((p) => ({ ...p, name: e.target.value }))}
                    className="w-full rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs text-slate-900 dark:text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
                  Short Description
                </label>
                <textarea
                  rows={2}
                  value={courseForm.description}
                  onChange={(e) => setCourseForm((p) => ({ ...p, description: e.target.value }))}
                  className="w-full rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs text-slate-900 dark:text-white"
                />
              </div>

              {(!courseModal.editing || (courseModal.editing.topics || []).length === 0) && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
                      Status
                    </label>
                    <select
                      value={courseForm.status}
                      onChange={(e) => {
                        const st = e.target.value;
                        setCourseForm((p) => ({
                          ...p,
                          status: st,
                          completionPercentage:
                            st === 'Completed' ? 100 : st === 'Not Started' ? 0 : p.completionPercentage || 25,
                        }));
                      }}
                      className="w-full rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs text-slate-900 dark:text-white"
                    >
                      {['Not Started', 'In Progress', 'Completed'].map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
                      Progress ({courseForm.completionPercentage}%)
                    </label>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={courseForm.completionPercentage}
                      onChange={(e) => {
                        const pct = Number(e.target.value);
                        setCourseForm((p) => ({
                          ...p,
                          completionPercentage: pct,
                          status: pct >= 100 ? 'Completed' : pct > 0 ? 'In Progress' : 'Not Started',
                        }));
                      }}
                      className="w-full accent-violet-500"
                    />
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
                    Start Date (Optional)
                  </label>
                  <input
                    type="date"
                    value={courseForm.startDate}
                    onChange={(e) => setCourseForm((p) => ({ ...p, startDate: e.target.value }))}
                    className="w-full rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
                    Completion Date (Optional)
                  </label>
                  <input
                    type="date"
                    value={courseForm.completionDate}
                    onChange={(e) =>
                      setCourseForm((p) => ({ ...p, completionDate: e.target.value }))
                    }
                    className="w-full rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs text-slate-900 dark:text-white"
                  />
                </div>
              </div>

              {/* Learning Resources */}
              <div className="space-y-2">
                <label className="block text-[11px] font-bold uppercase text-slate-500">
                  Learning Resources
                </label>
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="text"
                    placeholder="Resource title"
                    value={newCourseRes.title}
                    onChange={(e) => setNewCourseRes((p) => ({ ...p, title: e.target.value }))}
                    className="flex-1 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs"
                  />
                  <input
                    type="url"
                    placeholder="https://..."
                    value={newCourseRes.url}
                    onChange={(e) => setNewCourseRes((p) => ({ ...p, url: e.target.value }))}
                    className="flex-1 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (!newCourseRes.title.trim() || !newCourseRes.url.trim()) return;
                      setCourseForm((p) => ({
                        ...p,
                        resources: [...p.resources, { ...newCourseRes }],
                      }));
                      setNewCourseRes({ title: '', url: '' });
                    }}
                    className="px-3 py-2 rounded-xl bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 text-xs font-bold cursor-pointer"
                  >
                    Add
                  </button>
                </div>
                {courseForm.resources.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {courseForm.resources.map((r, i) => (
                      <span
                        key={i}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs"
                      >
                        <span>{r.title}</span>
                        <button
                          type="button"
                          onClick={() =>
                            setCourseForm((p) => ({
                              ...p,
                              resources: p.resources.filter((_, idx) => idx !== i),
                            }))
                          }
                          className="text-rose-500 cursor-pointer"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
                  Personal Notes
                </label>
                <textarea
                  rows={2}
                  value={courseForm.notes}
                  onChange={(e) => setCourseForm((p) => ({ ...p, notes: e.target.value }))}
                  className="w-full rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs text-slate-900 dark:text-white"
                />
              </div>

              <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setCourseModal({ open: false, editing: null })}
                  className="px-4 py-2 rounded-xl bg-slate-200 dark:bg-slate-800 text-xs font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-5 py-2 rounded-xl bg-gradient-to-r from-violet-600 to-purple-600 text-white text-xs font-bold cursor-pointer"
                >
                  {saving ? 'Saving...' : 'Save Course'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Topic Modal */}
      {topicModal.open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm animate-fadeIn">
          <div className="w-full max-w-2xl max-h-[90vh] rounded-3xl bg-white dark:bg-[#0b1329] border border-slate-200 dark:border-slate-700 shadow-2xl flex flex-col overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                {topicModal.editing ? 'Edit Topic' : 'Add Topic'}
              </h3>
              <button
                type="button"
                onClick={() => setTopicModal({ open: false, courseId: null, editing: null })}
                className="p-1 text-slate-400 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSaveTopic} className="p-5 space-y-4 overflow-y-auto">
              <div>
                <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
                  Topic Name *
                </label>
                <input
                  type="text"
                  required
                  value={topicForm.title}
                  onChange={(e) => setTopicForm((p) => ({ ...p, title: e.target.value }))}
                  className="w-full rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
                  Short Description
                </label>
                <textarea
                  rows={2}
                  value={topicForm.description}
                  onChange={(e) => setTopicForm((p) => ({ ...p, description: e.target.value }))}
                  className="w-full rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs text-slate-900 dark:text-white"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
                    Completion Status
                  </label>
                  <select
                    value={topicForm.status}
                    onChange={(e) => {
                      const st = e.target.value;
                      setTopicForm((p) => ({
                        ...p,
                        status: st,
                        progress: st === 'Completed' ? 100 : st === 'Not Started' ? 0 : p.progress || 25,
                      }));
                    }}
                    className="w-full rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs text-slate-900 dark:text-white"
                  >
                    {['Not Started', 'In Progress', 'Completed'].map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
                    Progress ({topicForm.progress}%)
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={topicForm.progress}
                    onChange={(e) => {
                      const pct = Number(e.target.value);
                      setTopicForm((p) => ({
                        ...p,
                        progress: pct,
                        status: pct >= 100 ? 'Completed' : pct > 0 ? 'In Progress' : 'Not Started',
                      }));
                    }}
                    className="w-full accent-cyan-500"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
                    Start Date (Optional)
                  </label>
                  <input
                    type="date"
                    value={topicForm.startDate}
                    onChange={(e) => setTopicForm((p) => ({ ...p, startDate: e.target.value }))}
                    className="w-full rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
                    Completion Date (Optional)
                  </label>
                  <input
                    type="date"
                    value={topicForm.completionDate}
                    onChange={(e) =>
                      setTopicForm((p) => ({ ...p, completionDate: e.target.value }))
                    }
                    className="w-full rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs text-slate-900 dark:text-white"
                  />
                </div>
              </div>

              {/* Subtopics */}
              <div className="space-y-2">
                <label className="block text-[11px] font-bold uppercase text-slate-500">
                  Subtopics
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Add a subtopic..."
                    value={newSubtopicTitle}
                    onChange={(e) => setNewSubtopicTitle(e.target.value)}
                    className="flex-1 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (!newSubtopicTitle.trim()) return;
                      setTopicForm((p) => ({
                        ...p,
                        subtopics: [
                          ...p.subtopics,
                          { title: newSubtopicTitle.trim(), completed: false },
                        ],
                      }));
                      setNewSubtopicTitle('');
                    }}
                    className="px-3 py-2 rounded-xl bg-violet-500/15 text-violet-700 dark:text-violet-300 text-xs font-bold cursor-pointer"
                  >
                    Add
                  </button>
                </div>
                {topicForm.subtopics.length > 0 && (
                  <div className="space-y-1.5">
                    {topicForm.subtopics.map((s, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs"
                      >
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={s.completed}
                            onChange={() =>
                              setTopicForm((p) => ({
                                ...p,
                                subtopics: p.subtopics.map((item, i) =>
                                  i === idx ? { ...item, completed: !item.completed } : item
                                ),
                              }))
                            }
                          />
                          <span>{s.title}</span>
                        </label>
                        <button
                          type="button"
                          onClick={() =>
                            setTopicForm((p) => ({
                              ...p,
                              subtopics: p.subtopics.filter((_, i) => i !== idx),
                            }))
                          }
                          className="text-rose-500 cursor-pointer"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Resources */}
              <div className="space-y-2">
                <label className="block text-[11px] font-bold uppercase text-slate-500">
                  Learning Resources
                </label>
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="text"
                    placeholder="Resource title"
                    value={newTopicRes.title}
                    onChange={(e) => setNewTopicRes((p) => ({ ...p, title: e.target.value }))}
                    className="flex-1 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs"
                  />
                  <input
                    type="url"
                    placeholder="https://..."
                    value={newTopicRes.url}
                    onChange={(e) => setNewTopicRes((p) => ({ ...p, url: e.target.value }))}
                    className="flex-1 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (!newTopicRes.title.trim() || !newTopicRes.url.trim()) return;
                      setTopicForm((p) => ({
                        ...p,
                        resources: [...p.resources, { ...newTopicRes }],
                      }));
                      setNewTopicRes({ title: '', url: '' });
                    }}
                    className="px-3 py-2 rounded-xl bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 text-xs font-bold cursor-pointer"
                  >
                    Add
                  </button>
                </div>
                {topicForm.resources.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {topicForm.resources.map((r, i) => (
                      <span
                        key={i}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs"
                      >
                        <span>{r.title}</span>
                        <button
                          type="button"
                          onClick={() =>
                            setTopicForm((p) => ({
                              ...p,
                              resources: p.resources.filter((_, idx) => idx !== i),
                            }))
                          }
                          className="text-rose-500 cursor-pointer"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
                  Personal Notes
                </label>
                <textarea
                  rows={2}
                  value={topicForm.notes}
                  onChange={(e) => setTopicForm((p) => ({ ...p, notes: e.target.value }))}
                  className="w-full rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs text-slate-900 dark:text-white"
                />
              </div>

              <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setTopicModal({ open: false, courseId: null, editing: null })}
                  className="px-4 py-2 rounded-xl bg-slate-200 dark:bg-slate-800 text-xs font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-5 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-xs font-bold cursor-pointer"
                >
                  {saving ? 'Saving...' : 'Save Topic'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmModal
        isOpen={Boolean(confirmTarget)}
        title="Confirm Deletion"
        message={`Delete "${confirmTarget?.label}"? This action cannot be undone.`}
        confirmLabel="Delete"
        onConfirm={handleConfirmDelete}
        onCancel={() => setConfirmTarget(null)}
      />
    </div>
  );
}
