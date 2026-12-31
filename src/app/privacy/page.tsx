import Link from 'next/link';

export const metadata = {
  title: 'Privacy Policy | Ashenafi Sileshi',
};

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-canvas text-zinc-950 dark:text-white py-20 px-4">
      <div className="max-w-3xl mx-auto space-y-6">
        <Link href="/" className="font-mono text-xs text-accent hover:underline">
          &larr; Back to Portfolio
        </Link>
        <h1 className="font-display text-3xl font-bold">Privacy Policy</h1>
        <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
          When you submit the contact form on this website, your name, email address, project
          details, and message are stored securely in order to respond to your inquiry. Your
          information is never sold or shared with third parties.
        </p>
        <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
          To request removal of a message you sent, email{' '}
          <a href="mailto:ashenafisileshi7@gmail.com" className="text-accent hover:underline">
            ashenafisileshi7@gmail.com
          </a>
          .
        </p>
      </div>
    </main>
  );
}
