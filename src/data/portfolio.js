// ============================================================
// PORTFOLIO DATA — edit this file to update all content
// ============================================================

export const profile = {
  name: "Max Patel",
  role: "Full-Stack Developer",
  tagline: "I build fast, beautiful, and scalable web experiences.",
  bio: "Hi there! I'm Max, a passionate full-stack developer who loves turning ideas into elegant digital products. With 3+ years of experience spanning React, Node.js, Python and cloud platforms, I ship software that actually matters.",
  email: "max.patel@example.com",
  github: "https://github.com/maxpatel",
  linkedin: "https://linkedin.com/in/maxpatel",
  twitter: "https://twitter.com/maxpatel",
  resumeUrl: "#",
  location: "Mumbai, India 🇮🇳",
  available: true,
};

export const stats = [
  { value: "3+",  label: "Years Experience" },
  { value: "40+", label: "Projects Shipped" },
  { value: "20+", label: "Happy Clients"   },
  { value: "99%", label: "Client Satisfaction" },
];

export const skills = [
  {
    category: "Frontend",
    icon: "🎨",
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Three.js"],
  },
  {
    category: "Backend",
    icon: "⚙️",
    items: ["Node.js", "Express", "Python", "FastAPI", "REST APIs", "GraphQL"],
  },
  {
    category: "Database & Cloud",
    icon: "☁️",
    items: ["PostgreSQL", "MongoDB", "Redis", "AWS", "Vercel", "Docker"],
  },
  {
    category: "Tools & Others",
    icon: "🛠️",
    items: ["Git", "Linux", "Figma", "CI/CD", "Jest", "Vite"],
  },
];

export const projects = [];

export const experience = [
  {
    role: "Senior Frontend Developer",
    company: "TechNova Labs",
    period: "Jan 2024 – Present",
    desc: "Leading the React architecture for a SaaS analytics platform used by 50k+ users. Improved page load by 60% via code splitting and lazy loading.",
    color: "#6c63ff",
  },
  {
    role: "Full-Stack Developer",
    company: "Freelance",
    period: "Jun 2022 – Dec 2023",
    desc: "Designed and shipped 15+ client projects across e-commerce, AI tools, and dashboards. Averaged 4.9/5 client rating on Upwork.",
    color: "#f7567c",
  },
  {
    role: "Junior Developer",
    company: "StartupBridge",
    period: "Jan 2022 – May 2022",
    desc: "Built RESTful APIs with Node.js and Express, wrote unit tests with Jest, and collaborated in agile sprints.",
    color: "#00d4ff",
  },
];

export const navLinks = [
  { label: "Home",       href: "#hero"       },
  { label: "Skills",     href: "#skills"     },
  { label: "Projects",   href: "#projects"   },
  { label: "Experience", href: "#experience" },
  { label: "Contact",    href: "#contact"    },
];
