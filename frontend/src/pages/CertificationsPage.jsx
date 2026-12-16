import React, { useCallback, useEffect, useState } from 'react';
import {
  Award,
  Calendar,
  Download,
  Edit3,
  ExternalLink,
  Eye,
  FileText,
  Plus,
  ShieldCheck,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { api, resolveApiUrl } from '../services/api';
import FilePreviewModal from '../components/FilePreviewModal';
import ConfirmModal from '../components/ConfirmModal';

const EMPTY_FORM = {
  name: '',
  issuingOrganization: '',
  issueDate: '',
  expirationDate: '',
  credentialId: '',
  verificationUrl: '',
  description: '',
  relatedSkills: '',
};

const MAX_FILE_SIZE = 15 * 1024 * 1024;

export default function CertificationsPage() {
  const [certs, setCerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [selectedFile, setSelectedFile] = useState(null);
  const [removeExistingFile, setRemoveExistingFile] = useState(false);
  const [saving, setSaving] = useState(false);

  const [detailCert, setDetailCert] = useState(null);
  const [previewFile, setPreviewFile] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(null);

  const loadCertifications = useCallback(async () => {
    try {
      setLoading(true);
      const res = await api.getCertifications();
      setCerts(res.data || []);
      setError('');
    } catch (err) {
      setError(err.message || 'Failed to load certifications.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadCertifications();
  }, [loadCertifications]);

  const openModal = (cert = null) => {
    setEditing(cert);
    setForm(
      cert
        ? {
            name: cert.name || '',
            issuingOrganization: cert.issuingOrganization || '',
            issueDate: cert.issueDate || '',
            expirationDate: cert.expirationDate || '',
            credentialId: cert.credentialId || '',
            verificationUrl: cert.verificationUrl || '',
            description: cert.description || '',
            relatedSkills: (cert.relatedSkills || []).join(', '),
          }
        : EMPTY_FORM
    );
    setSelectedFile(null);
    setRemoveExistingFile(false);
    setModalOpen(true);
    setError('');
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const validExt = /\.(pdf|png|jpe?g|webp)$/i.test(file.name);
    if (!validExt && file.type !== 'application/pdf' && !file.type.startsWith('image/')) {
      setError('Invalid file type. Only PDF, PNG, JPG, JPEG, or WebP files are allowed.');
      return;
    }
    if (file.size > MAX_FILE_SIZE) {
      setError('Certificate file must be 15 MB or smaller.');
      return;
    }
    setError('');
    setSelectedFile(file);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.issuingOrganization.trim() || !form.issueDate) {
      setError('Certification name, issuing organization, and issue date are required.');
      return;
    }
    setSaving(true);
    setError('');
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => fd.append(k, v));
      if (removeExistingFile) fd.append('removeFile', 'true');
      if (selectedFile) fd.append('certificateFile', selectedFile);

      if (editing) {
        await api.updateCertification(editing._id, fd);
      } else {
        await api.createCertification(fd);
      }
      setModalOpen(false);
      await loadCertifications();
    } catch (err) {
      setError(err.message || 'Failed to save certification.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!confirmDelete) return;
    try {
      await api.deleteCertification(confirmDelete._id);
      setConfirmDelete(null);
      if (detailCert?._id === confirmDelete._id) setDetailCert(null);
      await loadCertifications();
    } catch (err) {
      setError(err.message || 'Failed to delete certification.');
    }
  };

  const getDownloadUrl = (file) => {
    const base = resolveApiUrl(file.url);
    if (base.startsWith('blob:') || base.startsWith('data:')) return base;
    return `${base}${base.includes('?') ? '&' : '?'}download=1&name=${encodeURIComponent(
      file.originalName || file.filename || 'certificate'
    )}`;
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-pink-600 dark:text-pink-400 mb-1">
            <Award className="w-4 h-4" />
            <span>Credentials &amp; Certificates</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            Certifications
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
            Store your verified course certificates, credential IDs, verification links, and PDF or
            image uploads.
          </p>
        </div>

        <button
          type="button"
          onClick={() => openModal(null)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-pink-500 to-rose-600 text-white text-xs font-bold shadow-lg shadow-pink-500/20 hover:brightness-110 cursor-pointer self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Add Certification</span>
        </button>
      </div>

      {error && (
        <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-600 dark:text-rose-300 text-xs font-medium">
          {error}
        </div>
      )}

      {/* Empty State or Certification Cards */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {[1, 2, 3].map((n) => (
            <div key={n} className="h-60 rounded-2xl glass-card animate-pulse" />
          ))}
        </div>
      ) : certs.length === 0 ? (
        <div className="rounded-3xl border-2 border-dashed border-slate-300 dark:border-slate-700 p-10 text-center space-y-4">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-pink-500/10 text-pink-500 flex items-center justify-center">
            <Award className="w-7 h-7" />
          </div>
          <div className="max-w-md mx-auto space-y-1.5">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              No certifications added yet
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              Add your real earned certificates as you complete courses, workshops, and cloud or
              data science credentials.
            </p>
          </div>
          <button
            type="button"
            onClick={() => openModal(null)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-pink-500 to-rose-600 text-white text-xs font-bold shadow cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add Your First Certification</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {certs.map((cert) => {
            const file = cert.certificateFile;
            const isImage =
              file &&
              (file.mimetype?.startsWith('image/') ||
                /\.(png|jpe?g|webp)$/i.test(file.originalName || file.filename || ''));

            return (
              <div
                key={cert._id}
                className="rounded-2xl glass-card glass-card-hover overflow-hidden flex flex-col justify-between"
              >
                <div>
                  {/* Certificate Thumbnail / Banner */}
                  {file ? (
                    <div
                      onClick={() => setPreviewFile(file)}
                      className="h-40 w-full bg-slate-100 dark:bg-slate-900 flex items-center justify-center overflow-hidden cursor-pointer relative group"
                    >
                      {isImage ? (
                        <img
                          src={resolveApiUrl(file.url)}
                          alt={cert.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      ) : (
                        <div className="flex flex-col items-center gap-2 text-pink-500">
                          <FileText className="w-10 h-10" />
                          <span className="text-xs font-bold text-slate-700 dark:text-slate-200 px-4 truncate max-w-full">
                            {file.originalName || 'PDF Certificate'}
                          </span>
                          <span className="text-[11px] text-cyan-600 dark:text-cyan-400">
                            Click to preview PDF
                          </span>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="h-24 w-full bg-gradient-to-r from-pink-500/10 via-rose-500/10 to-purple-500/10 flex items-center justify-between px-5">
                      <span className="text-xs font-bold text-pink-600 dark:text-pink-400">
                        {cert.issuingOrganization}
                      </span>
                      <Award className="w-6 h-6 text-pink-500/70" />
                    </div>
                  )}

                  <div className="p-5 space-y-2.5">
                    <h3 className="text-base font-bold text-slate-900 dark:text-white line-clamp-2">
                      {cert.name}
                    </h3>
                    <p className="text-xs font-semibold text-pink-600 dark:text-pink-400">
                      {cert.issuingOrganization}
                    </p>
                    <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>Issued: {cert.issueDate}</span>
                    </div>

                    {cert.relatedSkills?.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {cert.relatedSkills.slice(0, 4).map((s) => (
                          <span
                            key={s}
                            className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-[10px] font-semibold text-slate-700 dark:text-slate-300"
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                <div className="px-5 py-3.5 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    {file ? (
                      <button
                        type="button"
                        onClick={() => setPreviewFile(file)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-pink-500/15 text-pink-700 dark:text-pink-300 text-xs font-semibold cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>View Certificate</span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setDetailCert(cert)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 text-xs font-semibold cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>Details</span>
                      </button>
                    )}

                    {cert.verificationUrl && (
                      <a
                        href={cert.verificationUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="Verify Credential"
                        className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-emerald-600 dark:text-emerald-400"
                      >
                        <ShieldCheck className="w-3.5 h-3.5" />
                      </a>
                    )}
                    {file && (
                      <a
                        href={getDownloadUrl(file)}
                        download={file.originalName || file.filename}
                        title="Download Certificate"
                        className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                      >
                        <Download className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => setDetailCert(cert)}
                      className="p-1.5 rounded-lg text-slate-500 hover:text-cyan-500 cursor-pointer"
                      title="View full details"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => openModal(cert)}
                      className="p-1.5 rounded-lg text-slate-500 hover:text-cyan-500 cursor-pointer"
                      title="Edit certification"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmDelete(cert)}
                      className="p-1.5 rounded-lg text-slate-500 hover:text-rose-500 cursor-pointer"
                      title="Delete certification"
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
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm animate-fadeIn">
          <div className="w-full max-w-2xl max-h-[90vh] rounded-3xl bg-white dark:bg-[#0b1329] border border-slate-200 dark:border-slate-700 shadow-2xl flex flex-col overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                {editing ? 'Edit Certification' : 'Add Certification'}
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-1.5 rounded-xl text-slate-400 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="p-5 space-y-4 overflow-y-auto">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
                    Certification Name *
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
                    Issuing Organization *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.issuingOrganization}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, issuingOrganization: e.target.value }))
                    }
                    className="w-full rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
                    Issue Date *
                  </label>
                  <input
                    type="date"
                    required
                    value={form.issueDate}
                    onChange={(e) => setForm((p) => ({ ...p, issueDate: e.target.value }))}
                    className="w-full rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
                    Expiration Date (Optional)
                  </label>
                  <input
                    type="date"
                    value={form.expirationDate}
                    onChange={(e) => setForm((p) => ({ ...p, expirationDate: e.target.value }))}
                    className="w-full rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
                    Credential ID (Optional)
                  </label>
                  <input
                    type="text"
                    value={form.credentialId}
                    onChange={(e) => setForm((p) => ({ ...p, credentialId: e.target.value }))}
                    className="w-full rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
                    Credential Verification URL
                  </label>
                  <input
                    type="url"
                    placeholder="https://..."
                    value={form.verificationUrl}
                    onChange={(e) => setForm((p) => ({ ...p, verificationUrl: e.target.value }))}
                    className="w-full rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs text-slate-900 dark:text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
                  Related Skills (comma-separated)
                </label>
                <input
                  type="text"
                  placeholder="Python, Machine Learning, AWS"
                  value={form.relatedSkills}
                  onChange={(e) => setForm((p) => ({ ...p, relatedSkills: e.target.value }))}
                  className="w-full rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
                  Short Description
                </label>
                <textarea
                  rows={2}
                  value={form.description}
                  onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
                  className="w-full rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs text-slate-900 dark:text-white"
                />
              </div>

              {editing?.certificateFile && !removeExistingFile && !selectedFile && (
                <div className="flex items-center justify-between p-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs">
                  <span className="truncate font-medium">
                    Current file: {editing.certificateFile.originalName}
                  </span>
                  <button
                    type="button"
                    onClick={() => setRemoveExistingFile(true)}
                    className="text-rose-500 font-semibold cursor-pointer"
                  >
                    Remove
                  </button>
                </div>
              )}

              <label className="flex flex-col items-center justify-center p-4 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 hover:border-pink-500 cursor-pointer text-center">
                <Upload className="w-5 h-5 text-pink-500 mb-1" />
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                  Upload Certificate PDF or Image
                </span>
                <span className="text-[11px] text-slate-400">
                  {selectedFile
                    ? selectedFile.name
                    : 'Accepted: PDF, PNG, JPG, JPEG, WebP (Max 15 MB)'}
                </span>
                <input
                  type="file"
                  accept=".pdf,image/png,image/jpeg,image/webp"
                  onChange={handleFileChange}
                  className="hidden"
                />
              </label>

              <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-200 dark:bg-slate-800 text-xs font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-5 py-2 rounded-xl bg-gradient-to-r from-pink-500 to-rose-600 text-white text-xs font-bold cursor-pointer"
                >
                  {saving ? 'Saving...' : 'Save Certification'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Detail Modal */}
      {detailCert && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm animate-fadeIn">
          <div className="w-full max-w-xl rounded-3xl bg-white dark:bg-[#0b1329] border border-slate-200 dark:border-slate-700 shadow-2xl p-6 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  {detailCert.name}
                </h3>
                <p className="text-xs font-semibold text-pink-600 dark:text-pink-400">
                  {detailCert.issuingOrganization}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setDetailCert(null)}
                className="p-1 text-slate-400 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/60">
                <div className="text-slate-400 uppercase font-bold text-[10px]">Issue Date</div>
                <div className="font-semibold text-slate-900 dark:text-white mt-0.5">
                  {detailCert.issueDate}
                </div>
              </div>
              {detailCert.expirationDate && (
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/60">
                  <div className="text-slate-400 uppercase font-bold text-[10px]">
                    Expiration Date
                  </div>
                  <div className="font-semibold text-slate-900 dark:text-white mt-0.5">
                    {detailCert.expirationDate}
                  </div>
                </div>
              )}
              {detailCert.credentialId && (
                <div className="col-span-2 p-3 rounded-xl bg-slate-50 dark:bg-slate-900/60">
                  <div className="text-slate-400 uppercase font-bold text-[10px]">Credential ID</div>
                  <div className="font-mono font-semibold text-slate-900 dark:text-white mt-0.5">
                    {detailCert.credentialId}
                  </div>
                </div>
              )}
            </div>

            {detailCert.description && (
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {detailCert.description}
              </p>
            )}

            <div className="flex flex-wrap gap-2 pt-2">
              {detailCert.verificationUrl && (
                <a
                  href={detailCert.verificationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold"
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>Verify Credential</span>
                </a>
              )}
              {detailCert.certificateFile && (
                <>
                  <button
                    type="button"
                    onClick={() => setPreviewFile(detailCert.certificateFile)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-pink-600 text-white text-xs font-bold cursor-pointer"
                  >
                    <Eye className="w-4 h-4" />
                    <span>Preview Certificate</span>
                  </button>
                  <a
                    href={getDownloadUrl(detailCert.certificateFile)}
                    download={detailCert.certificateFile.originalName}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs font-bold"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download</span>
                  </a>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      <FilePreviewModal file={previewFile} onClose={() => setPreviewFile(null)} />
      <ConfirmModal
        isOpen={Boolean(confirmDelete)}
        title="Delete Certification"
        message={`Delete "${confirmDelete?.name}" and its uploaded file permanently?`}
        confirmLabel="Delete"
        onConfirm={handleDelete}
        onCancel={() => setConfirmDelete(null)}
      />
    </div>
  );
}
