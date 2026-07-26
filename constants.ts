import { Code2, Smartphone, Layers, Palette, Bug, Bot } from 'lucide-react';
import { Service, Project, TimelineItem, NavLink } from './types';

export const EMAILJS_CONFIG = {
  SERVICE_ID: "service_v1rh4sf",
  TEMPLATE_ID: "template_2xkefi4",
  PUBLIC_KEY: "HwY-5lA1Z1j8p-dT6",
  TO_NAME: "Karan Dhanraj",
  TO_EMAIL: "karanjaiswal1111811@gmail.com"
};

export const NAV_LINKS: NavLink[] = [
  { name: 'Home', href: '#hero' },
  { name: 'Services', href: '#services' },
  { name: 'Portfolio', href: '#portfolio' },
  { name: 'About', href: '#about' },
  { name: 'Contact', href: '#contact' },
];

export const SERVICES: Service[] = [
  {
    id: 1,
    title: "Web Development",
    description: "High-performance, responsive websites built with React and Next.js.",
    icon: Code2
  },
  {
    id: 2,
    title: "Mobile Apps",
    description: "Cross-platform mobile applications ensuring native-like experience.",
    icon: Smartphone
  },
  {
    id: 3,
    title: "Full-Stack Solutions",
    description: "End-to-end development bridging frontend elegance with backend logic.",
    icon: Layers
  },
  {
    id: 4,
    title: "UI/UX Design",
    description: "Immersive interfaces designed for user engagement and accessibility.",
    icon: Palette
  },
  {
    id: 5,
    title: "Debugging & Optimization",
    description: "Performance tuning and complex bug resolution for existing codebases.",
    icon: Bug
  },
  {
    id: 6,
    title: "AI & Automation",
    description: "Integrating LLMs and automated workflows into modern web apps.",
    icon: Bot
  }
];

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: "NeoBank Dashboard",
    category: "Fintech",
    description: "Modern banking UI with real-time data visualization.",
    fullDescription: "A comprehensive dashboard for a futuristic digital bank. Features include real-time transaction websockets, interactive spending charts using D3.js, and a dark-mode first design philosophy.",
    image: "https://picsum.photos/id/48/800/600",
    tech: ["React", "D3.js", "WebSockets", "Tailwind"],
    demoUrl: "https://example.com"
  },
  {
    id: 2,
    title: "E-Commerce App",
    category: "Retail",
    description: "Responsive shopping platform with fluid cart animations.",
    fullDescription: "A high-conversion e-commerce frontend. Implements complex state management for the shopping cart, seamless page transitions, and an optimized checkout flow with stripe integration styling.",
    image: "https://picsum.photos/id/201/800/600",
    tech: ["Next.js", "Redux", "Framer Motion", "Stripe"],
    demoUrl: "https://example.com"
  },
  {
    id: 3,
    title: "AI Image Generator",
    category: "AI Tools",
    description: "Neural network-powered image creation tool interface.",
    fullDescription: "A frontend wrapper for Stable Diffusion. Allows users to tweak prompt parameters, visualize generation progress, and organize their gallery with masonry layouts.",
    image: "https://picsum.photos/id/302/800/600",
    tech: ["React", "OpenAI API", "Canvas API", "CSS Grid"],
    demoUrl: "https://example.com"
  },
  {
    id: 4,
    title: "Enterprise Chatbot",
    category: "Business",
    description: "AI-driven conversational agent for business support.",
    fullDescription: "A floating widget and full-page chat interface designed for enterprise support. Features markdown rendering, code highlighting, and sentiment analysis indicators.",
    image: "https://picsum.photos/id/60/800/600",
    tech: ["TypeScript", "LangChain", "WebRTC", "Socket.io"],
    demoUrl: "https://example.com"
  }
];

export const TIMELINE: TimelineItem[] = [
  {
    year: "2021",
    title: "The Beginning",
    description: "Started freelancing journey, focusing on static websites and basic React SPAs."
  },
  {
    year: "2022",
    title: "Growth",
    description: "Expanded client base to 20+ active clients, mastering Tailwind CSS and TypeScript."
  },
  {
    year: "2023",
    title: "Global Expansion",
    description: "Partnered with international agencies and led frontend teams for complex SaaS products."
  },
  {
    year: "2024",
    title: "AI Innovation",
    description: "Integrated cutting-edge AI features and 3D web experiences into standard offerings."
  },
  {
    year: "2025",
    title: "Future Tech",
    description: "Specializing in Agentic AI workflows and immersive Spatial Computing interfaces."
  }
];

export const TECH_STACK = [
  { name: "React", icon: "⚛️" },
  { name: "TypeScript", icon: "TS" },
  { name: "Next.js", icon: "▲" },
  { name: "Tailwind", icon: "🌊" },
  { name: "Node.js", icon: "🟩" },
  { name: "Framer Motion", icon: "🔄" },
  { name: "Three.js", icon: "🧊" },
  { name: "Python", icon: "🐍" },
  { name: "LangChain", icon: "🦜" },
  { name: "EmailJS", icon: "✉️" },
];