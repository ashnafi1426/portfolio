'use client';

import { useState } from 'react';
import {
  createSkillAction,
  updateSkillAction,
  deleteSkillAction,
} from '@/lib/actions';
import { Plus, Trash2, Edit3, Eye, EyeOff } from 'lucide-react';

type SkillCategory =
  | 'FRONTEND'
  | 'MOBILE'
  | 'BACKEND'
  | 'DATABASE'
  | 'TOOLS'
  | 'SOCIAL_MEDIA'
  | 'CONTENT'
  | 'ADVERTISING';

type SkillRecord = {
  id: string;
  name: string;
  category: SkillCategory;
  badge: string | null;
  sortOrder: number;
  visible: boolean;
};

const CATEGORIES: Array<{ key: SkillCategory; label: string }> = [
  { key: 'SOCIAL_MEDIA', label: 'Social Media' },
  { key: 'CONTENT', label: 'Content Creation' },
  { key: 'ADVERTISING', label: 'Paid Advertising' },
  { key: 'FRONTEND', label: 'Frontend' },
  { key: 'MOBILE', label: 'Mobile' },
  { key: 'BACKEND', label: 'Backend' },
  { key: 'DATABASE', label: 'Database' },
  { key: 'TOOLS', label: 'Tools' },
];

export function SkillsManager({ initialSkills }: { initialSkills: SkillRecord[] }) {
  const [skills, setSkills] = useState(initialSkills);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [category, setCategory] = useState<SkillCategory>('FRONTEND');
  const [badge, setBadge] = useState('');
  const [sortOrder, setSortOrder] = useState(0);
  const [visible, setVisible] = useState(true);
  const [feedback, setFeedback] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  const openNew = () => {
    setEditingId('NEW');
    setName('');
    setCategory('FRONTEND');
    setBadge('');
    setSortOrder(0);
    setVisible(true);
    setFeedback(null);
  };

  const openEdit = (s: SkillRecord) => {
    setEditingId(s.id);
    setName(s.name);
    setCategory(s.category);
    setBadge(s.badge || '');
    setSortOrder(s.sortOrder);
    setVisible(s.visible);
    setFeedback(null);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = { name, category, badge, sortOrder: Number(sortOrder) || 0, visible };
    const res =
      editingId === 'NEW'
        ? await createSkillAction(payload)
        : await updateSkillAction(editingId!, payload);

    if (!res.ok) {
      setFeedback({ type: 'err', text: res.error });
      return;
    }

    setFeedback({ type: 'ok', text: 'Skill saved.' });
    setEditingId(null);
    window.location.reload();
  };

  const toggleVisibility = async (s: SkillRecord) => {
    const res = await updateSkillAction(s.id, {
      name: s.name,
      category: s.category,
      badge: s.badge || '',
      sortOrder: s.sortOrder,
      visible: !s.visible,
    });
    if (res.ok) {
      setSkills((prev) =>
        prev.map((item) => (item.id === s.id ? { ...item, visible: !item.visible } : item))
      );
    }
  };

  const handleDelete = async (s: SkillRecord) => {
    if (!window.confirm(`Delete skill "${s.name}"?`)) return;
    const res = await deleteSkillAction(s.id);
    if (res.ok) {
      setSkills((prev) => prev.filter((item) => item.id !== s.id));
    } else {
      setFeedback({ type: 'err', text: res.error });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-bold">Skills</h2>
          <p className="text-sm text-zinc-400">
            Manage skills grouped across Frontend, Mobile, Backend, Database, and Tools.
          </p>
        </div>
        <button onClick={openNew} className="btn btn-primary text-xs">
          <Plus className="w-4 h-4" />
          <span>Add Skill</span>
        </button>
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
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            <div>
              <label className="block text-xs font-mono text-zinc-400 mb-1">Name *</label>
              <input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-xl bg-[#0d0d10] border border-zinc-800 px-3 py-2 text-sm text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-mono text-zinc-400 mb-1">Category *</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as SkillCategory)}
                className="w-full rounded-xl bg-[#0d0d10] border border-zinc-800 px-3 py-2 text-sm text-white"
              >
                {CATEGORIES.map((c) => (
                  <option key={c.key} value={c.key}>
                    {c.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-mono text-zinc-400 mb-1">Badge</label>
              <input
                value={badge}
                onChange={(e) => setBadge(e.target.value)}
                placeholder="Core Stack"
                className="w-full rounded-xl bg-[#0d0d10] border border-zinc-800 px-3 py-2 text-sm text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-mono text-zinc-400 mb-1">Order</label>
              <input
                type="number"
                value={sortOrder}
                onChange={(e) => setSortOrder(Number(e.target.value))}
                className="w-full rounded-xl bg-[#0d0d10] border border-zinc-800 px-3 py-2 text-sm text-white"
              />
            </div>
          </div>

          <label className="flex items-center gap-2 text-sm text-zinc-300">
            <input
              type="checkbox"
              checked={visible}
              onChange={(e) => setVisible(e.target.checked)}
            />
            <span>Visible on public site</span>
          </label>

          <div className="flex gap-3">
            <button type="submit" className="btn btn-primary text-xs">
              Save Skill
            </button>
            <button
              type="button"
              onClick={() => setEditingId(null)}
              className="btn btn-ghost text-xs"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {CATEGORIES.map((cat) => {
          const items = skills.filter((s) => s.category === cat.key);
          return (
            <div key={cat.key} className="rounded-2xl border border-zinc-800 bg-[#111113] p-5">
              <h3 className="font-display text-lg font-semibold text-white mb-3">{cat.label}</h3>
              {items.length === 0 ? (
                <p className="text-xs text-zinc-500">No skills in this group.</p>
              ) : (
                <div className="space-y-2">
                  {items.map((s) => (
                    <div
                      key={s.id}
                      className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-[#0d0d10] border border-zinc-800"
                    >
                      <div className="min-w-0">
                        <span
                          className={`text-sm font-medium ${
                            s.visible ? 'text-white' : 'text-zinc-500 line-through'
                          }`}
                        >
                          {s.name}
                        </span>
                        {s.badge && (
                          <span className="ml-2 text-[10px] font-mono text-zinc-400">
                            {s.badge}
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => toggleVisibility(s)}
                          className="p-1.5 rounded-lg hover:bg-white/5 text-zinc-400"
                          title={s.visible ? 'Hide' : 'Show'}
                        >
                          {s.visible ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                        </button>
                        <button
                          onClick={() => openEdit(s)}
                          className="p-1.5 rounded-lg hover:bg-white/5 text-emerald-400"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleDelete(s)}
                          className="p-1.5 rounded-lg hover:bg-red-500/10 text-red-400"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
