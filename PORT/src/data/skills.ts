export interface SkillDetail {
  name: string;
  detail: string;
}

export interface SkillGroup {
  id: number;
  category: string;
  title: string;
  summary: string;
  tools: string[];
  highlights: SkillDetail[];
}

export const skillGroups: SkillGroup[] = [
  {
    id: 1,
    category: "Core",
    title: "Programming & Data Science",
    summary: "Python (Pandas, NumPy, scikit-learn), SQL (MySQL)",
    tools: ["Python", "Pandas", "NumPy", "Scikit-Learn", "SQL", "MySQL"],
    highlights: [
      {
        name: "Pandas & NumPy",
        detail: "Data manipulation, numerical computing, and structured dataset preparation.",
      },
      {
        name: "Scikit-learn",
        detail: "Training, evaluating, and tuning supervised and unsupervised ML models.",
      },
      {
        name: "SQL (MySQL)",
        detail: "Relational schema design, optimized queries, and application integration.",
      },
    ],
  },
  {
    id: 2,
    category: "Data / DE",
    title: "Data Engineering & Warehousing",
    summary: "Airflow, dbt, Snowflake, Spark / PySpark",
    tools: ["Apache Airflow", "dbt", "Snowflake", "Spark", "PySpark"],
    highlights: [
      {
        name: "Airflow",
        detail: "Workflow orchestration, scheduling, and automated data pipeline execution.",
      },
      {
        name: "dbt & Snowflake",
        detail: "Modular SQL transformations and scalable cloud data warehousing.",
      },
      {
        name: "Spark / PySpark",
        detail: "Distributed big-data processing for large datasets.",
      },
    ],
  },
  {
    id: 3,
    category: "BI / GIS",
    title: "BI, Applications & Spatial Analytics",
    summary: "Power BI, Streamlit, GIS & Spatial Analytics",
    tools: ["Power BI", "Streamlit", "QGIS Map Rendering", "Spatial Queries"],
    highlights: [
      {
        name: "Power BI",
        detail: "Interactive dashboards and automated visual reporting.",
      },
      {
        name: "Streamlit",
        detail: "Rapid data applications and analytical interfaces in Python.",
      },
      {
        name: "GIS & Spatial Analytics",
        detail: "Coordinate-based data processing and QGIS mapping workflows.",
      },
    ],
  },
  {
    id: 4,
    category: "ML / CV",
    title: "Computer Vision & Deep Learning",
    summary: "CNN, YOLO, OpenCV, NLP basics",
    tools: ["CNN / RNN", "YOLOv8", "OpenCV DNN", "NLP Preprocessing"],
    highlights: [
      {
        name: "CNN / YOLOv8",
        detail: "Real-time object detection and visual classification pipelines.",
      },
      {
        name: "OpenCV",
        detail: "Edge filtering, contour analysis, feature extraction, and DNN tracking.",
      },
      {
        name: "NLP Basics",
        detail: "Text preprocessing, tokenization, and sentiment scoring.",
      },
    ],
  },
  {
    id: 5,
    category: "Domain",
    title: "AI, IoT & Robotics",
    summary: "AI & DS, Machine Learning, IoT / Robotics",
    tools: ["AI & DS", "Machine Learning", "IoT", "Automation", "Deep Learning"],
    highlights: [
      {
        name: "AI & ML",
        detail: "Feature engineering, EDA, and model evaluation (accuracy, precision, recall, F1).",
      },
      {
        name: "IoT & Automation",
        detail: "Microcontrollers (ESP32, Arduino) integrated with edge hubs (Raspberry Pi).",
      },
      {
        name: "Deep Learning",
        detail: "ANN, CNN, and RNN foundations for vision and language tasks.",
      },
    ],
  },
  {
    id: 6,
    category: "Full-Stack",
    title: "Full-Stack & Systems Engineering",
    summary: "React 19, Next.js, Laravel, Node/Express, MongoDB, GSAP, Lenis",
    tools: [
      "React 19 / Next.js",
      "Laravel",
      "Node.js / Express",
      "MongoDB",
      "GSAP & Lenis",
      "Stripe & Razorpay",
      "Icecat API",
      "Cloudinary",
    ],
    highlights: [
      {
        name: "Asset & React Architecture",
        detail: "Cloudinary optimization, Rollup manualChunks code-splitting, and React 19 hooks.",
      },
      {
        name: "Algorithmic Dispatch",
        detail: "O(N log N) weighted matching algorithm and automated Icecat API spec ingestion.",
      },
      {
        name: "Payments & Mail Queues",
        detail: "Stripe/Razorpay checkout flows paired with asynchronous Nodemailer dispatching.",
      },
    ],
  },
];
