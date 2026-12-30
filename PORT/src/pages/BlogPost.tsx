import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import ReactMarkdown from "react-markdown";
import { ArrowLeft } from "lucide-react";
import { getApiUrl } from "../utils/api";
import { useSkeletonTransition } from "../hooks/useSkeletonTransition";
import { SkeletonBlogDetail } from "../components/ui/skeleton";

type Post = {
  title: string;
  slug: string;
  body: string;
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

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  const [post, setPost] = useState<Post | null>(null);
  const [notFound, setNotFound] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { showSkeleton } = useSkeletonTransition(loading);

  useEffect(() => {
    if (!slug) return;
    setLoading(true);
    setError(null);
    setNotFound(false);

    fetch(getApiUrl(`/api/posts/${slug}`))
      .then((res) => {
        if (res.status === 404) {
          setNotFound(true);
          return null;
        }
        if (!res.ok) {
          throw new Error(`Server responded with ${res.status}`);
        }
        return res.json() as Promise<Post>;
      })
      .then((data) => {
        if (data) {
          setPost(data);
          document.title = `${data.title} — Nithish Kumar L`;
        }
      })
      .catch((err) => {
        console.error("Error fetching post:", err);
        setError("Unable to load this post right now. Please try again later.");
      })
      .finally(() => setLoading(false));
  }, [slug]);

  if (error) {
    return (
      <main className="mx-auto w-full max-w-3xl px-5 py-16 text-center sm:px-8">
        <h1 className="text-2xl font-bold text-ink">Unable to load post</h1>
        <p className="mt-3 text-ink-muted">{error}</p>
        <Link to="/blog" className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline">
          <ArrowLeft size={15} aria-hidden="true" />
          Back to Writing
        </Link>
      </main>
    );
  }

  if (!showSkeleton && (notFound || !post)) {
    return (
      <main className="mx-auto w-full max-w-3xl px-5 py-16 text-center sm:px-8">
        <h1 className="text-2xl font-bold text-ink">Post not found</h1>
        <p className="mt-3 text-ink-muted">This article may have been unpublished or moved.</p>
        <Link to="/blog" className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline">
          <ArrowLeft size={15} aria-hidden="true" />
          Back to Writing
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-5 py-12 sm:px-8 md:py-16">
      <AnimatePresence mode="wait">
        {showSkeleton ? (
          <motion.div
            key="skeleton"
            variants={fadeVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            aria-busy="true"
          >
            <SkeletonBlogDetail />
          </motion.div>
        ) : post ? (
          <motion.div
            key="content"
            variants={fadeVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            <Link
              to="/blog"
              className="mb-8 inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline"
            >
              <ArrowLeft size={15} aria-hidden="true" />
              Back to Writing
            </Link>

            <article className="rounded-2xl border border-rule bg-surface p-6 sm:p-10">
              <time
                dateTime={post.created_at}
                className="font-mono text-xs font-medium text-ink-muted"
              >
                Published on {new Date(post.created_at).toLocaleDateString()}
              </time>
              <h1 className="mt-3 border-b border-rule pb-6 text-3xl font-bold text-ink sm:text-4xl">
                {post.title}
              </h1>

              <div className="mt-6 max-w-none leading-relaxed text-ink-muted">
                <ReactMarkdown
                  components={{
                    // Map markdown H1 to H2 so the page keeps a single semantic H1
                    h1: ({ children }) => (
                      <h2 className="mb-4 mt-8 text-2xl font-bold text-ink">{children}</h2>
                    ),
                    h2: ({ children }) => (
                      <h2 className="mb-4 mt-8 border-b border-rule pb-2 text-xl font-bold text-ink">
                        {children}
                      </h2>
                    ),
                    h3: ({ children }) => (
                      <h3 className="mb-3 mt-6 text-lg font-bold text-ink">{children}</h3>
                    ),
                    p: ({ children }) => (
                      <p className="mb-4 leading-relaxed text-ink-muted">{children}</p>
                    ),
                    ul: ({ children }) => (
                      <ul className="mb-4 ml-6 list-disc space-y-2 text-ink-muted">{children}</ul>
                    ),
                    ol: ({ children }) => (
                      <ol className="mb-4 ml-6 list-decimal space-y-2 text-ink-muted">
                        {children}
                      </ol>
                    ),
                    li: ({ children }) => <li className="pl-1 leading-relaxed">{children}</li>,
                    hr: () => <hr className="my-6 border-t border-rule" />,
                    strong: ({ children }) => (
                      <strong className="font-semibold text-ink">{children}</strong>
                    ),
                    a: ({ href, children }) => (
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-accent underline hover:text-accent-hover"
                      >
                        {children}
                      </a>
                    ),
                    pre: ({ children }) => (
                      <pre
                        tabIndex={0}
                        className="my-6 overflow-x-auto rounded-xl border border-ink/10 bg-[#0f172a] p-4 font-mono text-sm leading-relaxed text-slate-100"
                      >
                        {children}
                      </pre>
                    ),
                    code: ({ className, children }) => {
                      const isBlock = Boolean(className && className.startsWith("language-"));
                      if (isBlock) {
                        const language = className?.replace("language-", "") ?? "";
                        return (
                          <>
                            {language && (
                              <span className="-mx-4 -mt-4 mb-2 block select-none border-b border-slate-800 bg-slate-800/60 px-4 py-1.5 font-mono text-xs font-medium uppercase tracking-wider text-slate-300">
                                {language}
                              </span>
                            )}
                            <code className="block select-text">{children}</code>
                          </>
                        );
                      }
                      return (
                        <code className="mx-0.5 rounded bg-surface-subtle px-1.5 py-0.5 font-mono text-[0.85em] font-medium text-ink">
                          {children}
                        </code>
                      );
                    },
                  }}
                >
                  {post.body}
                </ReactMarkdown>
              </div>
            </article>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </main>
  );
}
