import React, { useCallback, useEffect, useState } from 'react';
import {
  Calendar,
  Edit3,
  Eye,
  FileText,
  Image as ImageIcon,
  Layers,
  Plus,
  Trash2,
  Trophy,
  Upload,
  Users,
  X,
} from 'lucide-react';
import { api, resolveApiUrl } from '../services/api';
import FilePreviewModal from '../components/FilePreviewModal';
import ConfirmModal from '../components/ConfirmModal';

const EMPTY_FORM = {
  name: '',
  organizer: '',
  problemStatement: '',
  description: '',
  theme: '',
  teamMembers: '',
  technologies: '',
  participationDate: '',
  projectDeveloped: '',
  outcome: '',
};

export default function HackathonsPage() {
  const [hackathons, setHackathons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [editingItem, setEditingItem] = useState(null);
  const [isNewModal, setIsNewModal] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [certFiles, setCertFiles] = useState([]);
  const [docFiles, setDocFiles] = useState([]);
  const [imgFiles, setImgFiles] = useState([]);
  const [removeFileIds, setRemoveFileIds] = useState([]);
  const [saving, setSaving] = useState(false);

  const [detailItem, setDetailItem] = useState(null);
  const [previewFile, setPreviewFile] = useState(null);
  const [confirmTarget, setConfirmTarget] = useState(null);

  const fetchHackathons = useCallback(async () => {
    try {
      setLoading(true);
      const res = await api.getHackathons();
      setHackathons(res.data || []);
      setError('');
    } catch (err) {
      setError(err.message || 'Failed to load hackathons.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchHackathons();
  }, [fetchHackathons]);

  const openEditModal = (item, isCreatingNew = false) => {
    setIsNewModal(isCreatingNew);
    setEditingItem(item);
    setForm({
      name: item?.name || '',
      organizer: item?.organizer || '',
      problemStatement: item?.problemStatement || '',
      description: item?.description || '',
      theme: item?.theme || '',
      teamMembers: (item?.teamMembers || []).join(', '),
      technologies: (item?.technologies || []).join(', '),
      participationDate: item?.participationDate || '',
      projectDeveloped: item?.projectDeveloped || '',
      outcome: item?.outcome || '',
    });
    setCertFiles([]);
    setDocFiles([]);
    setImgFiles([]);
    setRemoveFileIds([]);
    setError('');
  };

  const closeFormModal = () => {
    setEditingItem(null);
    setIsNewModal(false);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) {
      setError('Hackathon name is required.');
      return;
    }

    setSaving(true);
    setError('');
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => fd.append(k, v));
      if (removeFileIds.length > 0) {
        fd.append('removeFileIds', JSON.stringify(removeFileIds));
      }
      certFiles.forEach((f) => fd.append('certificates', f));
      docFiles.forEach((f) => fd.append('documents', f));
      imgFiles.forEach((f) => fd.append('images', f));

      if (isNewModal) {
        await api.createHackathon(fd);
      } else {
        await api.updateHackathon(editingItem._id, fd);
      }
      closeFormModal();
      await fetchHackathons();
    } catch (err) {
      setError(err.message || 'Failed to save hackathon.');
    } finally {
      setSaving(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!confirmTarget) return;
    try {
      await api.deleteHackathon(confirmTarget._id);
      setConfirmTarget(null);
      if (detailItem?._id === confirmTarget._id) setDetailItem(null);
      await fetchHackathons();
    } catch (err) {
      setError(err.message || 'Failed to clear/delete hackathon.');
    }
  };

  const toggleRemoveExistingFile = (file) => {
    const id = String(file._id || file.filename);
    setRemoveFileIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const filledCount = hackathons.filter((h) => !h.isEmpty).length;

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400 mb-1">
            <Trophy className="w-4 h-4" />
            <span>Hackathon Records</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            Hackathons
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
            Five structured hackathon slots ready for your real participation records, teams,
            outcomes, and certificates ({filledCount} recorded).
          </p>
        </div>

        <button
          type="button"
          onClick={() => openEditModal(null, true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 text-white text-xs font-bold shadow-lg shadow-amber-500/20 hover:brightness-110 cursor-pointer self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Add Extra Hackathon</span>
        </button>
      </div>

      {error && (
        <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-600 dark:text-rose-300 text-xs font-medium">
          {error}
        </div>
      )}

      {/* 5 Placeholder / Hackathon Cards Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {[1, 2, 3, 4, 5].map((n) => (
            <div key={n} className="h-64 rounded-2xl glass-card animate-pulse p-5" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {hackathons.map((item, idx) => {
            const label = item.slotNumber ? `Hackathon #${item.slotNumber}` : `Hackathon #${idx + 1}`;
            const allAttachments = [
              ...(item.certificates || []),
              ...(item.documents || []),
              ...(item.images || []),
            ];

            if (item.isEmpty) {
              return (
                <div
                  key={item._id}
                  className="rounded-2xl border-2 border-dashed border-slate-300 dark:border-slate-700/80 bg-white/50 dark:bg-slate-900/30 p-6 flex flex-col justify-between min-h-[260px] hover:border-amber-500/60 transition-all"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="px-2.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-700 dark:text-amber-300 text-[11px] font-bold">
                        {label} • Placeholder
                      </span>
                      <Trophy className="w-5 h-5 text-slate-400" />
                    </div>
                    <h3 className="text-base font-bold text-slate-700 dark:text-slate-200">
                      Empty Hackathon Slot
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                      Add your hackathon name, organizer, problem statement, team members, project
                      developed, outcome, and supporting certificates or images when ready.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => openEditModal(item, false)}
                    className="mt-4 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/30 text-amber-700 dark:text-amber-300 text-xs font-bold transition-all cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add Hackathon Details</span>
                  </button>
                </div>
              );
            }

            return (
              <div
                key={item._id}
                className="rounded-2xl glass-card glass-card-hover p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <span className="px-2.5 py-1 rounded-full bg-amber-500/15 text-amber-700 dark:text-amber-300 text-[11px] font-bold">
                      {label}
                    </span>
                    {item.participationDate && (
                      <span className="inline-flex items-center gap-1 text-[11px] text-slate-500 dark:text-slate-400">
                        <Calendar className="w-3 h-3" />
                        {item.participationDate}
                      </span>
                    )}
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white line-clamp-1">
                      {item.name}
                    </h3>
                    {item.organizer && (
                      <p className="text-xs font-semibold text-cyan-600 dark:text-cyan-400 mt-0.5">
                        {item.organizer}
                      </p>
                    )}
                  </div>

                  {item.theme && (
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-[11px] font-medium text-slate-700 dark:text-slate-300">
                      <Layers className="w-3 h-3 text-cyan-500" />
                      <span>{item.theme}</span>
                    </div>
                  )}

                  {item.description && (
                    <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
                      {item.description}
                    </p>
                  )}

                  {item.technologies?.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {item.technologies.slice(0, 4).map((t) => (
                        <span
                          key={t}
                          className="px-2 py-0.5 rounded-md bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 text-[10px] font-semibold"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  )}

                  {allAttachments.length > 0 && (
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                      <FileText className="w-3.5 h-3.5 text-cyan-500" />
                      <span>{allAttachments.length} attachment(s) uploaded</span>
                    </div>
                  )}
                </div>

                <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => setDetailItem(item)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-700 dark:text-cyan-300 text-xs font-semibold cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>View Details</span>
                  </button>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => openEditModal(item, false)}
                      className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:text-cyan-500 cursor-pointer"
                      title="Edit hackathon"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmTarget(item)}
                      className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:text-rose-500 cursor-pointer"
                      title={item.slotNumber ? 'Clear slot' : 'Delete hackathon'}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Add / Edit Modal */}
      {(editingItem || isNewModal) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm animate-fadeIn">
          <div className="w-full max-w-3xl max-h-[90vh] rounded-3xl bg-white dark:bg-[#0b1329] border border-slate-200 dark:border-slate-700 shadow-2xl flex flex-col overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                {isNewModal
                  ? 'Add Hackathon Record'
                  : editingItem?.slotNumber
                  ? `Hackathon #${editingItem.slotNumber} Details`
                  : 'Edit Hackathon Record'}
              </h3>
              <button
                type="button"
                onClick={closeFormModal}
                className="p-1.5 rounded-xl text-slate-400 hover:text-slate-800 dark:hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="p-5 space-y-4 overflow-y-auto">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
                    Hackathon Name *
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
                    Organizer
                  </label>
                  <input
                    type="text"
                    value={form.organizer}
                    onChange={(e) => setForm((p) => ({ ...p, organizer: e.target.value }))}
                    className="w-full rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
                    Theme / Domain
                  </label>
                  <input
                    type="text"
                    value={form.theme}
                    onChange={(e) => setForm((p) => ({ ...p, theme: e.target.value }))}
                    className="w-full rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
                    Participation Date
                  </label>
                  <input
                    type="date"
                    value={form.participationDate}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, participationDate: e.target.value }))
                    }
                    className="w-full rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs text-slate-900 dark:text-white"
                  />
                </div>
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

              <div>
                <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
                  Description
                </label>
                <textarea
                  rows={2}
                  value={form.description}
                  onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
                  className="w-full rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs text-slate-900 dark:text-white"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
                    Team Members (comma-separated)
                  </label>
                  <input
                    type="text"
                    value={form.teamMembers}
                    onChange={(e) => setForm((p) => ({ ...p, teamMembers: e.target.value }))}
                    className="w-full rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
                    Technologies Used (comma-separated)
                  </label>
                  <input
                    type="text"
                    value={form.technologies}
                    onChange={(e) => setForm((p) => ({ ...p, technologies: e.target.value }))}
                    className="w-full rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
                    Project Developed
                  </label>
                  <input
                    type="text"
                    value={form.projectDeveloped}
                    onChange={(e) => setForm((p) => ({ ...p, projectDeveloped: e.target.value }))}
                    className="w-full rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
                    Results / Outcome
                  </label>
                  <input
                    type="text"
                    value={form.outcome}
                    onChange={(e) => setForm((p) => ({ ...p, outcome: e.target.value }))}
                    className="w-full rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs text-slate-900 dark:text-white"
                  />
                </div>
              </div>

              {/* Existing attachments if editing */}
              {!isNewModal &&
                editingItem &&
                [
                  ...(editingItem.certificates || []),
                  ...(editingItem.documents || []),
                  ...(editingItem.images || []),
                ].length > 0 && (
                  <div className="space-y-2 p-3 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800">
                    <div className="text-[11px] font-bold uppercase text-slate-500">
                      Existing Attachments (click to mark for removal)
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {[
                        ...(editingItem.certificates || []),
                        ...(editingItem.documents || []),
                        ...(editingItem.images || []),
                      ].map((f) => {
                        const id = String(f._id || f.filename);
                        const marked = removeFileIds.includes(id);
                        return (
                          <button
                            key={id}
                            type="button"
                            onClick={() => toggleRemoveExistingFile(f)}
                            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs border cursor-pointer ${
                              marked
                                ? 'bg-rose-500/15 border-rose-500 text-rose-500 line-through'
                                : 'bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                            }`}
                          >
                            <span>{f.originalName || f.filename}</span>
                            <X className="w-3 h-3" />
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

              {/* File Uploads */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <label className="flex flex-col items-center justify-center p-3 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 hover:border-cyan-500 cursor-pointer text-center">
                  <Upload className="w-4 h-4 text-cyan-500 mb-1" />
                  <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                    Certificates
                  </span>
                  <span className="text-[10px] text-slate-400">
                    {certFiles.length ? `${certFiles.length} selected` : 'PDF / Images'}
                  </span>
                  <input
                    type="file"
                    multiple
                    accept=".pdf,image/*"
                    onChange={(e) => setCertFiles(Array.from(e.target.files || []))}
                    className="hidden"
                  />
                </label>

                <label className="flex flex-col items-center justify-center p-3 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 hover:border-cyan-500 cursor-pointer text-center">
                  <FileText className="w-4 h-4 text-amber-500 mb-1" />
                  <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                    Supporting Docs
                  </span>
                  <span className="text-[10px] text-slate-400">
                    {docFiles.length ? `${docFiles.length} selected` : 'PDF / Docs'}
                  </span>
                  <input
                    type="file"
                    multiple
                    onChange={(e) => setDocFiles(Array.from(e.target.files || []))}
                    className="hidden"
                  />
                </label>

                <label className="flex flex-col items-center justify-center p-3 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 hover:border-cyan-500 cursor-pointer text-center">
                  <ImageIcon className="w-4 h-4 text-emerald-500 mb-1" />
                  <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                    Images
                  </span>
                  <span className="text-[10px] text-slate-400">
                    {imgFiles.length ? `${imgFiles.length} selected` : 'PNG / JPG'}
                  </span>
                  <input
                    type="file"
                    multiple
                    accept="image/*"
                    onChange={(e) => setImgFiles(Array.from(e.target.files || []))}
                    className="hidden"
                  />
                </label>
              </div>

              <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={closeFormModal}
                  className="px-4 py-2 rounded-xl bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-5 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 text-white text-xs font-bold shadow cursor-pointer disabled:opacity-60"
                >
                  {saving ? 'Saving...' : 'Save Hackathon'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Detail View Modal */}
      {detailItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm animate-fadeIn">
          <div className="w-full max-w-3xl max-h-[88vh] rounded-3xl bg-white dark:bg-[#0b1329] border border-slate-200 dark:border-slate-700 shadow-2xl flex flex-col overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  {detailItem.name}
                </h3>
                <p className="text-xs text-cyan-600 dark:text-cyan-400">
                  {detailItem.organizer || 'Hackathon Record'}
                  {detailItem.participationDate ? ` • ${detailItem.participationDate}` : ''}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setDetailItem(null)}
                className="p-1.5 rounded-xl text-slate-400 hover:text-slate-800 dark:hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 space-y-4 overflow-y-auto text-xs sm:text-sm">
              {detailItem.problemStatement && (
                <div>
                  <div className="text-[11px] font-bold uppercase text-slate-400 mb-1">
                    Problem Statement
                  </div>
                  <p className="text-slate-700 dark:text-slate-200">{detailItem.problemStatement}</p>
                </div>
              )}
              {detailItem.description && (
                <div>
                  <div className="text-[11px] font-bold uppercase text-slate-400 mb-1">
                    Description
                  </div>
                  <p className="text-slate-700 dark:text-slate-200">{detailItem.description}</p>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {detailItem.projectDeveloped && (
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800">
                    <div className="text-[11px] font-bold uppercase text-slate-400">
                      Project Developed
                    </div>
                    <div className="font-semibold text-slate-900 dark:text-white mt-0.5">
                      {detailItem.projectDeveloped}
                    </div>
                  </div>
                )}
                {detailItem.outcome && (
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800">
                    <div className="text-[11px] font-bold uppercase text-slate-400">
                      Results / Outcome
                    </div>
                    <div className="font-semibold text-emerald-600 dark:text-emerald-400 mt-0.5">
                      {detailItem.outcome}
                    </div>
                  </div>
                )}
              </div>

              {detailItem.teamMembers?.length > 0 && (
                <div>
                  <div className="text-[11px] font-bold uppercase text-slate-400 mb-1 flex items-center gap-1">
                    <Users className="w-3.5 h-3.5" />
                    <span>Team Members</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {detailItem.teamMembers.map((m) => (
                      <span
                        key={m}
                        className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs font-medium text-slate-700 dark:text-slate-200"
                      >
                        {m}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {detailItem.technologies?.length > 0 && (
                <div>
                  <div className="text-[11px] font-bold uppercase text-slate-400 mb-1">
                    Technologies Used
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {detailItem.technologies.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-1 rounded-lg bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 text-xs font-semibold"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Attachments Preview */}
              {[
                { label: 'Certificates', files: detailItem.certificates || [] },
                { label: 'Supporting Documents', files: detailItem.documents || [] },
                { label: 'Images & Photos', files: detailItem.images || [] },
              ].map(
                (grp) =>
                  grp.files.length > 0 && (
                    <div key={grp.label} className="space-y-2">
                      <div className="text-[11px] font-bold uppercase text-slate-400">
                        {grp.label}
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {grp.files.map((f) => {
                          const isImg =
                            f.mimetype?.startsWith('image/') ||
                            /\.(png|jpe?g|webp|gif)$/i.test(f.originalName || f.filename || '');
                          return (
                            <button
                              key={f._id || f.filename}
                              type="button"
                              onClick={() => setPreviewFile(f)}
                              className="flex items-center gap-3 p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-cyan-500/50 text-left cursor-pointer"
                            >
                              {isImg ? (
                                <img
                                  src={resolveApiUrl(f.url)}
                                  alt={f.originalName}
                                  className="w-10 h-10 rounded-lg object-cover shrink-0"
                                />
                              ) : (
                                <FileText className="w-8 h-8 text-cyan-500 shrink-0" />
                              )}
                              <div className="min-w-0 flex-1">
                                <div className="text-xs font-semibold text-slate-900 dark:text-white truncate">
                                  {f.originalName || f.filename}
                                </div>
                                <div className="text-[11px] text-cyan-600 dark:text-cyan-400">
                                  Click to preview
                                </div>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )
              )}
            </div>
          </div>
        </div>
      )}

      <FilePreviewModal file={previewFile} onClose={() => setPreviewFile(null)} />
      <ConfirmModal
        isOpen={Boolean(confirmTarget)}
        title={confirmTarget?.slotNumber ? 'Clear Hackathon Slot' : 'Delete Hackathon'}
        message={
          confirmTarget?.slotNumber
            ? `Reset Hackathon #${confirmTarget.slotNumber} ("${confirmTarget.name}") back to an empty placeholder slot?`
            : `Delete "${confirmTarget?.name}" permanently?`
        }
        confirmLabel={confirmTarget?.slotNumber ? 'Clear Slot' : 'Delete'}
        onConfirm={handleConfirmDelete}
        onCancel={() => setConfirmTarget(null)}
      />
    </div>
  );
}
