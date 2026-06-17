import { experiences } from "./experience";

const current = experiences[0];

export const profile = {
  name: "Nikhil",
  tagline: "Software and Full-Stack Developer",
  location: "Delhi, India",
  email: "chauhannikhil00414@gmail.com",
  photo: "images/Photo.jpg",
  resumeUrl:
    "https://drive.google.com/file/d/1kYAjYzG1Uvesbqv3GYC-FsvUWT3ebRbv/view?usp=sharing",
  headline:
    "I ship responsive UIs and full-stack features — from component libraries to REST APIs.",
};

export const currently = {
  role: current.role,
  company: current.company,
  companyUrl: current.links?.company,
};

export const stats = [
  { value: "1", label: "Internships" },
  { value: "4+", label: "Projects shipped" },
  { value: "100%", label: "Learn by building" },
];

export const techStack = [
  "React",
  "Node.js",
  "Express",
  "MongoDB",
  "Tailwind CSS",
  "REST APIs",
  "JWT",
  "Git",
  "OpenAI API"
];

export const tabs = [
  {
    id: "who",
    label: "Who I am",
    paragraphs: [
      "I'm a developer based in Delhi, India, focused on clean interfaces and reliable backends. I recently completed school at Primary Senior Secondary School and now grow through real internships and client work.",
      "I'm interning on production products, contributing to marketplaces and full-stack apps — not just tutorials.",
    ],
  },
  {
    id: "build",
    label: "What I build",
    paragraphs: [
      "Responsive web apps with React and Tailwind, plus MERN backends with auth, REST APIs, and database design.",
      "I've built booking flows, reusable component systems, OTP/auth patterns, and deployments on Vercel — always aiming for maintainable code and polished UX.",
    ],
    bullets: [
      "Event & marketplace frontends",
      "MERN dashboards & APIs",
      "Freelance sites for global clients",
    ],
  },
  {
    id: "beyond",
    label: "Beyond code",
    paragraphs: [
      "When I'm not coding, you'll find me watching movies, reading, or playing cricket.",
      "I believe the best way to learn is to ship — every project teaches something new.",
    ],
    bullets: [
      "Open to freelance & collaborations",
      "Internships & full-time opportunities",
      "Let's build something useful together",
    ],
  },
];

export const quickLinks = [
  {
    title: "Projects",
    description: "Apps & products I've built",
    path: "/projects",
    accent: "cyan",
  },
  {
    title: "Skills",
    description: "Tech stack & tools",
    path: "/skills",
    accent: "purple",
  },
  {
    title: "Experience",
    description: "Internships & freelance",
    path: "/Experience",
    accent: "pink",
  },
  {
    title: "Contact",
    description: "Let's work together",
    path: "/contact",
    accent: "green",
  },
];

export const socialLinks = [
  {
    name: "GitHub",
    href: "https://github.com/Nikhil19904",
    color: "hover:bg-white/10 hover:text-white",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/nikhil19904/",
    color: "hover:bg-blue-500/20 hover:text-blue-300",
  },
  {
    name: "LeetCode",
    href: "https://leetcode.com/u/Nikhil_19904/",
    color: "hover:bg-yellow-500/20 hover:text-yellow-300",
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/chauhannikhil002/",
    color: "hover:bg-pink-500/20 hover:text-pink-300",
  },
];
