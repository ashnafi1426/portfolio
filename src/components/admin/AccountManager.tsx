'use client';

import { useState } from 'react';
import {
  updateAccountEmailAction,
  updateAccountPasswordAction,
  revokeOtherSessionsAction,
  setupTwoFactorAction,
  enableTwoFactorAction,
  disableTwoFactorAction,
} from '@/lib/actions';

type ActivityItem = {
  id: string;
  action: string;
  entityType: string;
  summary: string;
  createdAt: Date;
};

export function AccountManager({
  initialEmail,
  twoFactorEnabled: initial2FA,
  activeSessionCount,
  activityLogs,
}: {
  initialEmail: string;
  twoFactorEnabled: boolean;
  activeSessionCount: number;
  activityLogs: ActivityItem[];
}) {
  const [email, setEmail] = useState(initialEmail);
  const [emailPassword, setEmailPassword] = useState('');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [twoFAEnabled, setTwoFAEnabled] = useState(initial2FA);
  const [qrDataUrl, setQrDataUrl] = useState<string | null>(null);
  const [secret, setSecret] = useState<string | null>(null);
  const [totpCode, setTotpCode] = useState('');
  const [recoveryCodes, setRecoveryCodes] = useState<string[] | null>(null);
  const [feedback, setFeedback] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  const handleEmailUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await updateAccountEmailAction({ email, currentPassword: emailPassword });
    setEmailPassword('');
    setFeedback(
      res.ok ? { type: 'ok', text: 'Email updated.' } : { type: 'err', text: res.error }
    );
  };

  const handlePasswordUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await updateAccountPasswordAction({ currentPassword, newPassword });
    setCurrentPassword('');
    setNewPassword('');
    setFeedback(
      res.ok ? { type: 'ok', text: 'Password updated.' } : { type: 'err', text: res.error }
    );
  };

  const handleRevokeOthers = async () => {
    const res = await revokeOtherSessionsAction();
    setFeedback(
      res.ok
        ? { type: 'ok', text: 'Signed out of all other sessions.' }
        : { type: 'err', text: res.error }
    );
  };

  const start2FA = async () => {
    const res = await setupTwoFactorAction();
    if (res.ok && res.data) {
      setQrDataUrl(res.data.qrDataUrl);
      setSecret(res.data.secret);
    }
  };

  const confirm2FA = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await enableTwoFactorAction(totpCode);
    if (res.ok && res.data) {
      setTwoFAEnabled(true);
      setRecoveryCodes(res.data.recoveryCodes);
      setQrDataUrl(null);
      setTotpCode('');
      setFeedback({ type: 'ok', text: 'Two-factor authentication enabled. Save your recovery codes!' });
    } else if (!res.ok) {
      setFeedback({ type: 'err', text: res.error });
    }
  };

  const handleDisable2FA = async () => {
    if (!window.confirm('Disable two-factor authentication?')) return;
    const res = await disableTwoFactorAction();
    if (res.ok) {
      setTwoFAEnabled(false);
      setRecoveryCodes(null);
      setFeedback({ type: 'ok', text: 'Two-factor authentication disabled.' });
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl font-bold">Account &amp; Activity</h2>
        <p className="text-sm text-slate-400">
          Manage your admin email, password, active sessions, 2FA, and audit log.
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

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <form
          onSubmit={handleEmailUpdate}
          className="rounded-2xl border border-slate-800 bg-[#0e1538] p-6 space-y-4"
        >
          <h3 className="font-display text-lg font-semibold text-white">Change Email</h3>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-xl bg-[#0a0f28] border border-slate-800 px-3 py-2 text-sm text-white"
          />
          <input
            type="password"
            required
            placeholder="Current password"
            value={emailPassword}
            onChange={(e) => setEmailPassword(e.target.value)}
            className="w-full rounded-xl bg-[#0a0f28] border border-slate-800 px-3 py-2 text-sm text-white"
          />
          <button type="submit" className="btn btn-primary text-xs">
            Update Email
          </button>
        </form>

        <form
          onSubmit={handlePasswordUpdate}
          className="rounded-2xl border border-slate-800 bg-[#0e1538] p-6 space-y-4"
        >
          <h3 className="font-display text-lg font-semibold text-white">Change Password</h3>
          <input
            type="password"
            required
            placeholder="Current password"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            className="w-full rounded-xl bg-[#0a0f28] border border-slate-800 px-3 py-2 text-sm text-white"
          />
          <input
            type="password"
            required
            placeholder="New password (10+ chars, upper/lower/number/symbol)"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            className="w-full rounded-xl bg-[#0a0f28] border border-slate-800 px-3 py-2 text-sm text-white"
          />
          <button type="submit" className="btn btn-primary text-xs">
            Update Password
          </button>
        </form>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-slate-800 bg-[#0e1538] p-6 space-y-4">
          <h3 className="font-display text-lg font-semibold text-white">Sessions</h3>
          <p className="text-xs text-slate-400">Active sessions: {activeSessionCount}</p>
          <button onClick={handleRevokeOthers} className="btn btn-ghost text-xs">
            Sign out of other sessions
          </button>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-[#0e1538] p-6 space-y-4">
          <h3 className="font-display text-lg font-semibold text-white">
            Two-Factor Authentication
          </h3>
          {twoFAEnabled ? (
            <div className="space-y-3">
              <p className="text-xs text-emerald-400 font-mono">2FA is enabled.</p>
              {recoveryCodes && (
                <div className="p-3 rounded-xl bg-[#0a0f28] border border-slate-800">
                  <div className="text-xs font-mono text-amber-300 mb-2">
                    Save these one-time recovery codes:
                  </div>
                  <div className="grid grid-cols-2 gap-1 font-mono text-xs text-white">
                    {recoveryCodes.map((c) => (
                      <span key={c}>{c}</span>
                    ))}
                  </div>
                </div>
              )}
              <button onClick={handleDisable2FA} className="btn btn-ghost text-xs text-red-400">
                Disable 2FA
              </button>
            </div>
          ) : qrDataUrl ? (
            <form onSubmit={confirm2FA} className="space-y-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={qrDataUrl} alt="2FA QR code" className="w-36 h-36 rounded-lg bg-white p-1" />
              <div className="text-[11px] font-mono text-slate-400">Secret: {secret}</div>
              <input
                required
                placeholder="Enter 6-digit code"
                value={totpCode}
                onChange={(e) => setTotpCode(e.target.value)}
                className="w-full rounded-xl bg-[#0a0f28] border border-slate-800 px-3 py-2 text-sm text-white"
              />
              <button type="submit" className="btn btn-primary text-xs">
                Verify &amp; Enable 2FA
              </button>
            </form>
          ) : (
            <button onClick={start2FA} className="btn btn-primary text-xs">
              Set up 2FA
            </button>
          )}
        </div>
      </div>

      <div className="rounded-2xl border border-slate-800 bg-[#0e1538] p-6">
        <h3 className="font-display text-lg font-semibold text-white mb-4">Activity Log</h3>
        {activityLogs.length === 0 ? (
          <p className="text-xs text-slate-400">No activity recorded yet.</p>
        ) : (
          <div className="divide-y divide-slate-800/80">
            {activityLogs.map((log) => (
              <div key={log.id} className="py-2.5 flex items-center justify-between gap-4 text-xs">
                <div>
                  <span className="font-mono text-cyan-400 mr-2">[{log.action}]</span>
                  <span className="text-slate-200">{log.summary}</span>
                </div>
                <span className="font-mono text-slate-500 shrink-0">
                  {new Date(log.createdAt).toLocaleString()}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
