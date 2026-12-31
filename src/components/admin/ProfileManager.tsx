'use client';

import { useState } from 'react';
import { updateProfileAction } from '@/lib/actions';
import { Eye } from 'lucide-react';

type ProfileData = {
  name: string;
  role: string;
  headline: string;
  heroSentence: string;
  aboutText: string;
  photoUrl: string;
  location: string;
  timezone: string;
  availability: string;
  publicEmail: string;
  phone: string | null;
  githubUrl: string | null;
  linkedinUrl: string | null;
  telegramUrl: string | null;
  cvUrl: string | null;
  yearsExperience: string;
  systemsShipped: string;
  clientSatisfaction: string;
};

export function ProfileManager({ initialProfile }: { initialProfile: ProfileData }) {
  const [form, setForm] = useState({
    ...initialProfile,
    phone: initialProfile.phone || '',
    githubUrl: initialProfile.githubUrl || '',
    linkedinUrl: initialProfile.linkedinUrl || '',
    telegramUrl: initialProfile.telegramUrl || '',
    cvUrl: initialProfile.cvUrl || '',
  });
  const [preview, setPreview] = useState(false);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setFeedback(null);
    const res = await updateProfileAction(form);
    setSaving(false);
    setFeedback(
      res.ok
        ? { type: 'ok', text: 'Profile updated and published to public site.' }
        : { type: 'err', text: res.error }
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-bold">Profile, Hero &amp; About</h2>
          <p className="text-sm text-slate-400">
            Edit your public identity, hero copy, About section, social links, and CV file.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setPreview(!preview)}
          className="btn btn-ghost text-xs"
        >
          <Eye className="w-4 h-4" />
          <span>{preview ? 'Hide Preview' : 'Preview'}</span>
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

      {preview && (
        <div className="rounded-2xl border border-cyan-500/30 bg-[#0a0f28] p-6 space-y-2">
          <div className="text-xs font-mono text-cyan-400">
            {form.availability} &middot; {form.role}
          </div>
          <div className="text-2xl font-bold text-white">{form.headline}</div>
          <p className="text-sm text-slate-300">{form.heroSentence}</p>
          <div className="text-xs text-slate-400 pt-2">
            {form.name} &middot; {form.location} &middot; {form.publicEmail}
          </div>
        </div>
      )}

      <form
        onSubmit={handleSave}
        className="rounded-2xl border border-slate-800 bg-[#0e1538] p-6 space-y-4"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-mono text-slate-400 mb-1">Full Name *</label>
            <input
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full rounded-xl bg-[#0a0f28] border border-slate-800 px-3 py-2 text-sm text-white"
            />
          </div>
          <div>
            <label className="block text-xs font-mono text-slate-400 mb-1">Role *</label>
            <input
              required
              value={form.role}
              onChange={(e) => setForm({ ...form, role: e.target.value })}
              className="w-full rounded-xl bg-[#0a0f28] border border-slate-800 px-3 py-2 text-sm text-white"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-mono text-slate-400 mb-1">Hero Headline *</label>
          <input
            required
            value={form.headline}
            onChange={(e) => setForm({ ...form, headline: e.target.value })}
            className="w-full rounded-xl bg-[#0a0f28] border border-slate-800 px-3 py-2 text-sm text-white"
          />
        </div>

        <div>
          <label className="block text-xs font-mono text-slate-400 mb-1">Hero Sentence *</label>
          <textarea
            required
            rows={2}
            value={form.heroSentence}
            onChange={(e) => setForm({ ...form, heroSentence: e.target.value })}
            className="w-full rounded-xl bg-[#0a0f28] border border-slate-800 px-3 py-2 text-sm text-white"
          />
        </div>

        <div>
          <label className="block text-xs font-mono text-slate-400 mb-1">About Text *</label>
          <textarea
            required
            rows={6}
            value={form.aboutText}
            onChange={(e) => setForm({ ...form, aboutText: e.target.value })}
            className="w-full rounded-xl bg-[#0a0f28] border border-slate-800 px-3 py-2 text-sm text-white"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-mono text-slate-400 mb-1">Location *</label>
            <input
              required
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
              className="w-full rounded-xl bg-[#0a0f28] border border-slate-800 px-3 py-2 text-sm text-white"
            />
          </div>
          <div>
            <label className="block text-xs font-mono text-slate-400 mb-1">Public Email *</label>
            <input
              required
              type="email"
              value={form.publicEmail}
              onChange={(e) => setForm({ ...form, publicEmail: e.target.value })}
              className="w-full rounded-xl bg-[#0a0f28] border border-slate-800 px-3 py-2 text-sm text-white"
            />
          </div>
          <div>
            <label className="block text-xs font-mono text-slate-400 mb-1">Availability *</label>
            <input
              required
              value={form.availability}
              onChange={(e) => setForm({ ...form, availability: e.target.value })}
              className="w-full rounded-xl bg-[#0a0f28] border border-slate-800 px-3 py-2 text-sm text-white"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-mono text-slate-400 mb-1">Photo URL *</label>
            <input
              required
              value={form.photoUrl}
              onChange={(e) => setForm({ ...form, photoUrl: e.target.value })}
              className="w-full rounded-xl bg-[#0a0f28] border border-slate-800 px-3 py-2 text-sm text-white font-mono"
            />
          </div>
          <div>
            <label className="block text-xs font-mono text-slate-400 mb-1">CV File URL</label>
            <input
              value={form.cvUrl}
              onChange={(e) => setForm({ ...form, cvUrl: e.target.value })}
              className="w-full rounded-xl bg-[#0a0f28] border border-slate-800 px-3 py-2 text-sm text-white font-mono"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-mono text-slate-400 mb-1">GitHub URL</label>
            <input
              value={form.githubUrl}
              onChange={(e) => setForm({ ...form, githubUrl: e.target.value })}
              className="w-full rounded-xl bg-[#0a0f28] border border-slate-800 px-3 py-2 text-sm text-white"
            />
          </div>
          <div>
            <label className="block text-xs font-mono text-slate-400 mb-1">LinkedIn URL</label>
            <input
              value={form.linkedinUrl}
              onChange={(e) => setForm({ ...form, linkedinUrl: e.target.value })}
              className="w-full rounded-xl bg-[#0a0f28] border border-slate-800 px-3 py-2 text-sm text-white"
            />
          </div>
          <div>
            <label className="block text-xs font-mono text-slate-400 mb-1">Telegram URL</label>
            <input
              value={form.telegramUrl}
              onChange={(e) => setForm({ ...form, telegramUrl: e.target.value })}
              className="w-full rounded-xl bg-[#0a0f28] border border-slate-800 px-3 py-2 text-sm text-white"
            />
          </div>
        </div>

        <button type="submit" disabled={saving} className="btn btn-primary text-xs">
          {saving ? 'Saving...' : 'Save Profile'}
        </button>
      </form>
    </div>
  );
}
