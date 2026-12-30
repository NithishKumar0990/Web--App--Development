import { Suspense, lazy, useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { AppLayout } from "./components/Layout";
import { Hero } from "./components/Hero";
import { Skills } from "./components/Skills";
import { Projects } from "./components/Projects";
import { Experience } from "./components/Experience";
import { Education } from "./components/Education";
import { Publication } from "./components/Publication";
import { Section } from "./components/Section";
import ContactForm from "./components/ContactForm";

const BlogList = lazy(() => import("./pages/BlogList"));
const BlogPost = lazy(() => import("./pages/BlogPost"));
const NotFound = lazy(() => import("./pages/NotFound"));

function HomePage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-5 sm:px-8 lg:px-10">
      <Hero />
      <Skills />
      <Projects />
      <Experience />
      <Education />
      <Publication />
      <Section id="contact" title="Contact" subtitle="Open to roles, internships, and technical collaborations.">
        <ContactForm headingAs="h3" />
      </Section>
    </main>
  );
}

function ContactPage() {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-14 sm:px-8 md:py-20 lg:px-10">
      <ContactForm headingAs="h1" />
    </main>
  );
}

function RouteFallback() {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-1 items-center justify-center px-5 py-24 text-sm text-ink-muted">
      Loading...
    </div>
  );
}

function ScrollManager() {
  const location = useLocation();

  useEffect(() => {
    const titles: Record<string, string> = {
      "/": "Nithish Kumar L — AI & Software Engineering",
      "/blog": "Writing — Nithish Kumar L",
      "/contact": "Contact — Nithish Kumar L",
    };
    if (titles[location.pathname]) {
      document.title = titles[location.pathname];
    } else if (!location.pathname.startsWith("/blog/")) {
      document.title = "Page Not Found — Nithish Kumar L";
    }

    if (location.hash) {
      const targetId = location.hash.slice(1);
      requestAnimationFrame(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
      return;
    }
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [location.pathname, location.hash]);

  return null;
}

export default function App() {
  const location = useLocation();

  return (
    <MotionConfig reducedMotion="user">
      <ScrollManager />
      <AppLayout>
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            className="flex flex-1 flex-col"
          >
            <Suspense fallback={<RouteFallback />}>
              <Routes location={location}>
                <Route path="/" element={<HomePage />} />
                <Route path="/blog" element={<BlogList />} />
                <Route path="/blog/:slug" element={<BlogPost />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </motion.div>
        </AnimatePresence>
      </AppLayout>
    </MotionConfig>
  );
}
