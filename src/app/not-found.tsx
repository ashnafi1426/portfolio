import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="min-h-screen bg-canvas text-zinc-950 dark:text-white flex flex-col items-center justify-center px-4 text-center">
      <span className="font-mono text-xs uppercase tracking-widest text-accent mb-2">404</span>
      <h1 className="font-display text-3xl sm:text-4xl font-bold mb-3">Page not found</h1>
      <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-6 max-w-md">
        The page you are looking for does not exist or has been moved.
      </p>
      <Link href="/" className="btn btn-primary text-xs">
        Back to Home
      </Link>
    </main>
  );
}
