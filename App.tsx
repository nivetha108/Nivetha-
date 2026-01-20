
import React, { useState, useEffect } from 'react';
import { 
  Menu, X, ExternalLink, Download, 
  Linkedin, Github, Twitter, MapPin, 
  Calendar, Phone, Mail, Award, BookOpen, 
  Briefcase, GraduationCap, ChevronRight, UserCircle,
  Zap, Code2, Database, Globe, Layout, Users, Sparkles, ArrowRight,
  Heart, Cloud
} from 'lucide-react';
import { 
  PERSONAL_INFO, SKILLS, EDUCATION, 
  CERTIFICATIONS, ACHIEVEMENTS, AFFILIATIONS, ICONS 
} from './constants';
import { SectionHeader } from './components/SectionHeader';
import { Assistant } from './components/Assistant';

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="relative min-h-screen">
      {/* Dynamic Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 px-6 ${
        scrolled ? 'py-4 translate-y-0' : 'py-8'
      }`}>
        <div className={`max-w-5xl mx-auto glass rounded-full px-8 py-3 flex justify-between items-center transition-all ${
          scrolled ? 'bg-white/70 shadow-xl border-slate-200/50' : 'bg-white/20 border-white/30'
        }`}>
          <div className="font-serif text-xl tracking-tight font-semibold flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-200 to-pink-200 blur-[2px] absolute -z-10 opacity-60"></div>
            Nivetha.
          </div>
          <div className="hidden md:flex gap-8 text-xs font-bold uppercase tracking-widest text-slate-600">
            {['home', 'about', 'skills', 'experience'].map(item => (
              <a key={item} href={`#${item}`} className="hover:text-indigo-600 transition-colors">
                {item}
              </a>
            ))}
          </div>
          <a href={`mailto:${PERSONAL_INFO.email}`} className="text-xs font-bold uppercase tracking-widest text-indigo-600 border-b border-indigo-200 hover:border-indigo-600 transition-all">
            Get in touch
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center pt-20 px-6">
        <div className="max-w-4xl w-full text-center relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-20 w-[120%] h-[120%] opacity-20 pointer-events-none">
            <div className="absolute top-0 right-1/4 w-96 h-96 bg-indigo-200 rounded-full blur-[120px] soft-float"></div>
            <div className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-pink-100 rounded-full blur-[100px] soft-float [animation-delay:2s]"></div>
          </div>

          <div className="mb-8 inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-[10px] font-bold uppercase tracking-[0.2em] text-indigo-600">
            <Sparkles className="w-3 h-3" /> Entry-level Professional
          </div>

          <h1 className="text-6xl md:text-8xl lg:text-9xl font-light text-slate-900 tracking-tighter mb-8">
            Nivetha <span className="italic font-normal text-gradient">B.</span>
          </h1>

          <p className="text-xl md:text-2xl font-light text-slate-500 max-w-2xl mx-auto leading-relaxed italic mb-12">
            "{PERSONAL_INFO.objective}"
          </p>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-8">
            <a href="#about" className="group flex items-center gap-4 text-sm font-bold uppercase tracking-widest text-slate-900">
              Explore Story 
              <div className="w-12 h-12 rounded-full glass flex items-center justify-center group-hover:bg-indigo-600 group-hover:text-white transition-all">
                <ArrowRight className="w-4 h-4" />
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* About & Featured Bento */}
      <section id="about" className="py-32 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-6">
          <div className="md:col-span-8 glass rounded-[3rem] p-12 relative overflow-hidden">
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-indigo-50 rounded-full blur-3xl opacity-50"></div>
            <SectionHeader title="Portrait" />
            <div className="grid md:grid-cols-2 gap-12 mt-4">
              <div className="space-y-6">
                <p className="text-lg text-slate-600 leading-relaxed font-light">
                  I bridge the gap between technical logic and elegant user experiences. Based in <span className="text-indigo-600 font-medium">Tirupur, India</span>, I spend my time exploring the boundaries of Computer Science and minimalist design.
                </p>
                <div className="flex gap-4">
                  {AFFILIATIONS.map((role, idx) => (
                    <div key={idx} className="px-4 py-2 rounded-full bg-slate-100 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                      {role}
                    </div>
                  ))}
                </div>
              </div>
              <div className="relative group">
                <div className="absolute inset-0 bg-indigo-200 rounded-[2rem] translate-x-3 translate-y-3 -z-10 group-hover:translate-x-1 group-hover:translate-y-1 transition-all duration-500"></div>
                <img 
                  src="https://picsum.photos/seed/nivetha-zen/800/800" 
                  alt="Nivetha" 
                  className="w-full aspect-square object-cover rounded-[2rem] grayscale-[0.5] hover:grayscale-0 transition-all duration-700"
                />
              </div>
            </div>
          </div>

          <div className="md:col-span-4 space-y-6">
            <div className="glass rounded-[3rem] p-8 flex flex-col justify-between h-[250px] bg-gradient-to-br from-indigo-50/50 to-white/30">
              <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center">
                <Award className="w-5 h-5 text-indigo-400" />
              </div>
              <div>
                <div className="text-4xl font-serif mb-1">100%</div>
                <div className="text-[10px] font-bold uppercase tracking-widest text-slate-400">SSLC Performance</div>
              </div>
            </div>
            <div className="glass rounded-[3rem] p-8 flex flex-col justify-between h-[250px] bg-gradient-to-br from-pink-50/50 to-white/30">
              <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center">
                <Cloud className="w-5 h-5 text-pink-400" />
              </div>
              <div>
                <div className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2">Primary Interest</div>
                <div className="text-2xl font-serif">Cloud Computing & Virtualization</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Expertise Mesh */}
      <section id="skills" className="py-32 bg-white/30">
        <div className="max-w-6xl mx-auto px-6">
          <SectionHeader title="Expertise" centered />
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {SKILLS.map((skill, i) => (
              <div key={i} className="group glass p-8 rounded-[2.5rem] text-center hover:bg-white transition-all duration-500 hover:scale-105">
                <div className="w-12 h-12 rounded-full bg-slate-50 flex items-center justify-center mx-auto mb-4 group-hover:bg-indigo-50 transition-colors">
                  {(ICONS as any)[skill.category] || <Zap className="w-5 h-5" />}
                </div>
                <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">{skill.category}</div>
                <div className="text-sm font-semibold text-slate-900 tracking-tight">{skill.name}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section id="experience" className="py-32 px-6">
        <div className="max-w-5xl mx-auto">
          <SectionHeader title="Timeline" />
          <div className="space-y-16">
            {EDUCATION.map((edu, i) => (
              <div key={i} className="flex flex-col md:flex-row gap-12 items-start group">
                <div className="md:w-1/4 pt-2">
                  <div className="text-sm font-bold uppercase tracking-widest text-indigo-400">{edu.period}</div>
                  <div className="text-[10px] font-bold uppercase tracking-widest text-slate-300 mt-1">{edu.score} achieved</div>
                </div>
                <div className="md:w-3/4 pb-16 border-b border-slate-100 group-last:border-0">
                  <h3 className="text-3xl font-serif text-slate-900 mb-3 group-hover:text-indigo-600 transition-colors">{edu.degree}</h3>
                  <div className="text-lg text-slate-500 font-light mb-4">{edu.institution}</div>
                  <p className="text-sm text-slate-400 leading-relaxed italic">
                    Focusing on core principles and adaptive learning strategies to contribute to organizational success.
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Ethereal */}
      <section id="contact" className="py-32 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-12">
            <h2 className="text-5xl md:text-7xl font-light text-slate-900 tracking-tight mb-8">
              Let's craft <span className="italic font-normal">together</span>.
            </h2>
          </div>
          <div className="flex flex-wrap justify-center gap-12">
            <div className="text-center">
              <div className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2">Digital Mail</div>
              <a href={`mailto:${PERSONAL_INFO.email}`} className="text-2xl font-serif text-slate-900 hover:text-indigo-600 transition-colors">{PERSONAL_INFO.email}</a>
            </div>
            <div className="text-center">
              <div className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2">Voice Call</div>
              <a href={`tel:${PERSONAL_INFO.phone}`} className="text-2xl font-serif text-slate-900 hover:text-indigo-600 transition-colors">{PERSONAL_INFO.phone}</a>
            </div>
          </div>

          <div className="mt-24 p-12 glass rounded-[3rem] bg-gradient-to-tr from-white/80 to-indigo-50/50">
             <div className="grid md:grid-cols-3 gap-12">
                <div>
                   <div className="font-serif text-lg mb-4">Born In.</div>
                   <div className="text-sm text-slate-500">{PERSONAL_INFO.dob}</div>
                </div>
                <div>
                   <div className="font-serif text-lg mb-4">Located At.</div>
                   <div className="text-sm text-slate-500 leading-relaxed">Tirupur, Tamil Nadu,<br/>India</div>
                </div>
                <div>
                   <div className="font-serif text-lg mb-4">Languages.</div>
                   <div className="text-sm text-slate-500">Tamil, English</div>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Footer Minimal */}
      <footer className="py-20 border-t border-slate-100 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
           <div className="font-serif text-2xl">Nivetha.</div>
           <div className="text-[10px] font-bold uppercase tracking-widest text-slate-400">© {new Date().getFullYear()} — Handcrafted with Ethereal aesthetics</div>
           <div className="flex gap-6">
             <a href="#" className="text-slate-400 hover:text-indigo-600 transition-colors"><Linkedin className="w-5 h-5" /></a>
             <a href="#" className="text-slate-400 hover:text-indigo-600 transition-colors"><Github className="w-5 h-5" /></a>
           </div>
        </div>
      </footer>

      <Assistant />
    </div>
  );
};

export default App;
