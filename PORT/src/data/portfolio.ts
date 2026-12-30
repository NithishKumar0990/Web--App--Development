export type NavItem = {
  label: string;
  href: string;
  sectionId?: string;
};

export type SkillDetail = {
  heading: string;
  body: string;
};

export type SkillItem = {
  id: string;
  title: string;
  fullTitle: string;
  summary: string;
  tools: string[];
  details: SkillDetail[];
};

export type ProjectCategory = "All" | "AI & ML" | "Full-Stack" | "IoT & CV";

export type ProjectItem = {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  category: Exclude<ProjectCategory, "All">;
  tech: string[];
  description: string[];
  github?: string;
  live?: string;
  image?: string;
  video?: string;
  weights?: { label: string; value: number }[];
};

export type ExperienceItem = {
  id: string;
  role: string;
  organization: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
};

export const PROFILE = {
  name: "Nithish Kumar L",
  eyebrow: "Artificial Intelligence & Software Engineering",
  headline: "Engineering Intelligence",
  subheadline: "Architecting Systems",
  intro:
    "I hold a B.Tech in Artificial Intelligence & Data Science, but my professional identity is defined by a deliberate duality.",
  pillars: [
    {
      title: "Data Science Engineering",
      description:
        "Architecting scalable ETL pipelines in Python, modeling complex relationships in SQL, and deploying machine learning systems that automate decision-making at scale. My discipline lives in statistical modeling, feature engineering, and cloud-native compute environments.",
    },
    {
      title: "Software Architecture",
      description:
        "Engineering Laravel backends with robust API gateways, building React-driven interfaces, and maintaining production systems with enterprise-grade discipline. My craft lives in service containers, queue workers, Eloquent ORM, and CI/CD pipelines.",
    },
  ],
  location: "Madurai, Tamil Nadu, India",
  email: "nithishkumarl168@gmail.com",
  phone: "+91 6382417367",
  phoneHref: "tel:+916382417367",
  github: "https://github.com/Nithishkumar0990",
  linkedin: "https://www.linkedin.com/in/nithish-kumar-l-profile-welcome/",
  resumePath: "/images/resume.pdf",
  heroImage:
    "https://res.cloudinary.com/diqsdku1v/image/upload/f_auto,q_auto,w_800/v1781510851/image_1_ewnf3p.png",
  footerCopy:
    "Interested in AI, data-driven systems, or full-stack product development? I’m open to internships, collaborations, and challenging roles where I can contribute, learn, and grow.",
};

export const NAV_ITEMS: NavItem[] = [
  { label: "Skills", href: "/#skills", sectionId: "skills" },
  { label: "Projects", href: "/#projects", sectionId: "projects" },
  { label: "Experience", href: "/#experience", sectionId: "experience" },
  { label: "Education", href: "/#education", sectionId: "education" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export const SKILLS: SkillItem[] = [
  {
    id: "core",
    title: "Core",
    fullTitle: "Core Programming & Data Science",
    summary: "Python (Pandas, NumPy, scikit-learn), SQL (MySQL)",
    tools: ["Python", "Pandas", "NumPy", "Scikit-Learn", "SQL", "MySQL"],
    details: [
      {
        heading: "Pandas & NumPy",
        body: "Data manipulation, numerical computing, and efficient handling of large datasets.",
      },
      {
        heading: "Scikit-learn",
        body: "Building, training, and evaluating machine learning models for real-world tasks.",
      },
      {
        heading: "SQL (MySQL)",
        body: "Database Design & Queries — Creating schemas and writing optimized SQL.",
      },
      {
        heading: "Integration",
        body: "Connecting MySQL with applications for seamless data storage and retrieval.",
      },
    ],
  },
  {
    id: "data-de",
    title: "Data / DE",
    fullTitle: "Data Engineering & Warehousing",
    summary: "Airflow, dbt, Snowflake, Spark/PySpark",
    tools: ["Apache Airflow", "dbt", "Snowflake", "Spark", "PySpark"],
    details: [
      {
        heading: "Airflow",
        body: "Workflow orchestration; scheduling and automating complex data pipelines.",
      },
      {
        heading: "dbt",
        body: "SQL-based data transformation; building modular, version-controlled analytics workflows.",
      },
      {
        heading: "Snowflake",
        body: "Cloud data warehouse; scalable storage, fast querying, and secure data sharing.",
      },
      {
        heading: "Spark / PySpark",
        body: "Distributed big-data processing; handling large datasets with parallel computation.",
      },
    ],
  },
  {
    id: "bi-gis",
    title: "BI / Apps, GIS",
    fullTitle: "BI, Applications & GIS Analytics",
    summary: "Power BI, Streamlit, GIS & Spatial Analytics",
    tools: ["Power BI", "Streamlit", "QGIS Map Rendering", "Spatial Queries"],
    details: [
      {
        heading: "Power BI",
        body: "Designing enterprise-grade interactive dashboards and automated visual reporting.",
      },
      {
        heading: "Streamlit",
        body: "Rapidly prototyping data applications and web interfaces directly from Python scripts.",
      },
      {
        heading: "GIS & Spatial Analytics",
        body: "Processing coordinate-based data and generating QGIS mapping solutions.",
      },
    ],
  },
  {
    id: "ml-cv",
    title: "ML / CV",
    fullTitle: "Computer Vision & Deep Learning",
    summary: "CNN, YOLO, OpenCV, NLP basics",
    tools: ["CNN / RNN Models", "YOLOv8", "OpenCV DNN", "NLP Preprocessing"],
    details: [
      {
        heading: "Computer Vision (CNN / YOLO)",
        body: "Implementing deep learning models for real-time object detection and classification.",
      },
      {
        heading: "Image Processing (OpenCV)",
        body: "Feature extraction, image manipulation, and visual data filtering.",
      },
      {
        heading: "NLP Basics",
        body: "Text preprocessing, sentiment scoring, and tokenization techniques.",
      },
    ],
  },
  {
    id: "domain",
    title: "Domain",
    fullTitle: "IoT, AI & Deep Learning Domains",
    summary: "AI & DS, Machine Learning, IoT/Robotics",
    tools: ["AI & DS", "Machine Learning", "IoT", "Automation", "Deep Learning"],
    details: [
      {
        heading: "Artificial Intelligence & Data Science",
        body: "Skilled in data preprocessing, feature engineering, and exploratory data analysis. Experienced with Python libraries (Pandas, NumPy, scikit-learn) for structured data, numerical computations, and building ML workflows.",
      },
      {
        heading: "Machine Learning",
        body: "Understanding of supervised and unsupervised learning. Ability to train, evaluate, and fine-tune models using scikit-learn with focus on accuracy, precision, recall, and F1-score.",
      },
      {
        heading: "IoT & Automation",
        body: "Connecting microcontrollers (ESP32, Arduino) to edge computing hubs (Raspberry Pi).",
      },
      {
        heading: "Deep Learning",
        body: "Exposure to deep learning basics (ANN, CNN, RNN) and their applications in computer vision and natural language processing.",
      },
    ],
  },
  {
    id: "fullstack",
    title: "Full-Stack & Systems",
    fullTitle: "Full-Stack & Systems Engineering",
    summary: "React 19, Next.js, Node/Express, MongoDB, GSAP, Lenis, Stripe/Razorpay",
    tools: [
      "React 19 / Next.js",
      "GSAP & Lenis",
      "Node.js / Express",
      "MongoDB (Mongoose)",
      "Stripe & Razorpay",
      "Icecat API",
      "Nodemailer",
      "Cloudinary",
    ],
    details: [
      {
        heading: "Performance Optimization & Asset Pipelines",
        body: "Configured programmatic Cloudinary image fetch proxies to dynamically optimize, resize, and serve catalog assets in WebP/AVIF format, drastically reducing data footprint and layout shifts (CLS).",
      },
      {
        heading: "Creative Interactions & Motion Design",
        body: "Sequencing scroll-driven animations using GSAP (ScrollTrigger) and Framer Motion synchronized with Lenis smooth scrolling via requestAnimationFrame.",
      },
      {
        heading: "Modern React Architectures",
        body: "Hands-on experience using React 19 concurrent features, custom hooks for state sync, code-splitting (Rollup manualChunks), and manual history pop scroll restoration.",
      },
      {
        heading: "Algorithmic Matching & Allocation Systems",
        body: "Designed and implemented an O(N log N) algorithm for technician dispatch queues, evaluating service zones, ratings, and response times.",
      },
      {
        heading: "Third-Party API & Specs Ingestion",
        body: "Automated specs ingestion with the Icecat API via GTIN/EAN barcodes to parse product details and map to Mongoose schemas.",
      },
      {
        heading: "Dual Payment Gateways & Asynchronous Workflows",
        body: "Integrated Stripe/Razorpay checkouts with decoupled asynchronous Nodemailer mail queues.",
      },
    ],
  },
];

// Projects preserved verbatim per owner PORT-02 Q3 decision
export const PROJECTS: ProjectItem[] = [
  {
    id: "quantum-desk",
    title: "Quantum Desk",
    subtitle: "High-Performance E-commerce & Hyper-Local Service Ecosystem",
    date: "May 2026",
    category: "Full-Stack",
    tech: [
      "React 19",
      "Vite",
      "Next.js",
      "Node.js",
      "Express",
      "MongoDB",
      "Redux",
      "Tailwind CSS",
      "Framer Motion",
      "GSAP",
      "Lenis",
      "Shadcn UI",
    ],
    description: [
      "A premium, enthusiast-grade hardware marketplace that bridges the gap between hardware sales and physical deployment, pairing tech with automated local setup scheduling.",
      "Algorithmic Technician Matching: Developed an O(N log N) weighted scoring algorithm (TechnicianMatcher) based on Rating (40%), Completion Rate (30%), Speed (20%), and Specialization match (10%).",
      "Dynamic Service Pricing: Custom BundleEngine pricing calculates installation fees dynamically based on complexity thresholds and real-time technician zone availability.",
      "Automated Product Ingestion & Spec Scraper: Built an automated inventory addition system using the Icecat API that parses product details, technical spec groups, and extracts high-resolution images via barcode/EAN scans to dynamically populate the catalog.",
      "Dynamic Image Optimization: intercepting URLs via Cloudinary fetch utility, converting to optimized WebP/AVIF formats with caching to reduce bandwidth.",
      "Asynchronous Order Workflows: payment gateway simulation and asynchronous HTML email dispatching (Nodemailer) for zero API latency.",
      "Cinematic Frontend UX: fluid layout animations, staggered cascades, and custom intro loaders built with Framer Motion, GSAP, and Lenis Scroll.",
    ],
    weights: [
      { label: "Rating", value: 40 },
      { label: "Completion", value: 30 },
      { label: "Speed", value: 20 },
      { label: "Specialization", value: 10 },
    ],
    github: "https://github.com/NithishKumar0990/Project_Quantumm_Desk",
    live: "https://quantum-desk-nu.vercel.app/",
    image: "/images/Quantum preview.png",
  },
  {
    id: "geospatial-analytics",
    title: "Geospatial Analytics Platform",
    subtitle: "Water Resource Management",
    date: "Dec 2025",
    category: "AI & ML",
    tech: ["Python", "Streamlit", "Plotly", "SQL"],
    description: [
      "Processed 1.2M+ satellite data points across 108 water bodies to generate seasonal trend insights.",
      "Reduced manual reporting time by 85% (40 hrs/week → 6 hrs/week) using automation and dashboards.",
      "Built an ETL workflow integrating NDVI/SAR indices with temporal analysis.",
    ],
    video:
      "https://res.cloudinary.com/diqsdku1v/video/upload/q_auto,w_640/v1781521041/78198-565144809_medium_ocnjaq.mp4",
  },
  {
    id: "object-detection",
    title: "Object Detection Platform",
    subtitle: "YOLOv8 & Computer Vision",
    date: "Oct 2025",
    category: "AI & ML",
    tech: ["PyTorch", "MLOps", "CV"],
    description: [
      "Built a pipeline over 5,000+ high-resolution images for multi-class detection; achieved 91% mAP.",
      "Designed as a reusable framework for QC automation, inventory monitoring, and visual search.",
      "Implemented real-time object tracking with OpenCV’s DNN module, achieving stable detection across varied lighting and motion conditions.",
    ],
    video:
      "https://res.cloudinary.com/diqsdku1v/video/upload/q_auto,w_640/v1781521067/objectdet_xdkckq.mp4",
  },
  {
    id: "autonomous-4wd-robot",
    title: "Autonomous 4WD Robot",
    subtitle: "Sensor Fusion & Hardware",
    date: "Nov 2024",
    category: "IoT & CV",
    tech: ["Arduino", "C++", "Python"],
    description: [
      "Integrated 5 sensor types (ultrasonic, IR, gyro, accelerometer, camera) for obstacle avoidance.",
      "Built modular code for fast feature additions and hardware scalability.",
      "Designed a scalable communication bus (I²C/SPI/UART) to support additional sensors and actuators without major code refactoring.",
    ],
    video:
      "https://res.cloudinary.com/diqsdku1v/video/upload/q_auto,w_640/v1781521092/Robot_l1x224.mp4",
  },
];

// Experience preserved verbatim per owner PORT-02 Q1 decision
export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "iceico",
    role: "Web-Developer Trainee",
    organization: "ICEICO TECHNOLOGIES PVT LTD",
    period: "April 2026 - Till Date",
    location: "Nagpur",
    summary:
      "Developed a decoupled full-stack application using Laravel and React.js, ensuring high performance and a modern user interface through RESTful API integration.",
    highlights: [
      "Architected relational database schemas using Laravel Migrations and Eloquent ORM, maintaining data integrity and efficient query performance for complex data sets.",
      "Optimized local development workflows by migrating legacy XAMPP environments to Laravel Herd, leveraging isolated PHP binaries to streamline environment management and site speed.",
      "Implemented secure backend logic including custom Request Validation and Middleware, ensuring that all incoming data from the React frontend is sanitized and secure.",
      "Configured automated mail services and SMTP protocols to handle real-time user communications, focusing on reliable delivery and backend troubleshooting.",
      "Adopted clean-code principles within the MVC architecture, writing modular, reusable code to ensure the long-term scalability of the application.",
    ],
  },
  {
    id: "vellora",
    role: "Senior Technical Supervisor & Training Specialist",
    organization: "Vellora Smart Kid (EduTech)",
    period: "Jul 2024 – May 2025",
    location: "Madurai",
    summary:
      "Trained 50+ students and educators in STEM and data-driven problem solving, enhancing technical literacy and confidence.",
    highlights: [
      "Executed 15+ IoT projects using Arduino and related hardware, showcasing practical applications of automation, sensors, and robotics.",
      "Conducted IoT/STEM workshops in 10+ schools, introducing students to future innovations in education technology and hands-on problem solving.",
      "Developed troubleshooting documentation and IoT learning modules, enabling sustainable knowledge transfer and smoother adoption of new technologies.",
      "Advocated for future-ready innovations in school education, bridging the gap between classroom theory and real-world technology applications.",
    ],
  },
  {
    id: "zetspire",
    role: "Computer Vision & Image Processing Intern",
    organization: "Zetspire Technologies",
    period: "5-day Program (2023)",
    location: "Madurai",
    summary:
      "Implemented object detection pipelines using Python and OpenCV, applying Canny edge filtering and contour analysis to identify and classify visual features with precision.",
    highlights: [
      "Developed a real-time object tracking system using OpenCV’s DNN module, achieving stable detection across varied lighting and motion conditions.",
      "Executed 5+ IoT projects using Arduino and related hardware, showcasing practical applications of automation, sensors, and robotics.",
    ],
  },
];

// CGPA updated per owner PORT-02 Q2 decision (7.8/10)
export const EDUCATION = {
  degree: {
    program: "B.Tech — Artificial Intelligence & Data Science",
    institution: "Sethu Institute of Technology",
    location: "Tamil Nadu",
    period: "2021 – 2025",
    cgpa: "7.8/10",
  },
  schools: [
    {
      level: "HSC — 84%",
      institution: "C.S. Ramachary Memorial Matriculation & Hr. Sec. School",
      location: "Madurai",
      period: "2021",
    },
    {
      level: "SSLC — 80.2%",
      institution: "Linga Matriculation School",
      location: "Madurai",
      period: "2019",
    },
  ],
};

// Publication preserved verbatim per owner PORT-02 Q4 decision
export const PUBLICATION = {
  title: "Journal of Cryptography and Network Security (2024)",
  label: "matjournals.net/engineering/JoCNSDC/361",
  url: "https://matjournals.net/engineering/index.php/JoCNSDC/article/view/361",
};

export const LANGUAGES = [
  { lang: "English", level: "Fluent" },
  { lang: "Tamil", level: "Native" },
  { lang: "Kannada", level: "Conversational" },
];
