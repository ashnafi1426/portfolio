import Link from 'next/link';

export const metadata = {
  title: 'Terms of Use | Ashenafi Sileshi',
};

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-canvas text-zinc-950 dark:text-white py-20 px-4">
      <div className="max-w-3xl mx-auto space-y-6">
        <Link href="/" className="font-mono text-xs text-accent hover:underline">
          &larr; Back to Portfolio
        </Link>
        <h1 className="font-display text-3xl font-bold">Terms of Use</h1>
        <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
          This portfolio showcases software engineering work, technical case studies, and
          capabilities by Ashenafi Sileshi. Project engagements, timelines, and deliverables are
          governed by separate written agreements with each client.
        </p>
      </div>
    </main>
  );
}
