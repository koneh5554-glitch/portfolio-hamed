import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '../translations/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { 
  Sun, 
  Moon, 
  Menu, 
  X, 
  FileDown, 
  FolderGit2,
  Briefcase,
  GraduationCap,
  Send,
  Home
} from 'lucide-react';
import { profileData } from '../data/profile';

export const Navbar: React.FC = () => {
  const { language, toggleLanguage, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: language === 'fr' ? 'Accueil' : 'Home', href: '/', icon: <Home className="w-3.5 h-3.5" /> },
    { label: language === 'fr' ? 'Projets' : 'Projects', href: '/projets', icon: <FolderGit2 className="w-3.5 h-3.5" /> },
    { label: language === 'fr' ? 'Stages' : 'Internships', href: '/stages', icon: <Briefcase className="w-3.5 h-3.5" /> },
    { label: language === 'fr' ? 'Parcours' : 'Background', href: '/parcours', icon: <GraduationCap className="w-3.5 h-3.5" /> },
    { label: language === 'fr' ? 'Contact' : 'Contact', href: '/contact', icon: <Send className="w-3.5 h-3.5" /> },
  ];

  const isActive = (href: string) => {
    if (href === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(href);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'glass-panel shadow-lg shadow-black/20 py-3'
          : 'bg-transparent py-4 sm:py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo / Brand — Gold Monogram KH */}
          <Link
            to="/"
            onClick={() => {
              setMobileMenuOpen(false);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-2.5 group"
          >
            {/* KH Monogram Badge */}
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-400 via-amber-500 to-amber-700 flex items-center justify-center shadow-md shadow-amber-500/30 group-hover:scale-105 transition-transform">
              <span className="text-xs font-black text-slate-950 tracking-tight font-serif">KH</span>
            </div>
            <span className="font-extrabold text-sm sm:text-base tracking-wide text-white group-hover:text-amber-300 transition-colors">
              {profileData.fullName}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-slate-300">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  to={link.href}
                  className={`transition-colors py-1 relative ${
                    active
                      ? 'text-amber-400 font-bold'
                      : 'hover:text-amber-300'
                  }`}
                >
                  <span>{link.label}</span>
                  {active && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-amber-400 to-amber-600 rounded-full" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Controls */}
          <div className="hidden sm:flex items-center gap-3">
            {/* Language Switch */}
            <button
              onClick={toggleLanguage}
              aria-label={t.lang.toggleLang}
              className="px-2.5 py-1 text-xs font-bold rounded-lg bg-slate-900/80 text-amber-400 hover:text-amber-300 border border-amber-500/30 hover:border-amber-400 transition-all cursor-pointer"
            >
              <span>{language.toUpperCase()}</span>
            </button>

            {/* Theme toggle */}
            <button
              onClick={toggleTheme}
              className="p-1.5 rounded-lg bg-slate-900/80 border border-amber-500/20 text-amber-400 hover:text-amber-300 transition-all"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* CV CTA */}
            <a
              href="./docs/CV_KONE_HAMED.pdf"
              download="CV_KONE_HAMED.pdf"
              className="inline-flex items-center gap-1.5 px-4 py-1.5 text-xs font-bold rounded-full bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 text-slate-950 shadow-md shadow-amber-500/20 hover:scale-105 hover:shadow-amber-500/35 transition-all"
            >
              <FileDown className="w-3.5 h-3.5 text-slate-950" />
              <span>CV</span>
            </a>
          </div>

          {/* Mobile hamburger button */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={toggleLanguage}
              className="px-2 py-1 text-xs font-bold rounded-lg bg-slate-900 text-amber-400 border border-amber-500/30"
            >
              {language.toUpperCase()}
            </button>
            <button
              onClick={toggleTheme}
              className="p-1.5 rounded-lg bg-slate-900 border border-amber-500/20 text-amber-400"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-amber-400 hover:bg-slate-800 border border-amber-500/20"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden glass-panel border-b border-amber-500/20 mt-2 py-4 px-6 shadow-2xl">
          <nav className="flex flex-col gap-1.5">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  to={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center gap-2.5 px-3 py-2 text-sm font-semibold rounded-xl transition-all ${
                    active
                      ? 'bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 text-slate-950'
                      : 'text-slate-300 hover:bg-slate-800/80 hover:text-amber-300'
                  }`}
                >
                  {link.icon}
                  <span>{link.label}</span>
                </Link>
              );
            })}

            <div className="pt-3 mt-2 border-t border-amber-500/20 flex flex-col gap-2">
              <a
                href="./docs/CV_KONE_HAMED.pdf"
                download="CV_KONE_HAMED.pdf"
                className="flex items-center justify-center gap-2 w-full py-2.5 text-xs font-bold rounded-full bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 text-slate-950 shadow-md"
              >
                <FileDown className="w-4 h-4" />
                <span>{language === 'fr' ? 'Télécharger mon CV (PDF)' : 'Download Resume (PDF)'}</span>
              </a>
              <Link
                to="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-2 w-full py-2.5 text-xs font-semibold rounded-full bg-slate-800 border border-amber-500/30 text-amber-400"
              >
                <Send className="w-4 h-4" />
                <span>{language === 'fr' ? 'Me contacter' : 'Contact me'}</span>
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
