'use client';

import { useState } from 'react';
import {
  createServiceAction,
  updateServiceAction,
  deleteServiceAction,
} from '@/lib/actions';
import { Plus, Trash2, Edit3 } from 'lucide-react';

type ServiceRecord = {
  id: string;
  title: string;
  shortDescription: string;
  clientGets: string[];
  tools: string[];
  icon: string;
  sortOrder: number;
  visible: boolean;
};

export function ServicesManager({ initialServices }: { initialServices: ServiceRecord[] }) {
  const [services, setServices] = useState(initialServices);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [shortDescription, setShortDescription] = useState('');
  const [clientGetsText, setClientGetsText] = useState('');
  const [toolsText, setToolsText] = useState('');
  const [icon, setIcon] = useState('globe');
  const [sortOrder, setSortOrder] = useState(0);
  const [visible, setVisible] = useState(true);
  const [feedback, setFeedback] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  const openNew = () => {
    setEditingId('NEW');
    setTitle('');
    setShortDescription('');
    setClientGetsText('');
    setToolsText('');
    setIcon('globe');
    setSortOrder(services.length + 1);
    setVisible(true);
    setFeedback(null);
  };

  const openEdit = (s: ServiceRecord) => {
    setEditingId(s.id);
    setTitle(s.title);
    setShortDescription(s.shortDescription);
    setClientGetsText(s.clientGets.join('\n'));
    setToolsText(s.tools.join(', '));
    setIcon(s.icon);
    setSortOrder(s.sortOrder);
    setVisible(s.visible);
    setFeedback(null);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      title,
      shortDescription,
      clientGets: clientGetsText
        .split('\n')
        .map((l) => l.trim())
        .filter(Boolean),
      tools: toolsText
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
      icon,
      sortOrder: Number(sortOrder) || 0,
      visible,
    };

    const res =
      editingId === 'NEW'
        ? await createServiceAction(payload)
        : await updateServiceAction(editingId!, payload);

    if (!res.ok) {
      setFeedback({ type: 'err', text: res.error });
      return;
    }

    setFeedback({ type: 'ok', text: 'Service saved.' });
    setEditingId(null);
    window.location.reload();
  };

  const handleDelete = async (s: ServiceRecord) => {
    if (!window.confirm(`Delete service "${s.title}"?`)) return;
    const res = await deleteServiceAction(s.id);
    if (res.ok) {
      setServices((prev) => prev.filter((item) => item.id !== s.id));
    } else {
      setFeedback({ type: 'err', text: res.error });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-bold">Services</h2>
          <p className="text-sm text-slate-400">
            Manage the services shown on your public portfolio.
          </p>
        </div>
        <button onClick={openNew} className="btn btn-primary text-xs">
          <Plus className="w-4 h-4" />
          <span>New Service</span>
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
          className="rounded-2xl border border-slate-800 bg-[#0e1538] p-6 space-y-4"
        >
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-mono text-slate-400 mb-1">Title *</label>
              <input
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full rounded-xl bg-[#0a0f28] border border-slate-800 px-3 py-2 text-sm text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-mono text-slate-400 mb-1">Icon</label>
              <select
                value={icon}
                onChange={(e) => setIcon(e.target.value)}
                className="w-full rounded-xl bg-[#0a0f28] border border-slate-800 px-3 py-2 text-sm text-white"
              >
                <option value="globe">Web / Globe</option>
                <option value="smartphone">Mobile / Smartphone</option>
                <option value="server">Backend / Server</option>
                <option value="layers">Layers</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-mono text-slate-400 mb-1">
              Short Description *
            </label>
            <textarea
              required
              rows={2}
              value={shortDescription}
              onChange={(e) => setShortDescription(e.target.value)}
              className="w-full rounded-xl bg-[#0a0f28] border border-slate-800 px-3 py-2 text-sm text-white"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-mono text-slate-400 mb-1">
                What Client Gets (one per line) *
              </label>
              <textarea
                required
                rows={4}
                value={clientGetsText}
                onChange={(e) => setClientGetsText(e.target.value)}
                className="w-full rounded-xl bg-[#0a0f28] border border-slate-800 px-3 py-2 text-sm text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-mono text-slate-400 mb-1">
                Tools (comma separated)
              </label>
              <input
                value={toolsText}
                onChange={(e) => setToolsText(e.target.value)}
                className="w-full rounded-xl bg-[#0a0f28] border border-slate-800 px-3 py-2 text-sm text-white"
              />
              <div className="flex items-center gap-4 mt-4">
                <div>
                  <label className="block text-xs font-mono text-slate-400 mb-1">Order</label>
                  <input
                    type="number"
                    value={sortOrder}
                    onChange={(e) => setSortOrder(Number(e.target.value))}
                    className="w-20 rounded-lg bg-[#0a0f28] border border-slate-800 px-2 py-1 text-sm text-white"
                  />
                </div>
                <label className="flex items-center gap-2 text-sm text-slate-300 mt-4">
                  <input
                    type="checkbox"
                    checked={visible}
                    onChange={(e) => setVisible(e.target.checked)}
                  />
                  <span>Visible</span>
                </label>
              </div>
            </div>
          </div>

          <div className="flex gap-3">
            <button type="submit" className="btn btn-primary text-xs">
              Save Service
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

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {services.map((s) => (
          <div
            key={s.id}
            className="rounded-2xl border border-slate-800 bg-[#0e1538] p-5 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-semibold text-white">{s.title}</h3>
                <span
                  className={`text-[10px] font-mono px-2 py-0.5 rounded ${
                    s.visible
                      ? 'bg-emerald-500/20 text-emerald-300'
                      : 'bg-slate-800 text-slate-400'
                  }`}
                >
                  {s.visible ? 'Visible' : 'Hidden'}
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-2">{s.shortDescription}</p>
            </div>

            <div className="flex items-center justify-end gap-2 mt-4 pt-3 border-t border-slate-800">
              <button
                onClick={() => openEdit(s)}
                className="p-2 rounded-lg border border-slate-800 hover:bg-white/5 text-cyan-400"
              >
                <Edit3 className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => handleDelete(s)}
                className="p-2 rounded-lg border border-slate-800 hover:bg-red-500/10 text-red-400"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
