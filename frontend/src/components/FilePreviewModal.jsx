import React from 'react';
import { Download, ExternalLink, FileText, X } from 'lucide-react';
import { resolveApiUrl } from '../services/api';

export default function FilePreviewModal({ file, onClose }) {
  if (!file) return null;

  const url = resolveApiUrl(file.url);
  const downloadUrl =
    url.startsWith('blob:') || url.startsWith('data:')
      ? url
      : `${url}${url.includes('?') ? '&' : '?'}download=1&name=${encodeURIComponent(
          file.originalName || file.filename || 'file'
        )}`;
  const isImage =
    file.mimetype?.startsWith('image/') ||
    /\.(png|jpe?g|webp|gif)$/i.test(file.originalName || file.filename || '');
  const isPdf =
    file.mimetype === 'application/pdf' ||
    /\.pdf$/i.test(file.originalName || file.filename || '');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fadeIn">
      <div className="w-full max-w-4xl h-[85vh] rounded-3xl bg-white dark:bg-[#0b1329] border border-slate-200 dark:border-slate-700 shadow-2xl flex flex-col overflow-hidden">
        <div className="px-5 py-3.5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <FileText className="w-5 h-5 text-cyan-500 shrink-0" />
            <span className="text-sm font-bold text-slate-900 dark:text-white truncate">
              {file.originalName || file.filename}
            </span>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <a
              href={downloadUrl}
              download={file.originalName || file.filename}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 text-xs font-semibold hover:bg-cyan-500/25"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download</span>
            </a>
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-semibold"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Open Tab</span>
            </a>
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-xl text-slate-400 hover:text-slate-800 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="flex-1 bg-slate-100 dark:bg-slate-950 overflow-auto flex items-center justify-center p-4">
          {isImage ? (
            <img
              src={url}
              alt={file.originalName || 'Preview'}
              className="max-w-full max-h-full object-contain rounded-xl shadow-lg"
            />
          ) : isPdf ? (
            <iframe
              src={url}
              title={file.originalName || 'PDF Preview'}
              className="w-full h-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white"
            />
          ) : (
            <div className="text-center space-y-3 max-w-md">
              <FileText className="w-14 h-14 mx-auto text-slate-400" />
              <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                Inline preview is available for PDFs and images.
              </p>
              <a
                href={downloadUrl}
                download={file.originalName || file.filename}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-cyan-500 text-slate-950 text-xs font-bold"
              >
                <Download className="w-4 h-4" />
                <span>Download File</span>
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
