import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <main className="mx-auto flex max-w-2xl flex-1 flex-col items-center justify-center px-5 py-24 text-center">
      <p className="font-mono text-sm font-medium text-accent">404</p>
      <h1 className="mt-2 text-3xl font-bold text-ink sm:text-4xl">Page not found</h1>
      <p className="mt-3 text-base text-ink-muted">
        The page you requested does not exist or may have moved.
      </p>
      <Link
        to="/"
        className="mt-6 rounded-lg bg-ink px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-ink/90"
      >
        Back to Home
      </Link>
    </main>
  );
}
