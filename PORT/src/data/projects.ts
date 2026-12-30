export type ProjectCategory = "All" | "Full-Stack" | "AI & ML" | "IoT & CV";

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, "All">;
  date: string;
  tech: string[];
  description: string[];
  github?: string;
  live?: string;
  image?: string;
  video?: string;
}

export const projectCategories: ProjectCategory[] = [
  "All",
  "AI & ML",
  "Full-Stack",
  "IoT & CV",
];

export const projects: ProjectItem[] = [
  {
    id: "quantum-desk",
    title: "Quantum Desk",
    subtitle: "High-Performance E-commerce & Hyper-Local Service Ecosystem",
    category: "Full-Stack",
    date: "May 2026",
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
      "A hardware marketplace bridging hardware sales and physical deployment with automated local setup scheduling.",
      "Algorithmic Technician Matching: O(N log N) weighted scoring algorithm (TechnicianMatcher) based on Rating (40%), Completion Rate (30%), Speed (20%), and Specialization match (10%).",
      "Dynamic Service Pricing: Custom BundleEngine pricing calculates installation fees dynamically from complexity thresholds and technician zone availability.",
      "Automated Product Ingestion: Icecat API integration parses product details, technical spec groups, and high-resolution images via barcode/EAN scans.",
      "Dynamic Image Optimization & Async Workflows: Cloudinary WebP/AVIF fetch proxy, payment gateway simulation, and asynchronous Nodemailer order emails.",
    ],
    github: "https://github.com/NithishKumar0990/Project_Quantumm_Desk",
    live: "https://quantum-desk-nu.vercel.app/",
    image: "/images/Quantum preview.png",
  },
  {
    id: "geospatial-analytics",
    title: "Geospatial Analytics Platform",
    subtitle: "Water Resource Management",
    category: "AI & ML",
    date: "Dec 2025",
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
    category: "IoT & CV",
    date: "Oct 2025",
    tech: ["PyTorch", "MLOps", "CV"],
    description: [
      "Built a pipeline over 5,000+ high-resolution images for multi-class detection; achieved 91% mAP.",
      "Designed as a reusable framework for QC automation, inventory monitoring, and visual search.",
      "Implemented real-time object tracking with OpenCV’s DNN module for stable detection across varied lighting and motion conditions.",
    ],
    video:
      "https://res.cloudinary.com/diqsdku1v/video/upload/q_auto,w_640/v1781521067/objectdet_xdkckq.mp4",
  },
  {
    id: "autonomous-4wd-robot",
    title: "Autonomous 4WD Robot",
    subtitle: "Sensor Fusion & Hardware",
    category: "IoT & CV",
    date: "Nov 2024",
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
