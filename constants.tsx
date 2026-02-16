
import React from 'react';
import { Project, Skill, Service, Testimonial } from './types';
import { 
  Code2, 
  Cpu, 
  Globe, 
  Layout, 
  Server, 
  Smartphone, 
  Zap,
  Palette,
  ShieldCheck,
  Search,
  Users
} from 'lucide-react';

export interface TeamMember {
  name: string;
  role: string;
  specialty: string;
  avatar: string;
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: 'Elena Rodriguez',
    role: 'Creative Director',
    specialty: 'UX Strategy & Branding',
    avatar: 'https://i.pravatar.cc/150?u=elena'
  },
  {
    name: 'Marcus Thorne',
    role: 'Technical Lead',
    specialty: 'Cloud Infrastructure & Security',
    avatar: 'https://i.pravatar.cc/150?u=marcus'
  },
  {
    name: 'Sarah Chen',
    role: 'AI Architect',
    specialty: 'LLMs & Data Engineering',
    avatar: 'https://i.pravatar.cc/150?u=sarah'
  }
];

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Nexus SaaS Platform',
    description: 'A comprehensive project management tool built by our core team for high-performance enterprise units.',
    tags: ['React', 'TypeScript', 'Node.js', 'PostgreSQL'],
    imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop',
    link: '#',
    github: '#'
  },
  {
    id: '2',
    title: 'EcoVibe Marketplace',
    description: 'A full-cycle e-commerce engine with real-time carbon tracking built for sustainability pioneers.',
    tags: ['Next.js', 'Tailwind', 'Stripe', 'Supabase'],
    imageUrl: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?q=80&w=800&auto=format&fit=crop',
    link: '#',
    github: '#'
  },
  {
    id: '3',
    title: 'Insight AI Dashboard',
    description: 'Collaborative data visualization suite using Gemini API to generate predictive business intelligence.',
    tags: ['Python', 'React', 'D3.js', 'Gemini API'],
    imageUrl: 'https://images.unsplash.com/photo-1551288049-bbbda5366392?q=80&w=800&auto=format&fit=crop',
    link: '#',
    github: '#'
  }
];

export const SKILLS: Skill[] = [
  { name: 'Architecture', icon: '🏗️', category: 'tools' },
  { name: 'Next.js 15', icon: '⚛️', category: 'frontend' },
  { name: 'TypeScript', icon: '📘', category: 'frontend' },
  { name: 'Distributed Systems', icon: '🌐', category: 'backend' },
  { name: 'PostgreSQL', icon: '🐘', category: 'backend' },
  { name: 'Generative AI', icon: '✨', category: 'tools' },
  { name: 'Cloud Native', icon: '☁️', category: 'tools' },
  { name: 'Cybersecurity', icon: '🛡️', category: 'tools' }
];

export const SERVICES: Service[] = [
  {
    title: 'Product Engineering',
    description: 'Our team delivers end-to-end scalable, secure, and performant web applications using modern infrastructure.',
    price: 'Starting at $5,000/mo',
    icon: <Globe className="w-8 h-8 text-blue-600" />
  },
  {
    title: 'UX/UI & Systems Design',
    description: 'We create unified design languages and robust component libraries that ensure multi-platform consistency.',
    price: 'Starting at $3,500',
    icon: <Palette className="w-8 h-8 text-purple-600" />
  },
  {
    title: 'AI Strategy & Integration',
    description: 'Propelling your products with LLMs and custom AI models for advanced automation and competitive edges.',
    price: 'Consultation-based',
    icon: <Cpu className="w-8 h-8 text-indigo-600" />
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    name: 'David Vogel',
    role: 'CEO',
    company: 'QuantumLeap',
    content: 'Nexus Collective isn’t just a development team; they are strategic partners. Their ability to ship complex features at speed is unparalleled.',
    avatar: 'https://i.pravatar.cc/150?u=david'
  },
  {
    name: 'Julianne Moore',
    role: 'Product Lead',
    company: 'Horizon Health',
    content: 'The depth of expertise across design and engineering in this collective saved us months of rework. Truly world-class.',
    avatar: 'https://i.pravatar.cc/150?u=july'
  }
];
