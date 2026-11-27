import React from 'react';
import { ArrowUp } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="mt-8 pt-4 pb-6 border-t border-amber-500/15 text-xs text-slate-400">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Copyright */}
        <p className="text-slate-400 font-medium">
          &copy; {new Date().getFullYear()} Koné Hamed. Tous droits réservés.
        </p>

        {/* Motto / Values */}
        <div className="flex items-center gap-4 text-xs font-semibold tracking-wider text-amber-400/80 uppercase">
          <span>Innovation</span>
          <span className="text-amber-500/40">|</span>
          <span>Excellence</span>
          <span className="text-amber-500/40">|</span>
          <span>Impact</span>
        </div>

        {/* Scroll to top button */}
        <button
          onClick={scrollToTop}
          aria-label="Retour en haut"
          className="w-8 h-8 rounded-full bg-slate-900 border border-amber-500/30 text-amber-400 hover:text-slate-950 hover:bg-amber-400 hover:border-amber-400 flex items-center justify-center transition-all shadow-md shadow-amber-500/10 hover:scale-110 active:scale-95"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      </div>
    </footer>
  );
};
