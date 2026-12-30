import React, { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";
import BlogPost from "./pages/BlogPost";
import { Routes, Route, useLocation } from "react-router-dom";
import BlogList from "./pages/BlogList";

import { cn } from "./utils/cn";
import ContactForm from "./components/ContactForm";
import DotMatrixBackground from "./components/DotMatrixBackground";
import { dotMatrixConfig } from "./config/dotMatrixConfig";
import PageTransition from "./components/PageTransition";

import {
  Mail,
  MapPin,
  ExternalLink,
  ChevronRight,
  Database,
  Code2,
  LineChart,
  Cpu,
  Layers,
  BookOpen,
  Globe,
  Eye,
} from "lucide-react";
import PageTransition1 from "./components/PageTransition1";
import SmoothScroll from "./components/common/SmoothScroll";
import ScrollToTopOnRouteChange from "./components/common/ScrollToTopOnRouteChange";

const GitHubIcon = ({ size = 20, className = "" }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);
const LinkedInIcon = ({ size = 20, className = "" }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const Navbar = () => {
  const location = useLocation();
  const isBlogPage = location.pathname.startsWith("/blog");
  const isHomePage = location.pathname === "/";

  const allItems = ["Profile", "Skills", "Projects", "Experience", "Education", "Blog", "Contact"];
  const visibleItems = isBlogPage ? ["Profile", "Blog"] : allItems;

  // Mobile menu state
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Scroll effect for navbar background
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    item: string,
    href: string,
    isMobile = false
  ) => {
    const lenis = (window as unknown as { lenis?: { scrollTo: (t: HTMLElement | number, o?: { offset?: number; immediate?: boolean }) => void } | null }).lenis;
    if (isMobile) {
      toggleMenu();
    }

    if (href.startsWith("/#")) {
      const targetId = item.toLowerCase() === "profile" ? "top" : item.toLowerCase();
      const targetEl = document.getElementById(targetId);

      // Only scroll with Lenis (and block default browser routing) if we are on the Home page
      if (isHomePage) {
        e.preventDefault();
        if (targetEl) {
          if (lenis) {
            lenis.scrollTo(targetEl, { offset: -80 });
          } else {
            targetEl.scrollIntoView({ behavior: "smooth" });
          }
        }
      }
    } else {
      // Reset scroll position on route change
      if (lenis) {
        lenis.scrollTo(0, { immediate: true });
      } else {
        window.scrollTo(0, 0);
      }
    }
  };

  return (
    <>
      {/* Desktop Navbar */}
      <nav
        className={`fixed top-0 z-50 w-full transition-all duration-500 ${
          isScrolled
            ? "border-b border-[#E5E7EB] bg-[#FAFAF9]/90 shadow-sm backdrop-blur-md"
            : "border-b border-transparent bg-[#FAFAF9]/80 backdrop-blur-sm"
        }`}
      >
        <div className="mx-auto flex h-14 max-w-screen-2xl items-center justify-between px-3 sm:h-16 sm:px-5 lg:px-6">
          {/* Logo/Name - Always visible */}
          <motion.span
            className="cursor-pointer text-sm font-semibold tracking-tight text-[#111827] transition-transform hover:scale-105 sm:text-base"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            Nithish Kumar L
          </motion.span>

          <div className="hidden items-center gap-6 md:flex lg:gap-8">
            <div className="flex gap-6 text-[15px] font-medium text-[#52525B] lg:gap-8">
              <AnimatePresence mode="popLayout">
                {visibleItems.map((item) => {
                  const href =
                    item === "Blog"
                      ? "/blog"
                      : item === "Contact"
                        ? "/contact"
                        : `/#${item.toLowerCase()}`;
                  return (
                    <motion.a
                      key={item}
                      href={href}
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.3 }}
                      className="group relative transform opacity-70 transition-all duration-300 hover:scale-110 hover:text-[#111827] hover:opacity-100"
                      onClick={(e) => handleNavClick(e, item, href)}
                    >
                      {item}
                      <span className="absolute -bottom-1 left-0 h-0.5 w-0 bg-[#111827] transition-all duration-300 group-hover:w-full"></span>
                    </motion.a>
                  );
                })}
              </AnimatePresence>
            </div>

            {/* Desktop Profile Image */}
            <motion.img
              src="https://res.cloudinary.com/diqsdku1v/image/upload/v1781510851/image_1_ewnf3p.png"
              alt="Profile illustration"
              fetchPriority="high"
              loading="eager"
              className="h-10 w-10 cursor-pointer rounded-full shadow-lg transition-all duration-300 hover:scale-110 hover:shadow-xl lg:h-12 lg:w-12"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            />
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center md:hidden">
            <motion.button
              onClick={toggleMenu}
              className="rounded-lg p-2 transition-colors duration-200 hover:bg-[#FAFAF9]"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: 0.3 }}
            >
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </motion.button>

            {/* Mobile Profile Image */}
            <motion.img
              src="https://res.cloudinary.com/diqsdku1v/image/upload/v1781510851/image_1_ewnf3p.png"
              alt="Profile"
              fetchPriority="high"
              loading="eager"
              className="ml-3 h-8 w-8 cursor-pointer rounded-full shadow-lg transition-all duration-300 hover:scale-110 hover:shadow-xl"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: 0.4 }}
            />
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm md:hidden"
            onClick={toggleMenu}
          />
        )}
      </AnimatePresence>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="fixed left-0 top-14 z-50 w-full border-b border-[#E5E7EB] bg-[#FFFFFF]/95 shadow-xl backdrop-blur-md sm:top-16 md:hidden"
          >
            <div className="mx-auto max-w-5xl px-6 py-6">
              <div className="flex flex-col gap-4 text-lg font-medium text-[#52525B]">
                {visibleItems.map((item, index) => {
                  const href =
                    item === "Blog"
                      ? "/blog"
                      : item === "Contact"
                        ? "/contact"
                        : `/#${item.toLowerCase()}`;
                  return (
                    <motion.a
                      key={item}
                      href={href}
                      onClick={(e) => handleNavClick(e, item, href, true)}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.2, delay: index * 0.05 }}
                      className="rounded-xl border-r-4 border-transparent px-4 py-3 transition-all duration-300 hover:border-[#E5E7EB] hover:bg-[#FAFAF9] hover:text-[#111827]"
                    >
                      {item}
                    </motion.a>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

// Hero Component
const Hero = () => (
  <section className="relative z-0 flex min-h-[calc(100vh-3.5rem)] sm:min-h-[calc(100vh-4rem)] items-center pb-12 pt-20 md:pt-24 lg:pt-28">
    {/* Left Gradient Beam - covers the left side and stops at 75% height (before contact buttons) */}
    <div className="pointer-events-none absolute left-0 top-0 -z-10 h-[75%] w-[80%] bg-gradient-to-r from-[#C2410C]/8 via-[#FAFAF9]/60 to-transparent blur-3xl" />
    <div className="mx-auto grid w-full grid-cols-1 items-center gap-12 lg:grid-cols-2">
      {/* --- LEFT SIDE: Refined Dual Identity --- */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="order-2 max-w-2xl lg:order-1"
      >
        {/* Identity Label */}
        <h2 className="mt-[1.5rem] mb-[0.75rem] text-[clamp(0.75rem,1.5vw,1rem)] font-semibold uppercase tracking-[0.15em] text-[#C2410C]">
          Artificial Intelligence & Software Engineering
        </h2>

        {/* Main Heading */}
        <h1 className="mb-6 flex flex-col gap-[4px] leading-[1.1] tracking-tight text-[#111827]">
          {/* LINE 1: Fades in smoothly */}
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.25, 1, 0.5, 1] }} // Premium cubic-bezier ease
            className="relative z-10 text-[clamp(2rem,5vw,3.5rem)] font-extrabold leading-[1.1]"
          >
            Engineering Intelligence
          </motion.span>

          {/* LINE 2: The Mask Wrapper */}
          <span className="relative block overflow-hidden">
            {/* The Text that slides out from the mask */}
            <motion.span
              initial={{ opacity: 0, y: "-100%" }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.7, ease: [0.25, 1, 0.5, 1] }}
              className="block text-[clamp(1.2rem,3vw,2rem)] font-medium leading-[1.1] text-[#52525B]"
            >
              Architecting Systems...
            </motion.span>
          </span>
        </h1>

        {/* Core Statement */}
        <p className="mb-8 text-lg leading-relaxed text-[#52525B]">
          I hold a B.Tech in Artificial Intelligence & Data Science, but my professional identity is
          defined by a deliberate duality.
        </p>

        {/* Dual Expertise Split */}
        <div className="mb-10 space-y-6">
          {/* AI Domain */}
          <div className="border-l-2 border-[#C2410C] pl-4">
            <h3 className="mb-2 text-sm font-semibold uppercase tracking-wide text-[#111827]">
              Data Science Engineering
            </h3>
            <p className="text-sm leading-relaxed text-[#52525B]">
              Architecting scalable ETL pipelines in Python, modeling complex relationships in SQL,
              and deploying machine learning systems that automate decision-making at scale. My
              discipline lives in statistical modeling, feature engineering, and cloud-native
              compute environments.
            </p>
          </div>

          {/* Software Domain */}
          <div className="border-l-2 border-[#111827] pl-4">
            <h3 className="mb-2 text-sm font-semibold uppercase tracking-wide text-[#111827]">
              Software Architecture
            </h3>
            <p className="text-sm leading-relaxed text-[#52525B]">
              Engineering Laravel backends with robust API gateways, building React-driven
              interfaces, and maintaining production systems with enterprise-grade discipline. My
              craft lives in service containers, queue workers, Eloquent ORM, and CI/CD pipelines.
            </p>
          </div>
        </div>

        {/* Action + Social */}
        <div className="flex flex-wrap items-center gap-4">
          <a
            href="/contact"
            className="flex items-center gap-2 rounded-full bg-[#111827] px-6 py-3 text-sm font-medium text-white shadow-lg shadow-stone-200 transition-all hover:bg-[#111827]"
          >
            <Mail size={16} />
            Contact Me
          </a>

          <div className="flex items-center gap-4 px-2">
            <a
              href="https://github.com/Nithishkumar0990"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 text-[#52525B] transition-colors hover:text-[#111827]"
            >
              <GitHubIcon size={20} />
            </a>
            <a
              href="https://www.linkedin.com/in/nithish-kumar-l-04a998372/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 text-[#52525B] transition-colors hover:text-[#111827]"
            >
              <LinkedInIcon size={20} />
            </a>
          </div>

          <div className="ml-4 hidden items-center gap-1.5 text-xs font-medium text-[#52525B] sm:flex">
            <MapPin size={14} />
            Madurai, Tamil Nadu, India
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.2 }}
        className="relative order-1 flex items-start justify-center lg:order-2 lg:justify-end"
      >
        {/* Soft subtle glow behind image */}
        <div className="absolute left-1/2 top-1/2 h-[90%] w-[90%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#C2410C]/12 opacity-60 blur-3xl" />

        <img
          src="https://res.cloudinary.com/diqsdku1v/image/upload/v1781510851/image_1_ewnf3p.png"
          alt="Nithish Kumar L"
          fetchPriority="high"
          loading="eager"
          className={`relative z-10 aspect-square w-full max-w-[280px] -translate-y-4 rounded-2xl object-cover shadow-lg shadow-stone-200/80 transition-all duration-500 ease-out hover:scale-[0.97] sm:max-w-[340px] lg:max-w-md lg:-translate-x-[70px] lg:-translate-y-12 lg:rotate-[-3deg] hover:lg:rotate-0`}
        />
      </motion.div>
    </div>
  </section>
);

// Section Wrapper
const Section = ({
  id,
  title,
  children,
  className,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
  className?: string;
}) => (
  <section id={id} className={cn("py-16 md:py-24", className)}>
    <div className="mx-auto w-full">
      <div className="mb-12 flex items-center gap-4">
        <h2 className="text-2xl font-bold tracking-tight text-[#111827]">{title}</h2>
        <div className="h-px flex-grow bg-[#FAFAF9]"></div>
      </div>
      {children}
    </div>
  </section>
);

// Skills Component
const Skills = () => {
  const [hoveredId, setHoveredId] = useState<null | number>(null);
  const [activeSkill, setActiveSkill] = useState<any | null>(null);

  const itemVariants: Variants = { hidden: { opacity: 0, y: 8 }, visible: { opacity: 1, y: 0 } };
  const skills = [
    {
      id: 1,
      title: "Core",
      icon: <Code2 size={20} />,
      list: "Python (Pandas, NumPy, scikit-learn), SQL (MySQL)",
      tools: ["Python", "Pandas", "NumPy", "Scikit-Learn", "SQL", "MySQL"],
      description: (
        <div className="space-y-5 text-left">
          <p>
            <motion.div variants={itemVariants}></motion.div>
            <strong className="block text-[#111827]">Pandas & NumPy</strong>
            Data manipulation, numerical computing, and efficient handling of large datasets.
          </p>
          <p>
            <strong className="block text-[#111827]">Scikit-learn</strong>
            Building, training, and evaluating machine learning models for real-world tasks.
            <motion.div variants={itemVariants}></motion.div>
          </p>
          <p>
            <strong className="block text-[#111827]">SQL (MySQL)</strong>
            Database Design & Queries – Creating schemas and writing optimized SQL.
          </p>
          <p>
            <strong className="block text-[#111827]">Integration</strong>
            Connecting MySQL with applications for seamless data storage and retrieval.
          </p>
        </div>
      ),
    },
    {
      id: 2,
      title: "Data/DE",
      icon: <Database size={20} />,
      list: "Airflow, dbt, Snowflake, Spark/PySpark",
      tools: ["Apache Airflow", "dbt", "Snowflake", "Spark", "PySpark"],
      description: (
        <div className="space-y-3 text-left">
          <p>
            <strong className="block text-[#111827]">Airflow</strong>
            Workflow orchestration; scheduling and automating complex data pipelines.
          </p>
          <p>
            <strong className="block text-[#111827]">dbt</strong>
            SQL‑based data transformation; building modular, version‑controlled analytics workflows.
          </p>
          <p>
            <strong className="block text-[#111827]">Snowflake</strong>
            Cloud data warehouse; scalable storage, fast querying, and secure data sharing.
          </p>
          <p>
            <strong className="block text-[#111827]">Spark/PySpark</strong>
            Distributed big‑data processing; handling large datasets with parallel computation.
          </p>
        </div>
      ),
    },
    {
      id: 3,
      title: "BI/Apps, GIS",
      icon: <LineChart size={20} />,
      list: "Power BI, Streamlit, GIS & Spatial Analytics",
      tools: ["Power BI", "Streamlit", "QGIS Map Rendering", "Spatial Queries"],
      description: (
        <div className="space-y-3 text-left">
          <p>
            <strong className="block text-[#111827]">Power BI</strong>
            Designing enterprise-grade interactive dashboards and automated visual reporting.
          </p>
          <p>
            <strong className="block text-[#111827]">Streamlit</strong>
            Rapidly prototyping data applications and web interfaces directly from Python scripts.
          </p>
          <p>
            <strong className="block text-[#111827]">GIS & Spatial Analytics</strong>
            Processing coordinate-based data and generating QGIS mapping solutions.
          </p>
        </div>
      ),
    },
    {
      id: 4,
      title: "ML/CV",
      icon: <Layers size={20} />,
      list: "CNN, YOLO, OpenCV, NLP basics",
      tools: ["CNN / RNN Models", "YOLOv8", "OpenCV DNN", "NLP Preprocessing"],
      description: (
        <div className="space-y-3 text-left">
          <p>
            <strong className="block text-[#111827]">Computer Vision (CNN / YOLO)</strong>
            Implementing deep learning models for real-time object detection and classification.
          </p>
          <p>
            <strong className="block text-[#111827]">Image Processing (OpenCV)</strong>
            Feature extraction, image manipulation, and visual data filtering.
          </p>
          <p>
            <strong className="block text-[#111827]">NLP Basics</strong>
            Text preprocessing, sentiment scoring, and tokenization techniques.
          </p>
        </div>
      ),
    },
    {
      id: 5,
      title: "Domain",
      icon: <Cpu size={20} className="relative -top-1" />,
      list: "AI & DS, Machine Learning, IoT/Robotics",
      tools: ["AI & DS", "Machine Learning", "IoT", "Automation", "Deep Learning"],
      description: (
        <div className="relative -top-1 grid grid-cols-1 gap-x-10 gap-y-8 text-left lg:grid-cols-2">
          {/* Left Column */}
          <div className="space-y-6">
            <div>
              <strong className="mb-2 block text-base text-[#111827]">
                Artificial Intelligence & Data Science
              </strong>
              <p className="text-sm leading-relaxed text-[#52525B]">
                Skilled in data preprocessing, feature engineering, and exploratory data analysis.
                Experienced with Python libraries (Pandas, NumPy, scikit-learn) for structured data,
                numerical computations, and building ML workflows.
              </p>
            </div>

            <div>
              <strong className="mb-2 block text-base text-[#111827]">Machine Learning</strong>
              <p className="text-sm leading-relaxed text-[#52525B]">
                Understanding of supervised and unsupervised learning. Ability to train, evaluate,
                and fine-tune models using scikit-learn with focus on accuracy, precision, recall,
                and F1-score.
              </p>
            </div>
          </div>

          {/* Right Column - Deep Learning moved here */}
          <div className="space-y-6">
            <div>
              <strong className="mb-2 block text-base text-[#111827]">IoT & Automation</strong>
              <p className="text-sm leading-relaxed text-[#52525B]">
                Connecting microcontrollers (ESP32, Arduino) to edge computing hubs (Raspberry Pi).
              </p>
            </div>

            <div>
              <strong className="mb-2 block text-base text-[#111827]">Deep Learning</strong>
              <p className="text-sm leading-relaxed text-[#52525B]">
                Exposure to deep learning basics (ANN, CNN, RNN) and their applications in computer
                vision and natural language processing.
              </p>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 6,
      title: "Full-Stack & Systems Engineering",
      icon: <Layers size={20} />,
      list: "React 19, Next.js, Node/Express, MongoDB, GSAP, Lenis, Stripe/Razorpay",
      tools: [
        "React 19 / Next.js",
        "GSAP & Lenis",
        "Node.js / Express",
        "MongoDB (Mongoose)",
        "Stripe & Razorpay",
        "Icecat API",
        "Nodemailer",
        "Cloudinary"
      ],
      description: (
        <div className="space-y-4 text-left">
          <p>
            <strong className="block text-[#111827]">Performance Optimization & Asset Pipelines</strong>
            Configured programmatic <strong>Cloudinary</strong> image fetch proxies to dynamically optimize, resize, and serve catalog assets in WebP/AVIF format, drastically reducing data footprint and layout shifts (CLS).
          </p>
          <p>
            <strong className="block text-[#111827]">Creative Interactions & Motion Design</strong>
            Advanced sequencing of scroll-driven animations using <strong>GSAP (ScrollTrigger)</strong> and <strong>Framer Motion</strong> synchronized with <strong>Lenis smooth scrolling</strong> (managing frame rendering loops via <code>requestAnimationFrame</code>).
          </p>
          <p>
            <strong className="block text-[#111827]">Modern React Architectures</strong>
            Deep hands-on experience using <strong>React 19 concurrent features</strong>, custom hooks for state sync, code-splitting (Rollup <strong>manualChunks</strong>), and manual history pop scroll restoration.
          </p>
          <p>
            <strong className="block text-[#111827]">Algorithmic Matching & Allocation Systems</strong>
            Designed and implemented an <strong>O(N log N) algorithm</strong> for technician dispatch queues, evaluating service zones, ratings, and response times.
          </p>
          <p>
            <strong className="block text-[#111827]">Third-Party API & Specs Ingestion</strong>
            Automated specs ingestion with the <strong>Icecat API</strong> via GTIN/EAN barcodes to parse product details and map to Mongoose schemas.
          </p>
          <p>
            <strong className="block text-[#111827]">Dual Payment Gateways & Asynchronous Workflows</strong>
            Integrated <strong>Stripe/Razorpay checkouts</strong> with decoupled asynchronous <strong>Nodemailer</strong> mail queues.
          </p>
        </div>
      ),
    }
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring" as const, stiffness: 100, damping: 15 },
    },
  };

  return (
    <Section id="skills" title="Technical Skills" className="mb-0 mt-0 text-center">
      <motion.div
        className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
      >
        {skills.map((skill) => (
          <motion.div
            key={skill.id}
            variants={cardVariants}
            layout
            onMouseEnter={() => setHoveredId(skill.id)}
            onMouseLeave={() => setHoveredId(null)}
            onClick={() => setActiveSkill(skill)}
            whileHover={{
              scale: 1.02,
              zIndex: 50,
              transition: { type: "spring", stiffness: 200, damping: 50 },
            }}
            className={cn(
              "relative flex flex-col h-full rounded-xl border bg-[#FFFFFF]/90 p-6 backdrop-blur-md transition-all duration-300 cursor-pointer select-none",
              hoveredId === skill.id || (activeSkill && activeSkill.id === skill.id)
                ? "border-[#C2410C] shadow-2xl ring-1 ring-[#C2410C]/20"
                : "border-[#E5E7EB] shadow-sm"
            )}
          >
            {/* Eye Icon on Hover */}
            <AnimatePresence>
              {hoveredId === skill.id && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  className="absolute right-4 top-4 text-[#C2410C] bg-[#FFF7ED] p-1.5 rounded-full z-20 shadow-sm"
                >
                  <Eye size={16} />
                </motion.div>
              )}
            </AnimatePresence>

            {/* Icon & Category */}
            <div className="mb-4 flex items-center gap-3">
              <div className="rounded-lg bg-[#FFF7ED] p-2 text-[#C2410C]">{skill.icon}</div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-[#52525B] text-left">
                {skill.title}
              </h3>
            </div>

            {/* Main Skill List */}
            <p className="text-sm font-medium leading-relaxed text-[#111827] text-left">{skill.list}</p>
          </motion.div>
        ))}
      </motion.div>

      {/* Modal Dialog Overlay */}
      <AnimatePresence>
        {activeSkill && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveSkill(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#111827]/60 p-4 backdrop-blur-sm cursor-pointer"
          >
            {/* Modal Box */}
            <motion.div
              initial={{ scale: 0.9, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, y: 20, opacity: 0 }}
              transition={{ type: "spring", duration: 0.5 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl rounded-3xl border border-[#E5E7EB] bg-white p-6 md:p-8 shadow-2xl backdrop-blur-md cursor-default max-h-[85vh] overflow-y-auto"
              data-lenis-prevent
            >
              {/* Close Button */}
              <button
                onClick={() => setActiveSkill(null)}
                className="absolute right-6 top-6 rounded-full p-2 text-[#52525B] hover:bg-[#FAFAF9] hover:text-[#52525B] transition-colors"
                aria-label="Close dialog"
              >
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              {/* Header */}
              <div className="mb-6 flex items-center gap-4">
                <div className="rounded-2xl bg-[#FFF7ED] p-3 text-[#C2410C] shadow-sm flex-shrink-0">
                  {activeSkill.icon}
                </div>
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-[#C2410C] block mb-0.5 text-left">
                    Technical Capability
                  </span>
                  <h3 className="text-xl md:text-2xl font-bold text-[#111827] tracking-tight leading-tight text-left">
                    {activeSkill.title === "Core" ? "Core Programming & Data Science" :
                     activeSkill.title === "Data/DE" ? "Data Engineering & Warehousing" :
                     activeSkill.title === "BI/Apps, GIS" ? "BI, Applications & GIS Analytics" :
                     activeSkill.title === "ML/CV" ? "Computer Vision & Deep Learning" :
                     activeSkill.title === "Domain" ? "IoT, AI & Deep Learning Domains" :
                     activeSkill.title}
                  </h3>
                </div>
              </div>

              {/* Summary / Tech List */}
              <div className="mb-6 border-b border-[#E5E7EB] pb-5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#52525B] mb-2.5 text-left">
                  Applied Technologies & Key Tools
                </h4>
                <div className="flex flex-wrap gap-2 justify-start">
                  {activeSkill.tools.map((tool: string, idx: number) => (
                    <span
                      key={idx}
                      className="rounded-full bg-[#FAFAF9] border border-[#E5E7EB] px-3 py-1 text-xs font-bold uppercase tracking-tight text-[#52525B]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              {/* Detailed Content */}
              <div className="text-[#52525B] text-sm leading-relaxed overflow-y-auto max-h-[45vh] pr-2" data-lenis-prevent>
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#52525B] mb-3 text-left">
                  Engineering Breakdown & Impact
                </h4>
                {activeSkill.description}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  );
};

const LazyVideo = ({
  src,
  className,
  style,
}: {
  src: string;
  className?: string;
  style?: React.CSSProperties;
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true);
          videoRef.current?.play().catch(() => {});
        } else {
          videoRef.current?.pause();
        }
      },
      { threshold: 0.1, rootMargin: "150px" } // Load video slightly before it scrolls into view
    );

    const currentRef = videoRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, []);

  return (
    <video
      ref={videoRef}
      src={shouldLoad ? src : undefined}
      preload="metadata"
      loop
      muted
      playsInline
      className={className}
      style={style}
    />
  );
};

// Projects Component (FULL FIXED CODE - Syntax Cleaned + Video Added)
const Projects = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const projects = [
    {
      title: "Quantum Desk",
      subtitle: "High-Performance E-commerce & Hyper-Local Service Ecosystem",
      date: "May 2026",
      tech: "React 19, Vite, Next.js, Node.js, Express, MongoDB, Redux, Tailwind CSS, Framer Motion, GSAP, Lenis, Shadcn UI",
      description: [
        "A premium, enthusiast-grade hardware marketplace that bridges the gap between hardware sales and physical deployment, pairing tech with automated local setup scheduling.",
        "Algorithmic Technician Matching: Developed an O(N log N) weighted scoring algorithm (TechnicianMatcher) based on Rating (40%), Completion Rate (30%), Speed (20%), and Specialization match (10%).",
        "Dynamic Service Pricing: Custom BundleEngine pricing calculates installation fees dynamically based on complexity thresholds and real-time technician zone availability.",
        "Automated Product Ingestion & Spec Scraper: Built an automated inventory addition system using the Icecat API that parses product details, technical spec groups, and extracts high-resolution images via barcode/EAN scans to dynamically populate the catalog.",
        "Dynamic Image Optimization: intercepting URLs via Cloudinary fetch utility, converting to optimized WebP/AVIF formats with caching to reduce bandwidth.",
        "Asynchronous Order Workflows: payment gateway simulation and asynchronous HTML email dispatching (Nodemailer) for zero API latency.",
        "Cinematic Frontend UX: fluid layout animations, staggered cascades, and custom intro loaders built with Framer Motion, GSAP, and Lenis Scroll."
      ],
      github: "https://github.com/NithishKumar0990/Project_Quantumm_Desk",
      live: "https://quantum-desk-nu.vercel.app/",
      image: "/images/Quantum preview.png"
    },
    {
      title: "Geospatial Analytics Platform",
      subtitle: "Water Resource Management",
      date: "Dec 2025",
      tech: "Python, Streamlit, Plotly, SQL",
      description: [
        "Processed 1.2M+ satellite data points across 108 water bodies to generate seasonal trend insights.",
        "Reduced manual reporting time by 85% (40 hrs/week → 6 hrs/week) using automation and dashboards.",
        "Built an ETL workflow integrating NDVI/SAR indices with temporal analysis.",
      ],
      video: "https://res.cloudinary.com/diqsdku1v/video/upload/v1781521041/78198-565144809_medium_ocnjaq.mp4",
    },
    {
      title: "Object Detection Platform",
      subtitle: "YOLOv8 & Computer Vision",
      date: "Oct 2025",
      tech: "PyTorch, MLOps, CV",
      description: [
        "Built a pipeline over 5,000+ high-resolution images for multi-class detection; achieved 91% mAP.",
        "Designed as a reusable framework for QC automation, inventory monitoring, and visual search.",
        "Implemented real-time object tracking with OpenCV’s DNN module, achieving stable detection across varied lighting and motion conditions.",
      ],
      video: "https://res.cloudinary.com/diqsdku1v/video/upload/v1781521067/objectdet_xdkckq.mp4",
    },
    {
      title: "Autonomous 4WD Robot", // 👈 FIXED: Merged duplicates (AWD/4WD), removed syntax error
      subtitle: "Sensor Fusion & Hardware",
      date: "Nov 2024",
      tech: "Arduino, C++, Python",
      description: [
        "Integrated 5 sensor types (ultrasonic, IR, gyro, accelerometer, camera) for obstacle avoidance.",
        "Built modular code for fast feature additions and hardware scalability.",
        "Designed a scalable communication bus (I²C/SPI/UART) to support additional sensors and actuators without major code refactoring.",
      ],
      video: "https://res.cloudinary.com/diqsdku1v/video/upload/v1781521092/Robot_l1x224.mp4",
    },
  ];

  return (
    <Section id="projects" title="Key Projects">
      <div className="space-y-16">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            initial={isMobile ? { opacity: 1, x: 0 } : {
              opacity: 0,
              x: index % 2 === 0 ? -100 : 100,
            }}
            whileInView={isMobile ? { opacity: 1, x: 0 } : {
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: false,
              amount: isMobile ? 0.01 : 0.65,
            }}
            transition={isMobile ? { duration: 0 } : {
              duration: 0.5,
              ease: "easeOut",
              opacity: { duration: 0.6 },
            }}
            className="group grid grid-cols-1 gap-8 bg-transparent md:grid-cols-12"
          >
            <div className="md:col-span-4">
              <span className="mb-2 block text-xs font-semibold uppercase tracking-widest text-[#C2410C]">
                {project.date}
              </span>
              <h3 className="mb-2 text-2xl font-bold text-[#111827] transition-colors group-hover:text-[#C2410C]">
                {project.title}
              </h3>
              <p className="mb-6 text-lg font-medium text-[#52525B]">{project.subtitle}</p>
              <div className="mb-6 flex flex-wrap gap-2">
                {project.tech.split(",").map((t) => (
                  <span
                    key={t}
                    className="rounded bg-[#FAFAF9] px-2 py-1 text-[10px] font-bold uppercase tracking-tighter text-[#52525B]"
                  >
                    {t.trim()}
                  </span>
                ))}
              </div>
              
              {(project.github || project.live) && (
                <div className="mt-6 flex items-center gap-3.5 text-sm font-semibold">
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="pulse-glow-button flex items-center gap-1.5 rounded-full bg-[#C2410C] px-4 py-2 text-xs font-bold uppercase tracking-wider text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#9A3412] active:translate-y-0 shadow-md shadow-[#C2410C]/20"
                    >
                      <ExternalLink size={14} />
                      Live Demo
                    </a>
                  )}
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 rounded-full border border-[#E5E7EB] bg-white px-4 py-2 text-xs font-semibold text-[#52525B] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#E5E7EB] hover:bg-[#FAFAF9] hover:text-[#111827] hover:shadow-sm"
                    >
                      <GitHubIcon size={14} />
                      Code
                    </a>
                  )}
                </div>
              )}
            </div>

            <div className="flex flex-col gap-6 md:col-span-8 md:gap-8 lg:flex-row">
              {/* DESCRIPTION: Existing UL - Now flex-1 (takes remaining space) */}
              <div className="flex-1">
                <ul className="space-y-4">
                  {project.description.map((point, i) => (
                    <li key={i} className="flex gap-4 text-sm leading-relaxed text-[#52525B]">
                      <div className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full border border-[#C2410C] bg-[#FFF7ED]"></div>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>

              {(project.video || project.image) && (
                <div className="media-section flex-shrink-0 flex justify-center w-full lg:w-auto">
                  {project.video ? (
                    <LazyVideo
                      src={project.video}
                      className="block mx-auto h-[200px] w-[280px] rounded-xl border-2 border-[#E5E7EB] object-cover shadow-lg transition-all hover:shadow-xl md:h-[220px] md:w-[320px] lg:h-[200px] lg:w-[280px] xl:h-[240px] xl:w-[340px]"
                      style={{
                        minWidth: "280px",
                        maxWidth: "340px",
                        aspectRatio: "16/9",
                      }}
                    />
                  ) : (
                    <img
                      src={project.image}
                      alt={project.title}
                      className="block mx-auto h-[200px] w-[280px] rounded-xl border-2 border-[#E5E7EB] object-cover shadow-lg transition-all hover:shadow-xl md:h-[220px] md:w-[320px] lg:h-[200px] lg:w-[280px] xl:h-[240px] xl:w-[340px]"
                      style={{
                        minWidth: "280px",
                        maxWidth: "340px",
                        aspectRatio: "16/9",
                      }}
                    />
                  )}
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
};

// Experience Component

const Experience = () => (
  <Section
    id="experience"
    title="Internships & Training"
    className="relative bg-transparent px-10 py-20"
  >
    <div className="space-y-8">
      {/* ================= CARD 1 ================= */}
      <motion.div
        className="group relative"
        initial={{ y: 0 }}
        whileHover={{ y: -10 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        {/* ========== CARD ========== */}
        <div className="duration-800 relative overflow-hidden rounded-3xl border border-[#E5E7EB] bg-white shadow-sm transition-all group-hover:shadow-lg">
          {/* ========== RIGHT INSIDE GRADIENT ENTRY ========== */}
          <div className="duration-900 pointer-events-none absolute inset-y-0 left-0 z-0 w-[85%] -translate-x-10 opacity-0 transition-all ease-out group-hover:translate-x-0 group-hover:opacity-100">
            {/* main gradient wash from right */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#FFF7ED]/90 via-[#FAFAF9]/80 to-transparent" />

            {/* soft blue blob */}
            <div className="absolute left-0 top-0 h-72 w-80 rounded-full bg-[#C2410C]/10 blur-3xl" />

            {/* soft cyan blob */}
            <div className="w-70 absolute bottom-0 left-20 h-56 rounded-full bg-[#F59E0B]/10 blur-3xl" />
          </div>

          {/* 
  ========== OPTIONAL FULL-CARD LIGHT WASH ==========
  <div
    className="
      pointer-events-none absolute inset-0 z-0
      opacity-0 group-hover:opacity-100
      transition-opacity duration-700
      bg-gradient-to-r from-[#FFF7ED]/70 via-[#FAFAF9]/40 to-transparent
    "
  />
*/}

          {/* ========== GIF LAYER ========== */}
          <img
            src="/images/Video.gif"
            alt=""
            className="pointer-events-none absolute bottom-4 right-4 z-[1] h-[80%] w-auto max-w-[90%] translate-x-24 object-contain opacity-0 mix-blend-multiply transition-all duration-700 ease-out group-hover:translate-x-5 group-hover:opacity-100"
          />

          {/* ========== TEXT SAFETY FADE ========== */}
          <div className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-l from-white via-white/20 to-transparent" />

          {/* ========== CONTENT ========== */}
          <div className="relative z-10 p-8">
            {/* Header */}
            <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
              <div>
                <h3 className="text-lg font-bold text-[#111827]">Web-Developer Trainee</h3>
                <p className="text-sm font-semibold uppercase tracking-wider text-[#C2410C]">
                  ICEICO TECHNOLOGIES PVT LTD
                </p>
              </div>
              <span className="bg-[#FAFAF9] rounded-full px-3 py-1 text-xs font-bold uppercase tracking-tighter text-[#52525B]">
                April 2026 - Till Date | Nagpur
              </span>
            </div>

            {/* SUMMARY */}
            <ul className="space-y-3">
              <li className="flex gap-4 text-sm leading-relaxed text-[#52525B]">
                Developed a decoupled full-stack application using Laravel and React.js, ensuring
                high performance and a modern user interface through RESTful API integration.
              </li>
            </ul>

            {/* DETAILED VIEW */}
            <div className="max-h-0 overflow-hidden opacity-0 transition-all duration-300 group-hover:max-h-96 group-hover:opacity-100">
              <ul className="mt-3 space-y-3">
                <li className="flex gap-4 text-sm leading-relaxed text-[#52525B]">
                  <ChevronRight size={16} className="mt-0.5 flex-shrink-0 text-[#C2410C]" />
                  <p>
                    Architected relational database schemas using Laravel Migrations and Eloquent
                    ORM, maintaining data integrity and efficient query performance for complex data
                    sets.
                  </p>
                </li>
                <li className="flex gap-4 text-sm leading-relaxed text-[#52525B]">
                  <ChevronRight size={16} className="mt-0.5 flex-shrink-0 text-[#C2410C]" />
                  <p>
                    Optimized local development workflows by migrating legacy XAMPP environments to
                    Laravel Herd, leveraging isolated PHP binaries to streamline environment
                    management and site speed.
                  </p>
                </li>
                <li className="flex gap-4 text-sm leading-relaxed text-[#52525B]">
                  <ChevronRight size={16} className="mt-0.5 flex-shrink-0 text-[#C2410C]" />
                  <p>
                    Implemented secure backend logic including custom Request Validation and
                    Middleware, ensuring that all incoming data from the React frontend is sanitized
                    and secure.
                  </p>
                </li>
                <li className="flex gap-4 text-sm leading-relaxed text-[#52525B]">
                  <ChevronRight size={16} className="mt-0.5 flex-shrink-0 text-[#C2410C]" />
                  <p>
                    Configured automated mail services and SMTP protocols to handle real-time user
                    communications, focusing on reliable delivery and backend troubleshooting.
                  </p>
                </li>
                <li className="flex gap-4 text-sm leading-relaxed text-[#52525B]">
                  <ChevronRight size={16} className="mt-0.5 flex-shrink-0 text-[#C2410C]" />
                  <p>
                    Adopted clean-code principles within the MVC architecture, writing modular,
                    reusable code to ensure the long-term scalability of the application.
                  </p>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </motion.div>

      {/* ================= CARD 2 ================= */}
      <motion.div
        className="group relative"
        initial={{ y: 0 }}
        whileHover={{ y: -10 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
      >
        {/* ========== CARD ========== */}
        <div className="duration-800 relative overflow-hidden rounded-3xl border border-[#E5E7EB] bg-white shadow-sm transition-all group-hover:shadow-lg">
          {/* ========== RIGHT INSIDE GRADIENT ENTRY ========== */}
          <div className="duration-900 pointer-events-none absolute inset-y-0 left-0 z-0 w-[85%] -translate-x-10 opacity-0 transition-all ease-out group-hover:translate-x-0 group-hover:opacity-100">
            {/* main gradient wash from right */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#FFF7ED]/90 via-[#FAFAF9]/80 to-transparent" />

            {/* soft blue blob */}
            <div className="absolute left-0 top-0 h-72 w-80 rounded-full bg-[#C2410C]/10 blur-3xl" />

            {/* soft cyan blob */}
            <div className="w-70 absolute bottom-0 left-20 h-56 rounded-full bg-[#F59E0B]/10 blur-3xl" />
          </div>

          {/* 
  ========== OPTIONAL FULL-CARD LIGHT WASH ==========
  <div
    className="
      pointer-events-none absolute inset-0 z-0
      opacity-0 group-hover:opacity-100
      transition-opacity duration-700
      bg-gradient-to-r from-[#FFF7ED]/70 via-[#FAFAF9]/40 to-transparent
    "
  />
*/}

          {/* ========== GIF LAYER ========== */}
          <img
            src="/images/Video Project 2.gif"
            alt=""
            className="opacity-1 pointer-events-none absolute bottom-4 right-4 z-[1] h-[80%] w-auto max-w-[45%] translate-x-24 border-0 object-contain outline-none ring-0 transition-all duration-700 ease-out group-hover:translate-x-0 group-hover:opacity-50"
          />

          {/* ========== CONTENT ========== */}
          <div className="relative z-10 p-8">
            {/* Header */}
            <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
              <div>
                <h3 className="text-lg font-bold text-[#111827]">
                  Senior Technical Supervisor & Training Specialist
                </h3>
                <p className="text-sm font-semibold uppercase tracking-wider text-[#C2410C]">
                  Vellora Smart Kid (EduTech)
                </p>
              </div>
              <span className="bg-[#FAFAF9] rounded-full px-3 py-1 text-xs font-bold uppercase tracking-tighter text-[#52525B]">
                Jul 2024 – May 2025 | Madurai
              </span>
            </div>

            {/* SUMMARY */}
            <ul className="space-y-3">
              <li className="flex gap-4 text-sm leading-relaxed text-[#52525B]">
                Trained 50+ students and educators in STEM and data-driven problem solving,
                enhancing technical literacy and confidence.
              </li>
            </ul>

            {/* DETAILED VIEW */}
            <div className="max-h-0 overflow-hidden opacity-0 transition-all duration-300 group-hover:max-h-96 group-hover:opacity-100">
              <ul className="mt-3 space-y-3">
                <li className="flex gap-4 text-sm leading-relaxed text-[#52525B]">
                  <ChevronRight size={16} className="mt-0.5 flex-shrink-0 text-[#C2410C]" />
                  <p>
                    Executed 15+ IoT projects using Arduino and related hardware, showcasing
                    practical applications of automation, sensors, and robotics.
                  </p>
                </li>
                <li className="flex gap-4 text-sm leading-relaxed text-[#52525B]">
                  <ChevronRight size={16} className="mt-0.5 flex-shrink-0 text-[#C2410C]" />
                  <p>
                    Conducted IoT/STEM workshops in 10+ schools, introducing students to future
                    innovations in education technology and hands-on problem solving.
                  </p>
                </li>
                <li className="flex gap-4 text-sm leading-relaxed text-[#52525B]">
                  <ChevronRight size={16} className="mt-0.5 flex-shrink-0 text-[#C2410C]" />
                  <p>
                    Developed troubleshooting documentation and IoT learning modules, enabling
                    sustainable knowledge transfer and smoother adoption of new technologies.
                  </p>
                </li>
                <li className="flex gap-4 text-sm leading-relaxed text-[#52525B]">
                  <ChevronRight size={16} className="mt-0.5 flex-shrink-0 text-[#C2410C]" />
                  <p>
                    Advocated for future-ready innovations in school education, bridging the gap
                    between classroom theory and real-world technology applications.
                  </p>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </motion.div>

      <motion.div
        className="group relative"
        initial={{ y: 0 }}
        whileHover={{ y: -10 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
      >
        {/* ========== CARD ========== */}
        <div className="duration-800 relative overflow-hidden rounded-3xl border border-[#E5E7EB] bg-white shadow-sm transition-all group-hover:shadow-lg">
          {/* ========== RIGHT INSIDE GRADIENT ENTRY ========== */}
          <div className="duration-900 pointer-events-none absolute inset-y-0 left-0 z-0 w-[85%] -translate-x-10 opacity-0 transition-all ease-out group-hover:translate-x-0 group-hover:opacity-100">
            {/* main gradient wash from right */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#FFF7ED]/90 via-[#FAFAF9]/80 to-transparent" />

            {/* soft blue blob */}
            <div className="absolute left-0 top-0 h-72 w-80 rounded-full bg-[#C2410C]/10 blur-3xl" />

            {/* soft cyan blob */}
            <div className="w-70 absolute bottom-0 left-20 h-56 rounded-full bg-[#F59E0B]/10 blur-3xl" />
          </div>

          {/* ========== OPTIONAL FULL-CARD LIGHT WASH ========== */}
          <div className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-r from-[#FFF7ED]/70 via-[#FAFAF9]/40 to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100" />

          {/* ========== GIF LAYER ========== */}
          <img
            src="/images/Video Project 3.gif"
            alt=""
            className="pointer-events-none absolute bottom-4 right-4 z-[1] h-[80%] w-auto max-w-[45%] translate-x-24 object-contain opacity-0 transition-all duration-700 ease-out group-hover:translate-x-0 group-hover:opacity-50"
          />

          {/* ========== TEXT SAFETY FADE ========== */}
          {/* <div className="absolute inset-0 z-[2] pointer-events-none bg-gradient-to-l from-white via-white/70 to-transparent" /> */}

          {/* ========== CONTENT ========== */}
          <div className="relative z-10 p-8">
            {/* Header */}
            <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
              <div>
                <h3 className="text-lg font-bold text-[#111827]">
                  Computer Vision & Image Processing Intern
                </h3>
                <p className="text-sm font-semibold uppercase tracking-wider text-[#C2410C]">
                  Zetspire Technologies
                </p>
              </div>
              <span className="bg-[#FAFAF9] rounded-full px-3 py-1 text-xs font-bold uppercase tracking-tighter text-[#52525B]">
                5-days Program - (2023) | Madurai
              </span>
            </div>

            {/* SUMMARY */}
            <ul className="space-y-3">
              <li className="flex gap-4 text-sm leading-relaxed text-[#52525B]">
                Implemented object detection pipelines using Python and OpenCV, applying Canny edge
                filtering and contour analysis to identify and classify visual features with
                precision.
              </li>
            </ul>

            {/* DETAILED VIEW */}
            <div className="max-h-0 overflow-hidden opacity-0 transition-all duration-300 group-hover:max-h-96 group-hover:opacity-100">
              <ul className="mt-3 space-y-3">
                <li className="flex gap-4 text-sm leading-relaxed text-[#52525B]">
                  <ChevronRight size={16} className="mt-0.5 flex-shrink-0 text-[#C2410C]" />
                  <p>
                    Developed a real-time object tracking system using OpenCV’s DNN module,
                    achieving stable detection across varied lighting and motion conditions.
                  </p>
                </li>
                <li className="flex gap-4 text-sm leading-relaxed text-[#52525B]">
                  <ChevronRight size={16} className="mt-0.5 flex-shrink-0 text-[#C2410C]" />
                  <p>
                    Executed 5+ IoT projects using Arduino and related hardware, showcasing
                    practical applications of automation, sensors, and robotics.
                  </p>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  </Section>
);

// Education Component

const Education = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  return (
    <Section id="education" title="Education">
      <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-2">
        {/* --- LEFT COLUMN: B.Tech Card (Slides from LEFT) --- */}
        <motion.div
          initial={isMobile ? { opacity: 1, x: 0 } : { opacity: 0, x: -80 }}
          whileInView={isMobile ? { opacity: 1, x: 0 } : { opacity: 1, x: 0 }}
          viewport={{ once: false, amount: isMobile ? 0.01 : 0.75 }}
          transition={isMobile ? { duration: 0 } : { duration: 1, ease: "easeOut" }}
          className="group relative overflow-hidden rounded-3xl bg-[#111827] p-8 text-white"
        >
          <div className="absolute right-0 top-0 p-8 opacity-10 transition-transform duration-300 group-hover:scale-110">
            <Code2 size={120} />
          </div>
          <h3 className="mb-1 text-xs font-bold uppercase tracking-widest text-[#C2410C]">
            B.Tech - Artificial Intelligence & Data Science
          </h3>
          <p className="mb-1 text-xl font-bold">Sethu Institute of Technology</p>
          <p className="mb-6 text-sm opacity-60"> Tamil Nadu | 2021 – 2025</p>
          <div className="flex items-center gap-3">
            <div className="rounded-full bg-[#FFFFFF]/90 px-4 py-1.5 text-sm font-bold backdrop-blur-md">
              CGPA: 8.0/10
            </div>
          </div>
        </motion.div>

        {/* --- RIGHT COLUMN: School Info (Slides from RIGHT) --- */}
        <motion.div
          initial={isMobile ? { opacity: 1, x: 0 } : { opacity: 0, x: 80 }}
          whileInView={isMobile ? { opacity: 1, x: 0 } : { opacity: 1, x: 0 }}
          viewport={{ once: false, amount: isMobile ? 0.01 : 0.75 }}
          transition={isMobile ? { duration: 0 } : { duration: 1, ease: "easeOut" }}
          className="flex flex-col justify-center space-y-8 rounded-3xl border border-[#E5E7EB] bg-[#FAFAF9] p-3 shadow-sm backdrop-blur-md"
        >
          {/* HSC */}
          <div className="flex gap-4">
            <div className="h-auto w-1 rounded-full bg-[#FAFAF9]"></div>
            <div>
              <h3 className="mb-1 text-xs font-bold uppercase tracking-widest text-[#52525B]">
                HSC - 84%
              </h3>
              <p className="text-base font-bold text-[#111827]">
                C.S. Ramachary Memorial Matriculation & hr.sec School
              </p>
              <p className="text-xs text-[#52525B]">Madurai | 2021</p>
            </div>
          </div>

          {/* SSLC */}
          <div className="flex gap-4">
            <div className="h-auto w-1 rounded-full bg-[#E5E7EB]"></div>
            <div>
              <h3 className="mb-1 text-xs font-bold uppercase tracking-widest text-[#52525B]">
                SSLC - 80.2%
              </h3>
              <p className="text-base font-bold text-[#111827]">Linga Matriculation School</p>
              <p className="text-xs text-[#52525B]"> Madurai | 2019</p>
            </div>
          </div>
        </motion.div>
      </div>
    </Section>
  );
};

// Publication & Languages Component
const Publication = () => (
  <section className="relative bg-transparent px-4 py-16 sm:px-6 lg:px-8 mx-auto max-w-5xl">
    <div className="mx-auto w-full">
      <div className="mb-24 grid grid-cols-1 gap-16 md:grid-cols-2">
        {/* Publication */}
        <div>
          <div className="mb-8 flex items-center gap-3 text-[#52525B]">
            <BookOpen size={20} className="text-[#C2410C]" />
            <h3 className="text-lg font-bold tracking-tight">Publication</h3>
          </div>
          <a
            href="https://matjournals.net/engineering/index.php/JoCNSDC/article/view/361"
            target="_blank"
            className="hover:animate-shake group block rounded-3xl border border-[#E5E7EB] bg-[#FAFAF9] p-8 backdrop-blur-md transition-all hover:bg-[#FFFFFF]/90"
          >
            <p className="mb-3 text-base font-bold text-[#111827] transition-colors group-hover:text-[#C2410C]">
              Journal of Cryptography and Network Security (2024)
            </p>
            <div className="flex items-center gap-2 text-sm font-medium text-[#52525B]">
              <Globe size={14} />
              matjournals.net/engineering/JoCNSDC/361
              <ExternalLink
                size={14}
                className="ml-1 opacity-0 transition-opacity group-hover:opacity-100"
              />
            </div>
          </a>
        </div>

        {/* Languages */}
        <div>
          <div className="mb-8 flex items-center gap-3 text-[#111827]">
            <Globe size={20} className="text-[#C2410C]" />
            <h3 className="text-lg font-bold tracking-tight">Languages</h3>
          </div>
          <div className="flex flex-wrap gap-4">
            {[
              { lang: "English", level: "Fluent" },
              { lang: "Tamil", level: "Native" },
              { lang: "Kannada", level: "Conversational" },
            ].map((l, i) => (
              <div
                key={i}
                className="rounded-2xl border border-[#E5E7EB] bg-[#FAFAF9] px-6 py-4 backdrop-blur-md"
              >
                <p className="mb-2 text-base font-bold leading-none text-[#111827]">{l.lang}</p>
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#52525B]">
                  {l.level}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);

//footer
const Footer = () => (
  <footer className="relative mt-24 px-3 pb-12 bg-transparent sm:px-5 lg:px-6">
    <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#FAFAF9] via-[#FAFAF9]/90 to-[#FFFFFF]" />
    <div className="group mx-auto max-w-screen-2xl overflow-hidden rounded-3xl border border-[#E5E7EB] bg-[#FFFFFF]/90 shadow-[0_20px_60px_rgba(148,163,184,0.18)] backdrop-blur-2xl">
      {/* 🎯 GIF — Appears when footer scrolls into view */}
      <motion.img
        src="/images/Footer.gif"
        alt="Footer Illustration"
        initial={{ opacity: 0, y: 60, x: 30 }}
        whileInView={{ opacity: 0.9, y: 0, x: 0 }}
        transition={{ duration: 1.0, ease: "easeOut" }}
        viewport={{ once: false, amount: 0.5 }}
        className="hidden lg:block bottom-[4.5rem] right-[1.5rem] pointer-events-none absolute z-[1] h-[75%] w-auto max-w-[38%] object-contain object-right-bottom mix-blend-darken"
      />
      {/* subtle gradient top border */}
      <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#C2410C]/50 to-[#C2410C]" />

      {/* --- THE UNTOUCHED TOP PART --- */}
      <div className="px-6 py-10 sm:px-10 sm:py-12 md:px-16 md:py-16">
        {/* Left Side (This part is exactly as you provided) */}
        <div className="max-w-2xl">
          <div className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full border border-[#E5E7EB] bg-gradient-to-r from-[#FFF7ED] via-[#FAFAF9] to-[#FFF7ED] px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#C2410C] shadow-md backdrop-blur-md">
            <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-1000 group-hover:translate-x-full" />
            <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-gradient-to-r bg-[#C2410C]" />
            Available for opportunities
          </div>

          <div className="mt-3">
            <h3 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight text-[#111827]">
              Let’s build something impactful together.
            </h3>
            <div className="mt-3 h-1 w-24 rounded-full bg-gradient-to-r from-[#C2410C] via-[#EA580C] to-[#111827]" />
          </div>

          <p className="mt-5 max-w-2xl text-base leading-8 text-[#52525B] md:text-lg">
            Interested in AI, data-driven systems, or full-stack product development? I’m open to
            internships, collaborations, and challenging roles where I can contribute, learn, and
            grow.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="mailto:nithishkumarl168@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-[#111827] px-5 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#C2410C]"
            >
              Contact Me
            </a>
            <a
              href="/images/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-[#E5E7EB] bg-[#FFFFFF]/90 px-5 py-2.5 text-sm font-semibold text-[#52525B] transition-all duration-300 hover:-translate-y-0.5 hover:bg-white"
            >
              View Resume
            </a>
             <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                const lenis = (window as unknown as { lenis?: { scrollTo: (t: number) => void } | null }).lenis;
                if (lenis) {
                  lenis.scrollTo(0);
                } else {
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }
              }}
              className="rounded-full border border-[#E5E7EB] bg-[#FFFFFF]/80 px-5 py-2.5 text-sm font-semibold text-[#52525B] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#FFFFFF]/90"
            >
              Back to Top ↑
            </a>
          </div>
        </div>
      </div>
      {/* --- END OF UNTOUCHED PART --- */}

      {/* --- THE NEW, CONSOLIDATED BOTTOM SECTION --- */}
      <div className="border-t border-[#E5E7EB] px-8 py-6 md:px-10">
        <div className="flex flex-col-reverse items-center justify-between gap-6 md:flex-row md:items-center">
          {/* Copyright */}
          <p className="text-sm text-[#52525B] text-center md:text-left">© {new Date().getFullYear()} Nithish Kumar L</p>

          {/* All Links Grouped */}
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-4 md:justify-start">
            <a
              href="tel:+916382417367"
              className="text-sm font-medium text-[#52525B] hover:text-[#C2410C]"
            >
              +91 6382417367
            </a>
            <a
              href="https://github.com/Nithishkumar0990"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-[#52525B] hover:text-[#C2410C]"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/nithish-kumar-l-04a998372/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-[#52525B] hover:text-[#C2410C]"
            >
              LinkedIn
            </a>
            <p className="text-xs uppercase tracking-[0.2em] text-[#52525B] text-center md:text-left">
              AI • Data Science • Full Stack
            </p>
          </div>
        </div>
      </div>
      {/* --- END OF NEW BOTTOM SECTION --- */}
    </div>
  </footer>
);
export default function App() {
  return (
    <SmoothScroll>
      <ScrollToTopOnRouteChange />
      <div id="main-scroll-container" className="h-screen w-full overflow-x-hidden">
        <div id="main-content-wrapper" className="min-h-full w-full">
          <Routes>
            {/* ✅ YOUR ORIGINAL HOME PAGE */}
            <Route
              path="/"
              element={
                <div id="top" className="min-h-screen bg-transparent font-sans text-[#111827] antialiased selection:bg-[#C2410C]/15 selection:text-[#111827]">
                  <DotMatrixBackground {...dotMatrixConfig} />
                  <Navbar /> {/* 👈 YOUR ORIGINAL HEADER IS BACK */}
                  <div className="relative z-10">
                    <main className="mx-auto max-w-screen-2xl w-full px-3 sm:px-5 lg:px-6">
                      <Hero />
                      {/* ... Your Profile Section ... */}
                      <Skills />
                      <Projects />
                      <Experience />

                      <Education />
                    </main>
                    <Publication />
                    <ContactForm />
                    <Footer />
                  </div>
                </div>
              }
            />

            {/* ✅ NEW BLOG LIST PAGE */}
            <Route
              path="/blog"
              element={
                <div id="top" className="relative flex flex-col min-h-screen bg-transparent font-sans text-[#111827] antialiased selection:bg-[#C2410C]/15 selection:text-[#111827]">
                  {/* Background sits behind everything */}
                  <DotMatrixBackground {...dotMatrixConfig} />
                  <Navbar /> {/* 👈 stays above background */}
                  <main className="relative z-10 flex-grow flex-1 w-full mx-auto max-w-screen-2xl rounded-lg bg-[#FFFFFF]/90 px-3 pt-24 shadow-md sm:px-5 lg:px-6">
                    <PageTransition>
                      <BlogList />
                    </PageTransition>
                  </main>
                  <div className="relative z-10">
                    <Footer />
                  </div>
                </div>
              }
            />

            {/* ✅ NEW SINGLE BLOG POST PAGE */}
            <Route
              path="/blog/:slug"
              element={
                <div id="top" className="relative flex flex-col min-h-screen bg-transparent font-sans text-[#111827] antialiased selection:bg-[#C2410C]/15 selection:text-[#111827]">
                  <DotMatrixBackground {...dotMatrixConfig} />
                  <Navbar /> {/* 👈 YOUR ORIGINAL HEADER */}
                  <main className="relative z-10 flex-grow flex-1 w-full mx-auto max-w-screen-2xl rounded-lg bg-transparent px-3 pt-24 shadow-md sm:px-5 lg:px-6">
                    <BlogPost />
                  </main>
                  <div className="relative z-10">
                    <Footer />
                  </div>
                </div>
              }
            />

            <Route
              path="/contact"
              element={
                <div id="top" className="relative flex flex-col min-h-screen bg-transparent font-sans text-[#111827] antialiased">
                  <DotMatrixBackground {...dotMatrixConfig} />
                  <Navbar />
                  <main className="relative z-10 mx-auto w-full max-w-screen-2xl flex-grow flex-1 px-3 pt-24 sm:px-5 lg:px-6">
                    <PageTransition1>
                      <ContactForm />
                    </PageTransition1>
                  </main>
                  <div className="relative z-10">
                    <Footer />
                  </div>
                </div>
              }
            />
          </Routes>
        </div>
      </div>
    </SmoothScroll>
  );
}
