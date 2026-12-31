'use client';

import { useState } from 'react';
import { updateMessageStatusAction, deleteMessageAction } from '@/lib/actions';
import { Search, Mail, Archive, Trash2, CheckCircle2 } from 'lucide-react';

type MessageRecord = {
  id: string;
  name: string;
  email: string;
  projectType: string | null;
  budget: string | null;
  subject: string | null;
  message: string;
  status: 'UNREAD' | 'READ' | 'ARCHIVED';
  emailSent: boolean;
  createdAt: Date;
};

export function MessagesManager({ initialMessages }: { initialMessages: MessageRecord[] }) {
  const [messages, setMessages] = useState(initialMessages);
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<MessageRecord | null>(initialMessages[0] || null);

  const filtered = messages.filter(
    (m) =>
      !search.trim() ||
      m.name.toLowerCase().includes(search.toLowerCase()) ||
      m.email.toLowerCase().includes(search.toLowerCase()) ||
      m.message.toLowerCase().includes(search.toLowerCase())
  );

  const setStatus = async (m: MessageRecord, status: 'UNREAD' | 'READ' | 'ARCHIVED') => {
    const res = await updateMessageStatusAction(m.id, status);
    if (res.ok) {
      setMessages((prev) => prev.map((item) => (item.id === m.id ? { ...item, status } : item)));
      if (selected?.id === m.id) setSelected({ ...m, status });
    }
  };

  const handleDelete = async (m: MessageRecord) => {
    if (!window.confirm(`Delete message from "${m.name}"?`)) return;
    const res = await deleteMessageAction(m.id);
    if (res.ok) {
      setMessages((prev) => prev.filter((item) => item.id !== m.id));
      if (selected?.id === m.id) setSelected(null);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl font-bold">Messages Inbox</h2>
        <p className="text-sm text-slate-400">
          Every contact form submission is stored safely here in plain text.
        </p>
      </div>

      <div className="relative max-w-sm">
        <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search messages..."
          className="w-full rounded-xl bg-[#0e1538] border border-slate-800 pl-9 pr-3 py-2 text-sm text-white"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 rounded-2xl border border-slate-800 bg-[#0e1538] divide-y divide-slate-800/80 max-h-[600px] overflow-y-auto">
          {filtered.length === 0 ? (
            <div className="p-6 text-center text-sm text-slate-400">No messages found.</div>
          ) : (
            filtered.map((m) => (
              <button
                key={m.id}
                onClick={() => {
                  setSelected(m);
                  if (m.status === 'UNREAD') setStatus(m, 'READ');
                }}
                className={`w-full text-left p-4 hover:bg-white/[0.03] transition-colors ${
                  selected?.id === m.id ? 'bg-white/[0.05]' : ''
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-sm text-white">{m.name}</span>
                  <span
                    className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${
                      m.status === 'UNREAD'
                        ? 'bg-cyan-500/20 text-cyan-300'
                        : 'bg-slate-800 text-slate-400'
                    }`}
                  >
                    {m.status}
                  </span>
                </div>
                <div className="text-xs text-slate-400 truncate mt-0.5">{m.email}</div>
                <div className="text-xs text-slate-500 truncate mt-1">{m.message}</div>
              </button>
            ))
          )}
        </div>

        <div className="lg:col-span-7 rounded-2xl border border-slate-800 bg-[#0e1538] p-6">
          {!selected ? (
            <div className="text-sm text-slate-400">Select a message to read.</div>
          ) : (
            <div className="space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-slate-800">
                <div>
                  <h3 className="font-display text-lg font-bold text-white">{selected.name}</h3>
                  <div className="text-xs font-mono text-cyan-400">{selected.email}</div>
                  <div className="text-xs text-slate-400 mt-1">
                    {selected.projectType || 'General'} &middot;{' '}
                    {selected.budget ? `Budget: ${selected.budget} · ` : ''}
                    {new Date(selected.createdAt).toLocaleString()}
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  <a
                    href={`mailto:${selected.email}?subject=${encodeURIComponent(
                      `Re: ${selected.subject || 'Portfolio Inquiry'}`
                    )}`}
                    className="btn btn-primary text-xs py-1.5 px-3"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>Reply</span>
                  </a>
                  <button
                    onClick={() => setStatus(selected, 'READ')}
                    className="btn btn-ghost text-xs py-1.5 px-3"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Mark Read</span>
                  </button>
                  <button
                    onClick={() => setStatus(selected, 'ARCHIVED')}
                    className="btn btn-ghost text-xs py-1.5 px-3"
                  >
                    <Archive className="w-3.5 h-3.5" />
                    <span>Archive</span>
                  </button>
                  <button
                    onClick={() => handleDelete(selected)}
                    className="p-2 rounded-lg border border-slate-800 hover:bg-red-500/10 text-red-400"
                    title="Delete"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {selected.subject && (
                <div className="text-sm font-semibold text-white">{selected.subject}</div>
              )}

              {/* Rendered strictly as plain text, never HTML */}
              <pre className="whitespace-pre-wrap font-sans text-sm text-slate-300 leading-relaxed bg-[#0a0f28] p-4 rounded-xl border border-slate-800">
                {selected.message}
              </pre>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
