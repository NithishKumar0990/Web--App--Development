export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
}

export const experiences: ExperienceItem[] = [
  {
    id: "iceico",
    role: "Web-Developer Trainee",
    organization: "ICEICO TECHNOLOGIES PVT LTD",
    period: "April 2026 – Till Date",
    location: "Nagpur",
    summary:
      "Developed a decoupled full-stack application using Laravel and React.js, ensuring high performance and a modern user interface through RESTful API integration.",
    highlights: [
      "Architected relational database schemas using Laravel Migrations and Eloquent ORM, maintaining data integrity and efficient query performance.",
      "Optimized local development workflows by migrating legacy XAMPP environments to Laravel Herd with isolated PHP binaries.",
      "Implemented secure backend logic including custom Request Validation and Middleware to sanitize incoming React frontend requests.",
      "Configured automated mail services and SMTP protocols for real-time user communications and delivery reliability.",
      "Adopted clean-code principles within the MVC architecture for modular, reusable, and scalable code.",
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
      "Executed 15+ IoT projects using Arduino and related hardware, showcasing practical automation, sensors, and robotics.",
      "Conducted IoT/STEM workshops in 10+ schools, introducing students to hands-on problem solving.",
      "Developed troubleshooting documentation and IoT learning modules for sustainable knowledge transfer.",
      "Advocated for future-ready innovations in school education, bridging classroom theory and real-world technology.",
    ],
  },
  {
    id: "zetspire",
    role: "Computer Vision & Image Processing Intern",
    organization: "Zetspire Technologies",
    period: "5-days Program (2023)",
    location: "Madurai",
    summary:
      "Implemented object detection pipelines using Python and OpenCV, applying Canny edge filtering and contour analysis to identify and classify visual features.",
    highlights: [
      "Developed a real-time object tracking system using OpenCV’s DNN module across varied lighting and motion conditions.",
      "Executed 5+ IoT projects using Arduino and related hardware, demonstrating practical sensor and robotics automation.",
    ],
  },
];
