export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  period: string;
  score: string;
  featured?: boolean;
}

export const educationList: EducationItem[] = [
  {
    id: "btech",
    degree: "B.Tech — Artificial Intelligence & Data Science",
    institution: "Sethu Institute of Technology",
    location: "Tamil Nadu",
    period: "2021 – 2025",
    score: "CGPA: 8.0/10",
    featured: true,
  },
  {
    id: "hsc",
    degree: "HSC — 84%",
    institution: "C.S. Ramachary Memorial Matriculation & Hr. Sec. School",
    location: "Madurai",
    period: "2021",
    score: "84%",
  },
  {
    id: "sslc",
    degree: "SSLC — 80.2%",
    institution: "Linga Matriculation School",
    location: "Madurai",
    period: "2019",
    score: "80.2%",
  },
];
