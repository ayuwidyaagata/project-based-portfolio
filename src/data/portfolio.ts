import babloomImage from "@/assets/babloom.png";
import cognifyImage from "@/assets/cognify.png";
import kanadojoImage from "@/assets/kanadojo.png";
import klabsImage from "@/assets/klabs.png";
import macosPortfolioImage from "@/assets/macos-style-portfolio.png";
import mooveinImage from "@/assets/moovein.png";
import npmxImage from "@/assets/npmx.png";
import tesseraImage from "@/assets/tessera.png";
import vropperImage from "@/assets/vropper.png";

export type Project = {
  id: string;
  number: string;
  title: string;
  type: string;
  category: "Product" | "Experience" | "Open Source";
  year: string;
  summary: string;
  challenge: string;
  outcome: string;
  role: string;
  stack: string[];
  image: string;
  accent: string;
  link: string;
};

export const projects: Project[] = [
  {
    id: "babloom",
    number: "01",
    title: "BaBloom",
    type: "Developer tool",
    category: "Open Source",
    year: "2026",
    summary: "A TypeScript-first, framework-agnostic rich-text editor designed to bring a consistent editing experience to React, Vue, and Svelte.",
    challenge: "Build an extensible rich-text editing engine that works across multiple frontend frameworks without duplicating core functionality.",
    outcome: "A modular editor ecosystem with a shared TypeScript core, framework-specific adapters, rich-text formatting, image support, and an extensible architecture.",
    role: "Software engineering · Library architecture · Open-source development",
    stack: ["TypeScript", "React", "Vue", "Svelte", "pnpm"],
    image: babloomImage,
    accent: "bg-chart-1",
    link: "https://babloom.vercel.app/",
  },
  {
    id: "vropper",
    number: "02",
    title: "Vropper",
    type: "Developer tool",
    category: "Open Source",
    year: "2026",
    summary: "A shape-aware image cropping library that makes flexible image editing easier to integrate into Vue applications.",
    challenge: "Build a lightweight, extensible cropping experience with customizable shapes, transformations, and a developer-friendly API.",
    outcome: "A modular Vue 3 image cropper with reusable core logic, customizable shape masks, and support for cropping, rotating, and flipping images.",
    role: "Software engineering · Library architecture",
    stack: ["TypeScript", "Vue 3", "Vite", "Vitest"],
    image: vropperImage,
    accent: "bg-chart-2",
    link: "https://vropper.vercel.app/",
  },
  {
    id: "moovein",
    number: "03",
    title: "Moovein",
    type: "Animation library",
    category: "Open Source",
    year: "2026",
    summary: "A lightweight, TypeScript-first animation library designed to make expressive web interactions simple, flexible, and accessible to developers.",
    challenge: "Create a developer-friendly animation experience that balances expressive motion, a lightweight footprint, and a simple, predictable API.",
    outcome: "A lightweight animation engine with a typed API, playback controls, stagger effects, and scroll-triggered animations, designed for easy integration into modern web projects.",
    role: "Software engineering · API design · Developer experience",
    stack: ["TypeScript", "Vite", "React"],
    image: mooveinImage,
    accent: "bg-accent",
    link: "https://moovein.vercel.app/",
  },
  {
    id: "cognify",
    number: "04",
    title: "Cognify",
    type: "AI-powered application",
    category: "Product",
    year: "2026",
    summary: "An AI-powered resume analyzer that helps candidates understand how well their experience aligns with job requirements.",
    challenge: "Make resume evaluation more insightful by combining AI-driven analysis with job requirement matching to help candidates identify gaps and improve their applications.",
    outcome: "An AI-powered resume analysis platform integrating ChatGPT, Claude, and Grok to evaluate candidate profiles and assess their alignment with job descriptions.",
    role: "Software engineering · AI integration",
    stack: ["TypeScript", "React", "React Router", "Tailwind CSS", "Vite"],
    image: cognifyImage,
    accent: "bg-chart-1",
    link: "https://github.com/ayuwidyaagata/cognify",
  },
  {
    id: "kana-dojo",
    number: "05",
    title: "KanaDojo",
    type: "Language learning platform",
    category: "Open Source",
    year: "2026",
    summary: "A Japanese language learning platform designed to make mastering Hiragana, Katakana, Kanji, and vocabulary more engaging and accessible.",
    challenge: "Expand the learning experience by contributing structured Japanese learning data that supports accurate, accessible, and consistent practice.",
    outcome: "Contributed to the open-source project by adding Japanese learning data, helping expand its educational content and learning resources.",
    role: "Open-source contributor · Data contribution",
    stack: ["TypeScript", "Next.js", "React", "Tailwind CSS"],
    image: kanadojoImage,
    accent: "bg-primary",
    link: "https://github.com/lingdojo/kana-dojo",
  },
  {
    id: "macos-portfolio",
    number: "06",
    title: "Portfolio",
    type: "Personal web application",
    category: "Product",
    year: "2026",
    summary: "An interactive personal portfolio inspired by macOS, transforming a traditional developer showcase into an immersive desktop-like experience.",
    challenge: "Create a distinctive way to present projects, technical skills, and professional experience through an intuitive interface that feels familiar yet engaging.",
    outcome: "A macOS-inspired web experience featuring an interactive desktop environment, application-style navigation, and dedicated spaces to explore projects, experience, and personal work.",
    role: "Software engineering · Product design · Frontend architecture",
    stack: ["TypeScript", "React", "Tailwind CSS", "Vite"],
    image: macosPortfolioImage,
    accent: "bg-chart-2",
    link: "https://awagata.vercel.app/",
  },
  {
    id: "npmx",
    number: "07",
    title: "npmx.dev",
    type: "Developer platform",
    category: "Open Source",
    year: "2026",
    summary: "A modern, open-source browser for the npm registry, designed to make package discovery and exploration faster and more intuitive for developers.",
    challenge: "Improve UI consistency and visual clarity across package browsing experiences while maintaining the project's established design patterns and usability.",
    outcome: "Contributed UI styling improvements to npmx.dev, refining visual consistency, component presentation, and layout behavior to create a more cohesive developer experience.",
    role: "Open-source contributor · UI engineering",
    stack: ["Vue 3", "TypeScript", "Nuxt 4", "UnoCSS"],
    image: npmxImage,
    accent: "bg-chart-1",
    link: "https://npmx.dev",
  },
  {
    id: "tessera",
    number: "08",
    title: "Tessera",
    type: "B2B SaaS product",
    category: "Experience",
    year: "2024–2026",
    summary: "A B2B event-ticketing platform that helps organizers manage events, ticket sales, attendee experiences, and event operations.",
    challenge: "Build scalable and reliable frontend experiences for a growing ticketing platform while simplifying complex event management workflows and maintaining consistent performance.",
    outcome: "Contributed to a platform serving 106K+ users and processing 235K+ tickets. Improved image optimization to reduce bounce rates by 75%, introduced email suggestions that reduced input errors by 75%, and developed reusable components that eliminated 4,000+ lines of legacy code.",
    role: "Frontend engineering · Feature ownership · UI architecture",
    stack: ["React", "Next.js", "TypeScript", "Material UI", "Zustand", "Jest", "Cypress"],
    image: tesseraImage,
    accent: "bg-primary",
    link: "https://yourtessera.com",
  },
  {
    id: "klabs",
    number: "09",
    title: "K-Labs",
    type: "Digital product development",
    category: "Experience",
    year: "2022–2024",
    summary: "A technology and product development company focused on building tailored digital solutions that address business and user needs.",
    challenge: "Translate product requirements into functional web experiences while balancing frontend usability, backend integration, and maintainable application architecture.",
    outcome: "Contributed to full-stack web development, building interactive frontend experiences with React and integrating application functionality through Node.js. Collaborated with the team to deliver and maintain product features across the development lifecycle.",
    role: "Full-stack engineering",
    stack: ["JavaScript", "React", "Node.js"],
    image: klabsImage,
    accent: "bg-chart-2",
    link: "https://labs.kotakode.com/",
  },
];

export const experiences = [
  {
    period: "Sep 2024 – March 2026",
    role: "Frontend Engineer",
    company: "Tessera Pte.Ltd (Singapore)",
    detail: "Built and maintained large-scale applications using React.js, Next.js, Material UI and TypeScript for yourtessera.com (106K+ users, 235K+ tickets sold), ensuring secure and resilient production code through input validation, error handling, code reviews, and collaborated in CI/CD wokflows, monitoring performance with New Relic and debugging in production environments.",
  },
  {
    period: "Sep 2022 – Aug 2024",
    role: "Full Stack Engineer",
    company: "Klabs by Kotakode (Indonesia)",
    detail: "Developed responsive web applications and integrated a custom CMS built with Strapi to manage content across multiple brand platforms, collaborating cross-functionally with UI/UX designers, product managers, and QA to deliver high-quality features from concept to deployment.",
  },
  {
    period: "Feb 2022 – July 2022",
    role: "Full Stack Web Developer Intern",
    company: "PT Disty Teknologi (Indonesia)",
    detail: "Engineered hospital information system modules using PHP (CodeIgniter), JavaScript, and Digital Imaging and Communications in Medicine (DICOM), notably a radiology and nutrition management system that significantly improved medical staff workflows.",
  },
  {
    period: "Aug 2021 – Dec 2021",
    role: "Data and AI Apprentice",
    company: "Microsoft (Indonesia)",
    detail: "Explored Data and Artificial Intelligence through Microsoft's technology ecosystem, covering data management, cloud computing, and Azure fundamentals. Delivered presentations on data management, completed Microsoft Azure certifications, and developed a capstone project applying clustering techniques to analyze COVID-19 patterns across provinces in Indonesia.",
  },
];

export const technologies = [
  "React.js",
  "Next.js",
  "React Native",
  "Angular",
  "Vue.js",
  "Svelte",
  "Node.js",
  "Express.js",
  "Nest.js",
  "TypeScript",
  "JavaScript",
  "Java",
  "Python",
  "HTML5",
  "CSS3",
  "Tailwind CSS",
  "GSAP",
  "Git",
  "Docker",
  "Kubernetes",
  "AWS",
  "PostgreSQL",
  "Testing",
  "Figma",
  "Accessibility",
  "Design systems",
];