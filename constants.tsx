
import React from 'react';
import { 
  Code2, 
  Database, 
  Globe, 
  Layout, 
  Award, 
  BookOpen, 
  Mail, 
  Phone, 
  MapPin, 
  Calendar,
  Layers,
  Search,
  Users,
  Clock,
  Zap
} from 'lucide-react';
import { Skill, Education, Certification, Achievement } from './types';

export const PERSONAL_INFO = {
  name: "Nivetha B",
  phone: "+91 93454 13565",
  email: "bnivetha259@gmail.com",
  location: "9/239 Bommanayackanpatti, Poolavadi(post), Dharapuram(Tk), Tirupur(DT)-642206",
  dob: "30-MARCH-2005",
  objective: "Entry-level Computer Science professional with a strong learning mindset, ready to adapt quickly and contribute to organizational success.",
  languages: ["English", "Tamil"]
};

export const SKILLS: Skill[] = [
  { name: "C", category: "Programming" },
  { name: "C++", category: "Programming" },
  { name: "Python", category: "Programming" },
  { name: "SQL", category: "Database" },
  { name: "RDBMS", category: "Database" },
  { name: "HTML", category: "Web" },
  { name: "MS Word", category: "Tools" },
  { name: "MS Excel", category: "Tools" },
  { name: "MS Power Point", category: "Tools" },
  { name: "Communication", category: "Soft Skills" },
  { name: "Team Collaboration", category: "Soft Skills" },
  { name: "Eager to learn", category: "Soft Skills" },
  { name: "Time management", category: "Soft Skills" },
];

export const EDUCATION: Education[] = [
  {
    degree: "B.Sc. Computer Science",
    institution: "Nallamuthu Gounder Mahalingam College (Affiliated to Bharathiyar)",
    location: "Pollachi",
    period: "2023 - 2026",
    score: "67% (up to 5th Sem)"
  },
  {
    degree: "Higher Secondary (HSC)",
    institution: "Rajalakshmi Gengusamy Matric Higher Secondary School",
    location: "Pethappampatti",
    period: "2023",
    score: "65.33%"
  },
  {
    degree: "Secondary School (SSLC)",
    institution: "Rajalakshmi Gengusamy Matric Higher Secondary School",
    location: "Pethappampatti",
    period: "2021",
    score: "100%"
  }
];

export const CERTIFICATIONS: Certification[] = [
  { title: "Python Programming", provider: "IIT Spoken Tutorial" },
  { title: "HTML", provider: "IIT Spoken Tutorial" },
  { title: "Cloud Computing", provider: "Value-Added Course" },
  { title: "Power BI", provider: "Value-Added Course" },
  { title: "UI/UX Design", provider: "Novitech" },
  { title: "Virtual Cloud Computing", provider: "Great Learning" }
];

export const ACHIEVEMENTS: Achievement[] = [
  { 
    title: "Tamil Handwriting Excellence", 
    description: "Awarded First Prize for excellence in Tamil Handwriting (overall) during 9th grade." 
  }
];

export const AFFILIATIONS = [
  "Placement Co-ordinator",
  "Member of SGS (Student Guide of Service)"
];

export const ICONS = {
  Programming: <Code2 className="w-5 h-5 text-blue-500" />,
  Database: <Database className="w-5 h-5 text-emerald-500" />,
  Web: <Globe className="w-5 h-5 text-purple-500" />,
  Tools: <Layout className="w-5 h-5 text-orange-500" />,
  "Soft Skills": <Users className="w-5 h-5 text-rose-500" />,
  Award: <Award className="w-5 h-5" />,
  Book: <BookOpen className="w-5 h-5" />,
  Mail: <Mail className="w-4 h-4" />,
  Phone: <Phone className="w-4 h-4" />,
  Map: <MapPin className="w-4 h-4" />,
  Calendar: <Calendar className="w-4 h-4" />,
  Layers: <Layers className="w-5 h-5" />,
  Clock: <Clock className="w-5 h-5" />,
  Zap: <Zap className="w-5 h-5" />,
  Search: <Search className="w-5 h-5" />
};
