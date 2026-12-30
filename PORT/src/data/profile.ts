export interface NavItem {
  label: string;
  href: string;
  sectionId?: string;
}

export const profile = {
  name: "Nithish Kumar L",
  eyebrow: "Artificial Intelligence & Software Engineering",
  headline: "Engineering Intelligence",
  subheadline: "Architecting Systems",
  summary:
    "I hold a B.Tech in Artificial Intelligence & Data Science, with a practice built across data pipelines, machine learning systems, and full-stack web engineering.",
  domains: [
    {
      title: "Data Science Engineering",
      accent: "terracotta" as const,
      description:
        "Architecting scalable ETL pipelines in Python, modeling complex relationships in SQL, and deploying machine learning systems that automate decision-making at scale. Focus in statistical modeling, feature engineering, and cloud-native compute environments.",
    },
    {
      title: "Software Architecture",
      accent: "cobalt" as const,
      description:
        "Engineering Laravel backends with structured API gateways, building React-driven interfaces, and maintaining production systems with disciplined MVC architecture, request validation, Eloquent ORM, and automated mail workflows.",
    },
  ],
  location: "Madurai, Tamil Nadu, India",
  email: "nithishkumarl168@gmail.com",
  phone: "+91 6382417367",
  github: "https://github.com/Nithishkumar0990",
  linkedin: "https://www.linkedin.com/in/nithish-kumar-l-04a998372/",
  resumeUrl: "/images/resume.pdf",
  portraitUrl:
    "https://res.cloudinary.com/diqsdku1v/image/upload/f_auto,q_auto,w_800/v1781510851/image_1_ewnf3p.png",
  footerHeadline: "Let’s build something impactful together.",
  footerCopy:
    "Interested in AI, data-driven systems, or full-stack product development? I’m open to internships, collaborations, and challenging roles where I can contribute, learn, and grow.",
  footerTagline: "AI • Data Science • Full Stack",
};

export const navItems: NavItem[] = [
  { label: "Profile", href: "/#top", sectionId: "top" },
  { label: "Skills", href: "/#skills", sectionId: "skills" },
  { label: "Projects", href: "/#projects", sectionId: "projects" },
  { label: "Experience", href: "/#experience", sectionId: "experience" },
  { label: "Education", href: "/#education", sectionId: "education" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export const publication = {
  journal: "Journal of Cryptography and Network Security (2024)",
  url: "https://matjournals.net/engineering/index.php/JoCNSDC/article/view/361",
  displayUrl: "matjournals.net/engineering/JoCNSDC/361",
};

export const languages = [
  { lang: "English", level: "Fluent" },
  { lang: "Tamil", level: "Native" },
  { lang: "Kannada", level: "Conversational" },
];
