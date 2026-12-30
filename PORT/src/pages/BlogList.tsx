import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { getApiUrl } from "../utils/api";
import { useSkeletonTransition } from "../hooks/useSkeletonTransition";
import { Skeleton, SkeletonBlogCard } from "../components/ui/skeleton";

type Post = {
  id: number;
  title: string;
  slug: string;
  excerpt: string | null;
  created_at: string;
};

const fadeVariants: Variants = {
  hidden: { opacity: 0, y: 8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.25, ease: [0.25, 0.1, 0.25, 1] as const },
  },
  exit: {
    opacity: 0,
    y: -4,
    transition: { duration: 0.15, ease: "easeIn" as const },
  },
};

export default function BlogList() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { showSkeleton } = useSkeletonTransition(loading);

  const loadPosts = useCallback(() => {
    setLoading(true);
    setError(null);
    fetch(getApiUrl("/api/posts"))
      .then((res) => {
        if (!res.ok) {
          throw new Error(`Server responded with ${res.status}`);
        }
        return res.json();
      })
      .then((data: Post[]) => setPosts(data))
      .catch((err) => {
        console.error("Error fetching posts:", err);
        setError("Unable to load blog posts right now. Please try again later.");
      })
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    loadPosts();
  }, [loadPosts]);

  if (error) {
    return (
      <main className="mx-auto w-full max-w-3xl px-5 py-16 text-center sm:px-8">
        <h1 className="text-3xl font-bold text-ink">Unable to load posts</h1>
        <p className="mt-3 text-base text-ink-muted">{error}</p>
        <button
          type="button"
          onClick={loadPosts}
          className="mt-6 rounded-lg bg-ink px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-ink/90"
        >
          Try again
        </button>
      </main>
    );
  }

  return (
    <main
      className="mx-auto w-full max-w-3xl flex-1 px-5 py-12 sm:px-8 md:py-16"
      aria-busy={showSkeleton}
    >
      <AnimatePresence mode="wait">
        {showSkeleton ? (
          <motion.div
            key="skeleton"
            variants={fadeVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            <Skeleton className="mb-8 h-10 w-48 rounded-lg" />
            <SkeletonBlogCard count={3} />
          </motion.div>
        ) : (
          <motion.div
            key="content"
            variants={fadeVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            <h1 className="text-3xl font-bold text-ink sm:text-4xl">Writing</h1>
            <p className="mt-2 text-base text-ink-muted">
              Technical notes on AI, data engineering, and web development.
            </p>

            {posts.length === 0 ? (
              <p className="mt-10 text-ink-muted">No posts published yet.</p>
            ) : (
              <div className="mt-10 divide-y divide-rule border-y border-rule">
                {posts.map((p) => (
                  <article key={p.id} className="py-7">
                    <time
                      dateTime={p.created_at}
                      className="font-mono text-xs font-medium text-ink-muted"
                    >
                      {new Date(p.created_at).toLocaleDateString()}
                    </time>
                    <h2 className="mt-2 text-xl font-bold text-ink sm:text-2xl">
                      <Link
                        to={`/blog/${p.slug}`}
                        className="transition-colors hover:text-accent"
                      >
                        {p.title}
                      </Link>
                    </h2>
                    {p.excerpt && (
                      <p className="mt-2 text-sm leading-relaxed text-ink-muted">{p.excerpt}</p>
                    )}
                  </article>
                ))}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
