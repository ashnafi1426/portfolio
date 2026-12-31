'use client';

import { useState } from 'react';
import { updateSiteSettingsAction } from '@/lib/actions';

type SettingsData = {
  siteTitle: string;
  metaDescription: string;
  keywords: string;
  shareImage: string;
  footerText: string;
  showHero: boolean;
  showTechStrip: boolean;
  showAbout: boolean;
  showProjects: boolean;
  showSkills: boolean;
  showProcess: boolean;
  showResume: boolean;
  showServices: boolean;
  showContact: boolean;
};

export function SettingsManager({ initialSettings }: { initialSettings: SettingsData }) {
  const [form, setForm] = useState(initialSettings);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setFeedback(null);
    const res = await updateSiteSettingsAction(form);
    setSaving(false);
    setFeedback(
      res.ok
        ? { type: 'ok', text: 'Site settings saved and applied to public metadata.' }
        : { type: 'err', text: res.error }
    );
  };

  const toggles: Array<{ key: keyof SettingsData; label: string }> = [
    { key: 'showHero', label: 'Hero Section' },
    { key: 'showTechStrip', label: 'Technologies Strip' },
    { key: 'showAbout', label: 'About Section' },
    { key: 'showProjects', label: 'Projects Showcase' },
    { key: 'showSkills', label: 'Skills Stack' },
    { key: 'showProcess', label: 'Engineering Process' },
    { key: 'showResume', label: 'Journey & Resume' },
    { key: 'showServices', label: 'Services Section' },
    { key: 'showContact', label: 'Contact Section' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl font-bold">Site Settings &amp; SEO</h2>
        <p className="text-sm text-slate-400">
          Control page metadata, share image, footer text, and section visibility.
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
        onSubmit={handleSave}
        className="rounded-2xl border border-slate-800 bg-[#0e1538] p-6 space-y-5"
      >
        <div>
          <label className="block text-xs font-mono text-slate-400 mb-1">Site Title *</label>
          <input
            required
            value={form.siteTitle}
            onChange={(e) => setForm({ ...form, siteTitle: e.target.value })}
            className="w-full rounded-xl bg-[#0a0f28] border border-slate-800 px-3 py-2 text-sm text-white"
          />
        </div>

        <div>
          <label className="block text-xs font-mono text-slate-400 mb-1">Meta Description *</label>
          <textarea
            required
            rows={2}
            value={form.metaDescription}
            onChange={(e) => setForm({ ...form, metaDescription: e.target.value })}
            className="w-full rounded-xl bg-[#0a0f28] border border-slate-800 px-3 py-2 text-sm text-white"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-mono text-slate-400 mb-1">Keywords</label>
            <input
              value={form.keywords}
              onChange={(e) => setForm({ ...form, keywords: e.target.value })}
              className="w-full rounded-xl bg-[#0a0f28] border border-slate-800 px-3 py-2 text-sm text-white"
            />
          </div>
          <div>
            <label className="block text-xs font-mono text-slate-400 mb-1">Share Image URL *</label>
            <input
              required
              value={form.shareImage}
              onChange={(e) => setForm({ ...form, shareImage: e.target.value })}
              className="w-full rounded-xl bg-[#0a0f28] border border-slate-800 px-3 py-2 text-sm text-white font-mono"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-mono text-slate-400 mb-1">Footer Text *</label>
          <input
            required
            value={form.footerText}
            onChange={(e) => setForm({ ...form, footerText: e.target.value })}
            className="w-full rounded-xl bg-[#0a0f28] border border-slate-800 px-3 py-2 text-sm text-white"
          />
        </div>

        <div className="pt-2 border-t border-slate-800">
          <div className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3">
            Section Visibility
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {toggles.map((t) => (
              <label key={t.key} className="flex items-center gap-2 text-sm text-slate-300">
                <input
                  type="checkbox"
                  checked={Boolean(form[t.key])}
                  onChange={(e) => setForm({ ...form, [t.key]: e.target.checked })}
                />
                <span>{t.label}</span>
              </label>
            ))}
          </div>
        </div>

        <button type="submit" disabled={saving} className="btn btn-primary text-xs">
          {saving ? 'Saving...' : 'Save Settings'}
        </button>
      </form>
    </div>
  );
}
