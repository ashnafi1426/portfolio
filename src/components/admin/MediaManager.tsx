'use client';

import { useState } from 'react';
import { Upload, Copy, Trash2, Search, AlertTriangle } from 'lucide-react';

type MediaItem = {
  id: string;
  filename: string;
  url: string;
  mimeType: string;
  sizeBytes: number;
  altText: string;
  inUse: boolean;
};

export function MediaManager({ initialItems }: { initialItems: MediaItem[] }) {
  const [items, setItems] = useState(initialItems);
  const [search, setSearch] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [altText, setAltText] = useState('');
  const [uploading, setUploading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  const filtered = items.filter(
    (m) =>
      !search.trim() ||
      m.filename.toLowerCase().includes(search.toLowerCase()) ||
      m.altText.toLowerCase().includes(search.toLowerCase())
  );

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) return;
    setUploading(true);
    setFeedback(null);

    const fd = new FormData();
    fd.append('file', file);
    fd.append('altText', altText);

    const res = await fetch('/api/media', { method: 'POST', body: fd });
    const data = await res.json();
    setUploading(false);

    if (!res.ok) {
      setFeedback({ type: 'err', text: data.error || 'Upload failed.' });
      return;
    }

    setItems((prev) => [{ ...data.item, inUse: false }, ...prev]);
    setFile(null);
    setAltText('');
    setFeedback({ type: 'ok', text: 'File uploaded.' });
  };

  const handleDelete = async (m: MediaItem) => {
    const msg = m.inUse
      ? `WARNING: "${m.filename}" is currently used on your site. Delete anyway?`
      : `Delete "${m.filename}"?`;
    if (!window.confirm(msg)) return;

    const res = await fetch('/api/media', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: m.id }),
    });
    if (res.ok) {
      setItems((prev) => prev.filter((item) => item.id !== m.id));
    } else {
      setFeedback({ type: 'err', text: 'Failed to delete file.' });
    }
  };

  const copyLink = (m: MediaItem) => {
    navigator.clipboard.writeText(m.url);
    setCopiedId(m.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl font-bold">Media Library</h2>
        <p className="text-sm text-slate-400">
          Upload JPG, PNG, WebP, or PDF files (max 4 MB). Alt text is required for images.
        </p>
      </div>

      {feedback && (
        <div
          className={`rounded-xl p-3 text-xs border ${
            feedback.type === 'ok'
              ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
              : 'bg-red-500/10 border-red-500/30 text-red-300'
          }`}
        >
          {feedback.text}
        </div>
      )}

      <form
        onSubmit={handleUpload}
        className="rounded-2xl border border-slate-800 bg-[#0e1538] p-5 flex flex-wrap items-end gap-4"
      >
        <div className="flex-1 min-w-[200px]">
          <label className="block text-xs font-mono text-slate-400 mb-1">
            File (JPG, PNG, WebP, PDF &le; 4 MB) *
          </label>
          <input
            type="file"
            required
            accept=".jpg,.jpeg,.png,.webp,.pdf"
            onChange={(e) => setFile(e.target.files?.[0] || null)}
            className="w-full text-xs text-slate-300"
          />
        </div>
        <div className="flex-1 min-w-[200px]">
          <label className="block text-xs font-mono text-slate-400 mb-1">
            Alt Text (required for images)
          </label>
          <input
            value={altText}
            onChange={(e) => setAltText(e.target.value)}
            placeholder="Describe the image"
            className="w-full rounded-xl bg-[#0a0f28] border border-slate-800 px-3 py-2 text-sm text-white"
          />
        </div>
        <button type="submit" disabled={uploading} className="btn btn-primary text-xs">
          <Upload className="w-4 h-4" />
          <span>{uploading ? 'Uploading...' : 'Upload'}</span>
        </button>
      </form>

      <div className="relative max-w-sm">
        <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search media..."
          className="w-full rounded-xl bg-[#0e1538] border border-slate-800 pl-9 pr-3 py-2 text-sm text-white"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((m) => (
          <div
            key={m.id}
            className="rounded-2xl border border-slate-800 bg-[#0e1538] overflow-hidden flex flex-col justify-between"
          >
            <div className="aspect-video bg-[#0a0f28] flex items-center justify-center overflow-hidden relative">
              {m.mimeType.startsWith('image/') ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={m.url} alt={m.altText} className="w-full h-full object-cover" />
              ) : (
                <span className="font-mono text-xs text-slate-400">PDF Document</span>
              )}
              {m.inUse && (
                <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-300 text-[10px] font-mono flex items-center gap-1">
                  <AlertTriangle className="w-3 h-3" /> In use
                </span>
              )}
            </div>

            <div className="p-4 space-y-2">
              <div className="text-sm font-medium text-white truncate">{m.filename}</div>
              <div className="text-xs text-slate-400 truncate">{m.altText}</div>
              <div className="flex items-center justify-between pt-2 border-t border-slate-800">
                <button
                  onClick={() => copyLink(m)}
                  className="text-xs font-mono text-cyan-400 flex items-center gap-1 hover:underline"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>{copiedId === m.id ? 'Copied!' : 'Copy link'}</span>
                </button>
                <button
                  onClick={() => handleDelete(m)}
                  className="p-1.5 rounded-lg hover:bg-red-500/10 text-red-400"
                  title="Delete"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
