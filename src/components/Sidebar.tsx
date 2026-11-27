import React, { useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { useLanguage } from '../translations/LanguageContext';
import { 
  Home, 
  User, 
  Cpu, 
  FolderGit2, 
  Briefcase, 
  GraduationCap, 
  Send,
  Menu,
  X,
  Mail,
  MessageCircle
} from 'lucide-react';
import { LinkedinIcon, GithubIcon } from './SocialIcons';
import { contactData } from '../data/contact';

export const Sidebar: React.FC = () => {
  const { language } = useLanguage();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { label: language === 'fr' ? 'Accueil' : 'Home', path: '/', icon: Home },
    { label: language === 'fr' ? 'À propos' : 'About', path: '/parcours', icon: User },
    { label: language === 'fr' ? 'Compétences' : 'Skills', path: '/parcours#competences', icon: Cpu },
    { label: language === 'fr' ? 'Projets' : 'Projects', path: '/projets', icon: FolderGit2 },
    { label: language === 'fr' ? 'Expérience' : 'Experience', path: '/stages', icon: Briefcase },
    { label: language === 'fr' ? 'Formation' : 'Education', path: '/parcours#formation', icon: GraduationCap },
    { label: language === 'fr' ? 'Contact' : 'Contact', path: '/contact', icon: Send },
  ];

  const isActive = (itemPath: string) => {
    if (itemPath === '/') {
      return location.pathname === '/';
    }
    const cleanPath = itemPath.split('#')[0];
    return location.pathname.startsWith(cleanPath);
  };

  const closeMobile = () => setMobileOpen(false);

  return (
    <>
      {/* Top Mobile Bar */}
      <header className="lg:hidden sticky top-0 z-50 bg-[#0a0f1d]/95 backdrop-blur-md border-b border-amber-500/20 px-4 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <div className="relative w-10 h-10 rounded-full bg-gradient-to-tr from-amber-600 via-amber-400 to-amber-200 p-[2px] shadow-md shadow-amber-500/20">
            <div className="w-full h-full rounded-full bg-[#0a0f1d] flex items-center justify-center">
              <span className="text-amber-400 font-serif font-black text-sm tracking-wider">KH</span>
            </div>
          </div>
          <div>
            <div className="text-sm font-black text-white tracking-wider">KONÉ HAMED</div>
            <div className="text-[10px] text-amber-400/90 font-medium line-clamp-1">Technicien Supérieur EIT</div>
          </div>
        </Link>
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="p-2 rounded-lg bg-slate-900 border border-amber-500/30 text-amber-400 hover:text-white transition-colors"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </header>

      {/* Backdrop for mobile */}
      {mobileOpen && (
        <div 
          onClick={closeMobile}
          className="fixed inset-0 bg-black/70 backdrop-blur-xs z-40 lg:hidden"
        />
      )}

      {/* Main Sidebar */}
      <aside
        className={`fixed top-0 bottom-0 left-0 z-50 w-72 bg-[#080d19] border-r border-amber-500/20 flex flex-col justify-between transition-transform duration-300 ease-in-out lg:translate-x-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Top Header & Monogram */}
        <div className="p-6 pb-2">
          {/* Logo KH */}
          <div className="flex flex-col items-center text-center">
            <div className="relative mb-3 group">
              {/* Outer Golden Glow Orbit */}
              <div className="w-20 h-20 rounded-full border border-amber-500/30 p-1 flex items-center justify-center relative shadow-[0_0_20px_rgba(245,158,11,0.25)]">
                {/* Golden Arc Accent */}
                <svg className="absolute -inset-1 w-[88px] h-[88px] pointer-events-none -rotate-45" viewBox="0 0 100 100">
                  <path
                    d="M 20,50 A 30,30 0 1,1 80,50"
                    fill="none"
                    stroke="url(#goldGradient)"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                  <defs>
                    <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#fef08a" />
                      <stop offset="50%" stopColor="#f59e0b" />
                      <stop offset="100%" stopColor="#b45309" />
                    </linearGradient>
                  </defs>
                </svg>

                {/* Monogram circle */}
                <div className="w-full h-full rounded-full bg-gradient-to-b from-[#151f32] to-[#0c1220] flex items-center justify-center border border-amber-400/40 shadow-inner">
                  <span className="text-2xl font-serif font-black tracking-widest bg-gradient-to-br from-amber-200 via-amber-400 to-amber-600 bg-clip-text text-transparent">
                    KH
                  </span>
                </div>
              </div>
            </div>

            {/* Name */}
            <h1 className="text-lg font-black tracking-wider text-white">
              KONÉ HAMED
            </h1>

            {/* Subtitle / Role (Strictly Technicien Supérieur) */}
            <p className="text-[11px] font-medium text-amber-400/90 leading-snug mt-1 max-w-[210px]">
              Technicien Supérieur en Électronique, Informatique et Télécommunications
            </p>
          </div>

          {/* Thin separator */}
          <div className="w-full h-px bg-gradient-to-r from-transparent via-amber-500/30 to-transparent my-4" />

          {/* Navigation Menu */}
          <nav className="space-y-1.5">
            {navItems.map((item) => {
              const active = isActive(item.path);
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.label}
                  to={item.path}
                  onClick={closeMobile}
                  className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-full text-xs font-semibold tracking-wide transition-all duration-200 ${
                    active
                      ? 'bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 text-slate-950 font-bold shadow-lg shadow-amber-500/25 scale-[1.02]'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800/60 hover:border-amber-500/30 border border-transparent'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${active ? 'text-slate-950' : 'text-amber-400'}`} />
                  <span>{item.label}</span>
                </NavLink>
              );
            })}
          </nav>
        </div>

        {/* Bottom Section: Quote, Socials, Golden Ribbon */}
        <div className="relative p-6 pt-2 overflow-hidden">
          {/* Quote in Gold Italics */}
          <div className="text-center mb-4">
            <p className="font-serif italic text-xs text-amber-300/90 tracking-wide">
              &ldquo;Innover aujourd&apos;hui, bâtir demain.&rdquo;
            </p>
          </div>

          {/* Social Icons Row */}
          <div className="flex items-center justify-center gap-2.5 mb-2 relative z-10">
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="w-8 h-8 rounded-full bg-slate-900/80 border border-amber-500/30 flex items-center justify-center text-amber-400 hover:text-white hover:border-amber-400 hover:bg-amber-500/20 transition-all"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>
            <a
              href={contactData.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="w-8 h-8 rounded-full bg-slate-900/80 border border-amber-500/30 flex items-center justify-center text-amber-400 hover:text-white hover:border-amber-400 hover:bg-amber-500/20 transition-all"
            >
              <GithubIcon className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${contactData.email}`}
              aria-label="Email"
              className="w-8 h-8 rounded-full bg-slate-900/80 border border-amber-500/30 flex items-center justify-center text-amber-400 hover:text-white hover:border-amber-400 hover:bg-amber-500/20 transition-all"
            >
              <Mail className="w-4 h-4" />
            </a>
            <a
              href={`https://wa.me/${contactData.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="w-8 h-8 rounded-full bg-slate-900/80 border border-amber-500/30 flex items-center justify-center text-amber-400 hover:text-white hover:border-amber-400 hover:bg-amber-500/20 transition-all"
            >
              <MessageCircle className="w-4 h-4" />
            </a>
          </div>

          {/* Decorative Golden Curved Ribbon Accent (Bottom Left) */}
          <div className="absolute -bottom-6 -left-6 w-32 h-24 pointer-events-none opacity-40">
            <svg viewBox="0 0 120 100" fill="none" className="w-full h-full">
              <path
                d="M -10,100 C 20,70 60,60 120,40"
                stroke="url(#ribbonGold)"
                strokeWidth="12"
                strokeLinecap="round"
              />
              <path
                d="M -20,110 C 30,85 70,75 130,55"
                stroke="url(#ribbonGold2)"
                strokeWidth="6"
                strokeLinecap="round"
              />
              <defs>
                <linearGradient id="ribbonGold" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#f59e0b" />
                  <stop offset="100%" stopColor="#b45309" />
                </linearGradient>
                <linearGradient id="ribbonGold2" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#fef08a" />
                  <stop offset="100%" stopColor="#f59e0b" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        </div>
      </aside>
    </>
  );
};
