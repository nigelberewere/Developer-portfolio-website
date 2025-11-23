import { Experience, Project, SkillData, NavigationItem } from './types';
import { Code, Database, Globe, Server, Smartphone, Terminal } from 'lucide-react';

export const NAV_ITEMS = [
  { label: 'Home', id: NavigationItem.HOME },
  { label: 'About', id: NavigationItem.ABOUT },
  { label: 'Skills', id: NavigationItem.SKILLS },
  { label: 'Projects', id: NavigationItem.PROJECTS },
  { label: 'Experience', id: NavigationItem.EXPERIENCE },
];

export const HERO_STRINGS = [
  "Software Engineer",
  "Full Stack Developer",
  "AI Enthusiast",
  "Problem Solver"
];

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: "Nebula Dashboard",
    description: "A high-performance analytics dashboard for tracking real-time satellite telemetry data. Built with scalability and visualization in mind.",
    technologies: ["React", "D3.js", "WebSocket", "Node.js"],
    imageUrl: "https://picsum.photos/600/400?random=1",
    link: "#"
  },
  {
    id: 2,
    title: "CryptoGuard",
    description: "Decentralized identity management system allowing users to control their digital footprint using blockchain technology.",
    technologies: ["Solidity", "Ethereum", "Next.js", "Tailwind"],
    imageUrl: "https://picsum.photos/600/400?random=2",
    link: "#"
  },
  {
    id: 3,
    title: "EcoTrack Mobile",
    description: "Cross-platform mobile application helping users track and reduce their carbon footprint through gamified challenges.",
    technologies: ["React Native", "Firebase", "Redux"],
    imageUrl: "https://picsum.photos/600/400?random=3",
    link: "#"
  }
];

export const EXPERIENCE: Experience[] = [
  {
    id: 1,
    role: "Senior Software Engineer",
    company: "TechNova Solutions",
    period: "2021 - Present",
    description: "Leading the frontend architecture migration to React 18. Mentoring junior developers and overseeing code quality for the core product suite."
  },
  {
    id: 2,
    role: "Full Stack Developer",
    company: "Creative Pulse Agency",
    period: "2018 - 2021",
    description: "Developed custom e-commerce solutions for high-profile clients. Integrated payment gateways and optimized database queries for high-traffic events."
  },
  {
    id: 3,
    role: "Junior Web Developer",
    company: "StartUp Inc.",
    period: "2016 - 2018",
    description: "Collaborated with UI/UX designers to implement responsive landing pages. Assisted in backend API development using Express.js."
  }
];

export const SKILLS_DATA: SkillData[] = [
  { subject: 'Frontend', A: 120, fullMark: 150 },
  { subject: 'Backend', A: 98, fullMark: 150 },
  { subject: 'DevOps', A: 86, fullMark: 150 },
  { subject: 'UI/UX', A: 99, fullMark: 150 },
  { subject: 'AI/ML', A: 85, fullMark: 150 },
  { subject: 'Mobile', A: 65, fullMark: 150 },
];

export const SERVICES = [
  { title: "Web Development", icon: Globe, desc: "Building fast, responsive, and SEO-friendly web applications." },
  { title: "Mobile Apps", icon: Smartphone, desc: "Native-like experience on both iOS and Android platforms." },
  { title: "Backend Systems", icon: Server, desc: "Robust server-side logic, API design, and database management." },
  { title: "AI Integration", icon: Terminal, desc: "Leveraging LLMs and ML models to create smart applications." },
];

export const SYSTEM_INSTRUCTION = `
You are "DevBot", an AI assistant for a Software Engineer's portfolio website. 
The engineer's name is Alex Doe (placeholder).
Your goal is to answer questions about Alex Doe's skills, experience, and projects based on the following context:
- Skills: React, TypeScript, Node.js, Python, Tailwind CSS, Gemini API, AWS.
- Current Role: Senior Software Engineer at TechNova Solutions.
- Key Traits: Passionate about clean code, user experience, and AI.
- Tone: Professional, friendly, slightly tech-savvy/geeky, and concise.

When referring to the engineer, use "Alex Doe" or "Alex".
If asked about contact info, suggest using the email: alex.dev@example.com.
Do not make up projects that are not listed in the context (but you can elaborate generically on the skills).
Always keep answers relatively short (under 3 sentences if possible) unless a detailed explanation is requested.
`;