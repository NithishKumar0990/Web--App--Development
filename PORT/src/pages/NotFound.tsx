import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-2xl flex-col items-start py-20">
      <p className="mb-2 font-mono text-xs font-medium uppercase tracking-wider text-[#C2410C]">
        404 — Page Not Found
      </p>
      <h1 className="mb-4 font-display text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl">
        This page does not exist.
      </h1>
      <p className="mb-8 text-base leading-relaxed text-[#52525B]">
        The route you requested could not be found. Return to the portfolio home page or browse the
        blog.
      </p>
      <div className="flex flex-wrap gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-lg bg-[#C2410C] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#9A3412]"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          Back to Home
        </Link>
        <Link
          to="/blog"
          className="inline-flex items-center rounded-lg border border-[#E5E7EB] bg-white px-5 py-2.5 text-sm font-semibold text-[#111827] transition-colors hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
        >
          Read Blog
        </Link>
      </div>
    </section>
  );
}
