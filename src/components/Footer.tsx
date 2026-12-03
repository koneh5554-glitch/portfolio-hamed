import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../translations/LanguageContext';
import { profileData } from '../data/profile';
import { contactData } from '../data/contact';
import { ArrowUp, Mail, Phone, FileDown } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';

export const Footer: React.FC = () => {
  const { language, t } = useLanguage();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-amber-500/20 bg-[#060a12] py-12 text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          
          {/* Identity col */}
          <div className="md:col-span-2 flex flex-col gap-3">
            <div className="flex items-center gap-3">
              {/* Gold KH badge */}
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-400 via-amber-500 to-amber-700 flex items-center justify-center shadow-md shadow-amber-500/25">
                <span className="text-sm font-black text-slate-950 font-serif">KH</span>
              </div>
              <span className="text-lg font-bold text-white tracking-tight">
                {profileData.fullName}
              </span>
            </div>
            <p className="text-xs text-amber-400 font-semibold tracking-wide">
              Technicien Supérieur en Électronique, Informatique et Télécommunications
            </p>
            <p className="text-xs sm:text-sm text-slate-400 max-w-md leading-relaxed">
              {profileData.tagline[language]}
            </p>
            <div className="flex items-center gap-2 mt-2">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span className="text-xs font-medium text-emerald-400">
                {t.footer.statusText}
              </span>
            </div>
          </div>

          {/* Quick links */}
          <div className="flex flex-col gap-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-2">
              Pages du site
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <Link to="/" className="hover:text-amber-300 transition-colors">
                  {language === 'fr' ? 'Accueil' : 'Home'}
                </Link>
              </li>
              <li>
                <Link to="/projets" className="hover:text-amber-300 transition-colors">
                  {language === 'fr' ? 'Projets & Réalisations' : 'Projects'}
                </Link>
              </li>
              <li>
                <Link to="/stages" className="hover:text-amber-300 transition-colors">
                  {language === 'fr' ? 'Stages & Immersion' : 'Internships'}
                </Link>
              </li>
              <li>
                <Link to="/parcours" className="hover:text-amber-300 transition-colors">
                  {language === 'fr' ? 'Parcours & Compétences' : 'Background & Skills'}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-amber-300 transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Connect & Socials */}
          <div className="flex flex-col gap-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-2">
              {t.contact.title}
            </h4>
            <div className="flex flex-col gap-2.5 text-xs sm:text-sm">
              <a
                href={`mailto:${contactData.email}`}
                className="flex items-center gap-2 hover:text-amber-300 transition-colors truncate"
              >
                <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                <span className="truncate">{contactData.email}</span>
              </a>
              <a
                href={`tel:${contactData.phone.replace(/\s+/g, '')}`}
                className="flex items-center gap-2 hover:text-amber-300 transition-colors"
              >
                <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                <span>{contactData.phone}</span>
              </a>
              
              <div className="pt-2">
                <a
                  href="./docs/CV_KONE_HAMED.pdf"
                  download="CV_KONE_HAMED.pdf"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 text-slate-950 text-xs font-bold hover:scale-105 transition-all shadow-md shadow-amber-500/20"
                >
                  <FileDown className="w-3.5 h-3.5 text-slate-950" />
                  <span>CV Officiel (PDF)</span>
                </a>
              </div>

              <div className="flex items-center gap-2 mt-2">
                <a
                  href={contactData.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="p-2 rounded-xl bg-slate-800/60 border border-amber-500/20 text-amber-400 hover:text-white hover:border-amber-400 hover:bg-slate-700 transition-colors"
                >
                  <GithubIcon className="w-4 h-4" />
                </a>
                <a
                  href={contactData.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="p-2 rounded-xl bg-slate-800/60 border border-amber-500/20 text-amber-400 hover:text-white hover:border-amber-400 hover:bg-slate-700 transition-colors"
                >
                  <LinkedinIcon className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-amber-500/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © {new Date().getFullYear()} {profileData.fullName}. Tous droits réservés.
          </div>

          <div className="flex items-center gap-6">
            <span className="hidden sm:inline text-amber-500/60 font-semibold tracking-wider uppercase text-[10px]">
              Innovation • Excellence • Impact
            </span>

            <button
              onClick={scrollToTop}
              className="flex items-center gap-1.5 text-slate-400 hover:text-amber-400 transition-colors cursor-pointer"
            >
              <span>{t.footer.backToTop}</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
