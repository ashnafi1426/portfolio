'use client';

import { useState } from 'react';
import {
  createProjectAction,
  updateProjectAction,
  deleteProjectAction,
  moveProjectOrderAction,
} from '@/lib/actions';
import { Plus, Search, ArrowUp, ArrowDown, Trash2, Edit3, Eye, Upload } from 'lucide-react';

export type ProjectRecord = {
  id: string;
  title: string;
  slug: string;
  subtitle: string | null;
  type: 'WEB' | 'MOBILE';
  category: string;
  statusLabel: string;
  summary: string;
  problem: string;
  myRole: string;
  solution: string;
  features: unknown;
  techStack: string[];
  coverImage: string;
  screenshots: Array<{ id: string; url: string; altText: string; caption: string | null }>;
  result: string;
  demoUrl: string | null;
  sourceUrl: string | null;
  featured: boolean;
  published: boolean;
  sortOrder: number;
};

type FormState = {
  title: string;
  slug: string;
  subtitle: string;
  type: 'WEB' | 'MOBILE';
  category: string;
  statusLabel: string;
  summary: string;
  problem: string;
  myRole: string;
  solution: string;
  featuresText: string;
  techStackText: string;
  coverImage: string;
  screenshotsText: string;
  result: string;
  demoUrl: string;
  sourceUrl: string;
  featured: boolean;
  published: boolean;
  sortOrder: number;
};

const EMPTY_FORM: FormState = {
  title: '',
  slug: '',
  subtitle: '',
  type: 'WEB',
  category: 'Fullstack Â· SaaS',
  statusLabel: 'Live Application',
  summary: '',
  problem: '',
  myRole: 'Lead Full-Stack Engineer',
  solution: '',
  featuresText: '',
  techStackText: '',
  coverImage: '/images/executive-hotel.png',
  screenshotsText: '',
  result: '',
  demoUrl: '',
  sourceUrl: '',
  featured: false,
  published: false,
  sortOrder: 0,
};

function toSlug(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function ProjectsManager({
  initialProjects,
  openNewOnMount = false,
}: {
  initialProjects: ProjectRecord[];
  openNewOnMount?: boolean;
}) {
  const [projects, setProjects] = useState(initialProjects);
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState<'ALL' | 'WEB' | 'MOBILE'>('ALL');
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'PUBLISHED' | 'DRAFT'>('ALL');
  const [editingId, setEditingId] = useState<string | null>(openNewOnMount ? 'NEW' : null);
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [uploadingCover, setUploadingCover] = useState(false);
  const [uploadingShot, setUploadingShot] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  const uploadImageFromDevice = async (
    file: File,
    target: 'cover' | 'screenshot'
  ) => {
    if (target === 'cover') setUploadingCover(true);
    else setUploadingShot(true);
    setFeedback(null);

    try {
      const fd = new FormData();
      fd.append('file', file);
      fd.append('altText', form.title ? `${form.title} image` : file.name);
      const res = await fetch('/api/media', { method: 'POST', body: fd });
      const data = await res.json();
      if (!res.ok) {
        setFeedback({ type: 'err', text: data.error || 'Image upload failed.' });
        return;
      }
      if (target === 'cover') {
        setForm((prev) => ({ ...prev, coverImage: data.item.url }));
      } else {
        setForm((prev) => ({
          ...prev,
          screenshotsText: prev.screenshotsText.trim()
            ? `${prev.screenshotsText.trim()}\n${data.item.url}`
            : data.item.url,
        }));
      }
      setFeedback({ type: 'ok', text: 'Image uploaded from device.' });
    } catch {
      setFeedback({ type: 'err', text: 'Image upload failed.' });
    } finally {
      if (target === 'cover') setUploadingCover(false);
      else setUploadingShot(false);
    }
  };

  const filtered = projects.filter((p) => {
    const matchesSearch =
      !search.trim() ||
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.slug.toLowerCase().includes(search.toLowerCase());
    const matchesType = typeFilter === 'ALL' || p.type === typeFilter;
    const matchesStatus =
      statusFilter === 'ALL' ||
      (statusFilter === 'PUBLISHED' ? p.published : !p.published);
    return matchesSearch && matchesType && matchesStatus;
  });

  const openEdit = (p: ProjectRecord) => {
    const featuresArr = Array.isArray(p.features)
      ? (p.features as Array<{ title?: string; description?: string }>)
      : [];
    setForm({
      title: p.title,
      slug: p.slug,
      subtitle: p.subtitle || '',
      type: p.type,
      category: p.category,
      statusLabel: p.statusLabel,
      summary: p.summary,
      problem: p.problem,
      myRole: p.myRole,
      solution: p.solution,
      featuresText: featuresArr.map((f) => `${f.title || ''} | ${f.description || ''}`).join('\n'),
      techStackText: p.techStack.join(', '),
      coverImage: p.coverImage,
      screenshotsText: p.screenshots.map((s) => s.url).join('\n'),
      result: p.result,
      demoUrl: p.demoUrl || '',
      sourceUrl: p.sourceUrl || '',
      featured: p.featured,
      published: p.published,
      sortOrder: p.sortOrder,
    });
    setEditingId(p.id);
    setFeedback(null);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setFeedback(null);

    const payload = {
      title: form.title,
      slug: form.slug,
      subtitle: form.subtitle,
      type: form.type,
      category: form.category,
      statusLabel: form.statusLabel,
      summary: form.summary,
      problem: form.problem,
      myRole: form.myRole,
      solution: form.solution,
      features: form.featuresText
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean)
        .map((line) => {
          const [t, ...rest] = line.split('|');
          return { title: t.trim(), description: rest.join('|').trim() || t.trim() };
        }),
      techStack: form.techStackText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      coverImage: form.coverImage,
      screenshots: form.screenshotsText
        .split('\n')
        .map((u) => u.trim())
        .filter(Boolean)
        .map((url) => ({ url, altText: `${form.title} screenshot` })),
      result: form.result,
      demoUrl: form.demoUrl,
      sourceUrl: form.sourceUrl,
      featured: form.featured,
      published: form.published,
      sortOrder: Number(form.sortOrder) || 0,
    };

    const res =
      editingId === 'NEW'
        ? await createProjectAction(payload)
        : await updateProjectAction(editingId!, payload);

    setSaving(false);
    if (!res.ok) {
      setFeedback({ type: 'err', text: res.error });
      return;
    }

    setFeedback({ type: 'ok', text: 'Project saved successfully.' });
    setEditingId(null);
    window.location.reload();
  };

  const handleDelete = async (p: ProjectRecord) => {
    if (!window.confirm(`Delete "${p.title}"? This cannot be undone.`)) return;
    const res = await deleteProjectAction(p.id);
    if (res.ok) {
      setProjects((prev) => prev.filter((item) => item.id !== p.id));
    } else {
      setFeedback({ type: 'err', text: res.error });
    }
  };

  const handleReorder = async (id: string, dir: 'up' | 'down') => {
    const res = await moveProjectOrderAction(id, dir);
    if (res.ok) window.location.reload();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-bold">Projects</h2>
          <p className="text-sm text-zinc-400">
            Create, edit, preview, reorder, and publish portfolio projects.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={async () => {
              const res = await fetch('/api/admin/seed', { method: 'POST' });
              if (res.ok) {
                window.location.reload();
              } else {
                setFeedback({ type: 'err', text: 'Failed to sync Kera Spare Tracker.' });
              }
            }}
            className="btn btn-ghost text-xs"
          >
            Sync Mobile App
          </button>
          <button
            onClick={() => {
              setForm(EMPTY_FORM);
              setEditingId('NEW');
              setFeedback(null);
            }}
            className="btn btn-primary text-xs"
          >
            <Plus className="w-4 h-4" />
            <span>New Project</span>
          </button>
        </div>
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

      {editingId && (
        <form
          onSubmit={handleSave}
          className="rounded-2xl border border-zinc-800 bg-[#111113] p-6 space-y-4"
        >
          <div className="flex items-center justify-between">
            <h3 className="font-display text-lg font-semibold text-white">
              {editingId === 'NEW' ? 'Create Project' : 'Edit Project'}
            </h3>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setPreviewOpen(!previewOpen)}
                className="btn btn-ghost text-xs py-1.5 px-3"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>{previewOpen ? 'Hide Preview' : 'Preview'}</span>
              </button>
              <button
                type="button"
                onClick={() => setEditingId(null)}
                className="text-xs text-zinc-400 hover:text-white px-2"
              >
                Cancel
              </button>
            </div>
          </div>

          {previewOpen && (
            <div className="rounded-xl border border-emerald-600/30 bg-[#0d0d10] p-4 space-y-2">
              <div className="text-xs font-mono text-emerald-400">
                PREVIEW &middot; {form.type} &middot; {form.published ? 'Published' : 'Draft'}
              </div>
              <div className="text-lg font-bold text-white">{form.title || 'Untitled Project'}</div>
              <div className="text-sm text-zinc-300">{form.summary}</div>
              <div className="text-xs text-emerald-400">{form.result}</div>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-mono text-zinc-400 mb-1">Title *</label>
              <input
                required
                value={form.title}
                onChange={(e) =>
                  setForm({
                    ...form,
                    title: e.target.value,
                    slug: editingId === 'NEW' ? toSlug(e.target.value) : form.slug,
                  })
                }
                className="w-full rounded-xl bg-[#0d0d10] border border-zinc-800 px-3 py-2 text-sm text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-mono text-zinc-400 mb-1">Slug *</label>
              <input
                required
                value={form.slug}
                onChange={(e) => setForm({ ...form, slug: toSlug(e.target.value) })}
                className="w-full rounded-xl bg-[#0d0d10] border border-zinc-800 px-3 py-2 text-sm text-white font-mono"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-mono text-zinc-400 mb-1">Type *</label>
              <select
                value={form.type}
                onChange={(e) => setForm({ ...form, type: e.target.value as 'WEB' | 'MOBILE' })}
                className="w-full rounded-xl bg-[#0d0d10] border border-zinc-800 px-3 py-2 text-sm text-white"
              >
                <option value="WEB">Web</option>
                <option value="MOBILE">Mobile</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-mono text-zinc-400 mb-1">Category *</label>
              <input
                required
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="w-full rounded-xl bg-[#0d0d10] border border-zinc-800 px-3 py-2 text-sm text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-mono text-zinc-400 mb-1">My Role *</label>
              <input
                required
                value={form.myRole}
                onChange={(e) => setForm({ ...form, myRole: e.target.value })}
                className="w-full rounded-xl bg-[#0d0d10] border border-zinc-800 px-3 py-2 text-sm text-white"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-mono text-zinc-400 mb-1">Summary *</label>
            <textarea
              required
              rows={2}
              value={form.summary}
              onChange={(e) => setForm({ ...form, summary: e.target.value })}
              className="w-full rounded-xl bg-[#0d0d10] border border-zinc-800 px-3 py-2 text-sm text-white"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-mono text-zinc-400 mb-1">Problem *</label>
              <textarea
                required
                rows={3}
                value={form.problem}
                onChange={(e) => setForm({ ...form, problem: e.target.value })}
                className="w-full rounded-xl bg-[#0d0d10] border border-zinc-800 px-3 py-2 text-sm text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-mono text-zinc-400 mb-1">Solution *</label>
              <textarea
                required
                rows={3}
                value={form.solution}
                onChange={(e) => setForm({ ...form, solution: e.target.value })}
                className="w-full rounded-xl bg-[#0d0d10] border border-zinc-800 px-3 py-2 text-sm text-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-mono text-zinc-400 mb-1">
                Features (one per line: Title | Description)
              </label>
              <textarea
                rows={3}
                value={form.featuresText}
                onChange={(e) => setForm({ ...form, featuresText: e.target.value })}
                className="w-full rounded-xl bg-[#0d0d10] border border-zinc-800 px-3 py-2 text-sm text-white font-mono"
              />
            </div>
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-xs font-mono text-zinc-400">
                  Screenshots (one URL per line)
                </label>
                <label className="inline-flex items-center gap-1 text-[11px] font-mono text-emerald-400 hover:underline cursor-pointer">
                  <Upload className="w-3 h-3" />
                  <span>{uploadingShot ? 'Uploading...' : 'Upload from device'}</span>
                  <input
                    type="file"
                    accept=".jpg,.jpeg,.png,.webp"
                    className="hidden"
                    disabled={uploadingShot}
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) uploadImageFromDevice(f, 'screenshot');
                      e.target.value = '';
                    }}
                  />
                </label>
              </div>
              <textarea
                rows={3}
                value={form.screenshotsText}
                onChange={(e) => setForm({ ...form, screenshotsText: e.target.value })}
                className="w-full rounded-xl bg-[#0d0d10] border border-zinc-800 px-3 py-2 text-sm text-white font-mono"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-mono text-zinc-400 mb-1">
                Tech Stack (comma separated)
              </label>
              <input
                value={form.techStackText}
                onChange={(e) => setForm({ ...form, techStackText: e.target.value })}
                className="w-full rounded-xl bg-[#0d0d10] border border-zinc-800 px-3 py-2 text-sm text-white"
                placeholder="Next.js, TypeScript, PostgreSQL"
              />
            </div>
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-xs font-mono text-zinc-400">
                  Cover Image URL *
                </label>
                <label className="inline-flex items-center gap-1 text-[11px] font-mono text-emerald-400 hover:underline cursor-pointer">
                  <Upload className="w-3 h-3" />
                  <span>{uploadingCover ? 'Uploading...' : 'Upload from device'}</span>
                  <input
                    type="file"
                    accept=".jpg,.jpeg,.png,.webp"
                    className="hidden"
                    disabled={uploadingCover}
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) uploadImageFromDevice(f, 'cover');
                      e.target.value = '';
                    }}
                  />
                </label>
              </div>
              <input
                required
                value={form.coverImage}
                onChange={(e) => setForm({ ...form, coverImage: e.target.value })}
                className="w-full rounded-xl bg-[#0d0d10] border border-zinc-800 px-3 py-2 text-sm text-white font-mono"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-mono text-zinc-400 mb-1">Result / Outcome *</label>
              <input
                required
                value={form.result}
                onChange={(e) => setForm({ ...form, result: e.target.value })}
                className="w-full rounded-xl bg-[#0d0d10] border border-zinc-800 px-3 py-2 text-sm text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-mono text-zinc-400 mb-1">Demo Link</label>
              <input
                value={form.demoUrl}
                onChange={(e) => setForm({ ...form, demoUrl: e.target.value })}
                className="w-full rounded-xl bg-[#0d0d10] border border-zinc-800 px-3 py-2 text-sm text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-mono text-zinc-400 mb-1">Source Link</label>
              <input
                value={form.sourceUrl}
                onChange={(e) => setForm({ ...form, sourceUrl: e.target.value })}
                className="w-full rounded-xl bg-[#0d0d10] border border-zinc-800 px-3 py-2 text-sm text-white"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 pt-2">
            <label className="flex items-center gap-2 text-sm text-zinc-300">
              <input
                type="checkbox"
                checked={form.featured}
                onChange={(e) => setForm({ ...form, featured: e.target.checked })}
              />
              <span>Featured</span>
            </label>
            <label className="flex items-center gap-2 text-sm text-zinc-300">
              <input
                type="checkbox"
                checked={form.published}
                onChange={(e) => setForm({ ...form, published: e.target.checked })}
              />
              <span>Published</span>
            </label>
            <div className="flex items-center gap-2">
              <label className="text-xs font-mono text-zinc-400">Order</label>
              <input
                type="number"
                value={form.sortOrder}
                onChange={(e) => setForm({ ...form, sortOrder: Number(e.target.value) })}
                className="w-20 rounded-lg bg-[#0d0d10] border border-zinc-800 px-2 py-1 text-sm text-white"
              />
            </div>
          </div>

          <div className="pt-2">
            <button type="submit" disabled={saving} className="btn btn-primary text-xs">
              {saving ? 'Saving...' : 'Save Project'}
            </button>
          </div>
        </form>
      )}

      {/* Search & Filters */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search projects..."
            className="w-full rounded-xl bg-[#111113] border border-zinc-800 pl-9 pr-3 py-2 text-sm text-white"
          />
        </div>
        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value as 'ALL' | 'WEB' | 'MOBILE')}
          className="rounded-xl bg-[#111113] border border-zinc-800 px-3 py-2 text-sm text-white"
        >
          <option value="ALL">All Types</option>
          <option value="WEB">Web</option>
          <option value="MOBILE">Mobile</option>
        </select>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as 'ALL' | 'PUBLISHED' | 'DRAFT')}
          className="rounded-xl bg-[#111113] border border-zinc-800 px-3 py-2 text-sm text-white"
        >
          <option value="ALL">All Status</option>
          <option value="PUBLISHED">Published</option>
          <option value="DRAFT">Draft</option>
        </select>
      </div>

      {/* List */}
      <div className="rounded-2xl border border-zinc-800 bg-[#111113] divide-y divide-zinc-800/80">
        {filtered.length === 0 ? (
          <div className="p-8 text-center text-sm text-zinc-400">No projects match your filter.</div>
        ) : (
          filtered.map((p) => (
            <div key={p.id} className="p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-white">{p.title}</span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-800 text-zinc-300">
                    {p.type}
                  </span>
                  <span
                    className={`text-[10px] font-mono px-2 py-0.5 rounded ${
                      p.published
                        ? 'bg-emerald-500/20 text-emerald-300'
                        : 'bg-amber-500/20 text-amber-300'
                    }`}
                  >
                    {p.published ? 'Published' : 'Draft'}
                  </span>
                </div>
                <div className="text-xs font-mono text-zinc-500 mt-1">/{p.slug}</div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleReorder(p.id, 'up')}
                  className="p-2 rounded-lg border border-zinc-800 hover:bg-white/5 text-zinc-300"
                  title="Move up"
                >
                  <ArrowUp className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => handleReorder(p.id, 'down')}
                  className="p-2 rounded-lg border border-zinc-800 hover:bg-white/5 text-zinc-300"
                  title="Move down"
                >
                  <ArrowDown className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => openEdit(p)}
                  className="p-2 rounded-lg border border-zinc-800 hover:bg-white/5 text-emerald-400"
                  title="Edit"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => handleDelete(p)}
                  className="p-2 rounded-lg border border-zinc-800 hover:bg-red-500/10 text-red-400"
                  title="Delete"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
