import { MotionConfig } from "framer-motion";
import { Route, Routes } from "react-router-dom";
import ContactForm from "./components/ContactForm";
import PageTransition from "./components/PageTransition";
import ScrollToTopOnRouteChange from "./components/common/ScrollToTopOnRouteChange";
import SmoothScroll from "./components/common/SmoothScroll";
import BlogList from "./pages/BlogList";
import BlogPost from "./pages/BlogPost";
import NotFound from "./pages/NotFound";
import Education from "./sections/Education";
import Experience from "./sections/Experience";
import Footer from "./sections/Footer";
import Hero from "./sections/Hero";
import Navbar from "./sections/Navbar";
import Projects from "./sections/Projects";
import Publication from "./sections/Publication";
import Skills from "./sections/Skills";

function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <div id="top" className="flex min-h-screen flex-col bg-[#FAFAF9] text-[#111827] antialiased selection:bg-[#C2410C]/15 selection:text-[#111827]">
      <Navbar />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 sm:px-6 lg:px-8">{children}</main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll>
        <ScrollToTopOnRouteChange />
        <div id="main-scroll-container" className="min-h-screen w-full overflow-x-clip">
          <div id="main-content-wrapper" className="min-h-full w-full">
            <Routes>
              <Route
                path="/"
                element={
                  <PageShell>
                    <Hero />
                    <Skills />
                    <Projects />
                    <Experience />
                    <Education />
                    <Publication />
                    <ContactForm headingAs="h2" />
                  </PageShell>
                }
              />

              <Route
                path="/blog"
                element={
                  <PageShell>
                    <div className="pt-20">
                      <PageTransition>
                        <BlogList />
                      </PageTransition>
                    </div>
                  </PageShell>
                }
              />

              <Route
                path="/blog/:slug"
                element={
                  <PageShell>
                    <div className="pt-20">
                      <BlogPost />
                    </div>
                  </PageShell>
                }
              />

              <Route
                path="/contact"
                element={
                  <PageShell>
                    <div className="pt-20">
                      <ContactForm headingAs="h1" />
                    </div>
                  </PageShell>
                }
              />

              <Route
                path="*"
                element={
                  <PageShell>
                    <div className="pt-20">
                      <NotFound />
                    </div>
                  </PageShell>
                }
              />
            </Routes>
          </div>
        </div>
      </SmoothScroll>
    </MotionConfig>
  );
}
