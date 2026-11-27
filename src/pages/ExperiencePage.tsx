import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../translations/LanguageContext';
import { experiencesData } from '../data/experience';
import { 
  Briefcase, 
  Building2, 
  Calendar, 
  MapPin, 
  CheckCircle2, 
  ShieldCheck, 
  Wrench, 
  Sparkles, 
  ArrowRight,
  Flame,
  Globe,
  Settings2
} from 'lucide-react';

export const ExperiencePage: React.FC = () => {
  const { language } = useLanguage();

  const getExperienceIcon = (id: string) => {
    switch (id) {
      case 'stage-aeg':
        return <Flame className="w-5 h-5 text-amber-400" />;
      case 'stage-mandigo':
        return <Globe className="w-5 h-5 text-amber-400" />;
      default:
        return <Settings2 className="w-5 h-5 text-amber-400" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="navy-card rounded-2xl p-6 sm:p-8 relative overflow-hidden">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-amber-500/10 text-amber-400 border border-amber-500/30 mb-2">
          <Briefcase className="w-4 h-4" />
          <span>Immersion & Pratique Terrain</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
          {language === 'fr' ? 'Mes Stages & Expériences' : 'Internships & Experience'}
        </h1>
        <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl leading-relaxed">
          {language === 'fr'
            ? "Une solide expérience pratique acquise sur le terrain : du développement web à la sécurité industrielle, en passant par le comité logistique du BDE INP-HB."
            : "Hands-on experience gained in the field: from full-stack web development to industrial safety and BDE INP-HB student leadership."}
        </p>
      </div>

      {/* Experience Cards */}
      <div className="space-y-6">
        {experiencesData.map((exp) => (
          <div
            key={exp.id}
            className="navy-card rounded-2xl p-6 sm:p-8 border border-amber-500/20 relative overflow-hidden"
          >
            {/* Subtle Gold accent bar on the left */}
            <div className="absolute top-0 left-0 w-1.5 h-full bg-gradient-to-b from-amber-400 to-amber-600" />

            {/* Header Info */}
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 border-b border-amber-500/15">
              <div className="flex items-start gap-3.5">
                <div className="p-3 rounded-xl bg-slate-900 border border-amber-500/30 mt-1">
                  {getExperienceIcon(exp.id)}
                </div>
                <div>
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-500/10 text-amber-300 border border-amber-500/25 mb-1.5">
                    <ShieldCheck className="w-3 h-3 text-amber-400" />
                    <span>{exp.badge[language]}</span>
                  </div>
                  <h2 className="text-lg sm:text-xl font-black text-white">
                    {exp.role[language]}
                  </h2>
                  <div className="flex items-center gap-2 mt-1 text-xs sm:text-sm font-bold text-amber-400">
                    <Building2 className="w-4 h-4" />
                    <span>{exp.company}</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:items-end gap-1.5 text-xs text-slate-400">
                <span className="flex items-center gap-1.5 bg-slate-900 px-3 py-1.5 rounded-lg border border-amber-500/20 text-slate-300 font-medium">
                  <Calendar className="w-3.5 h-3.5 text-amber-400" />
                  <span>{exp.period[language]}</span>
                </span>
                <span className="flex items-center gap-1.5 font-medium text-slate-400">
                  <MapPin className="w-3.5 h-3.5 text-amber-400" />
                  <span>{exp.location[language]}</span>
                </span>
              </div>
            </div>

            {/* Description */}
            <p className="mt-4 text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
              {exp.description[language]}
            </p>

            {/* Real Tasks / Missions */}
            <div className="mt-6">
              <h3 className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-2 mb-3">
                <CheckCircle2 className="w-4 h-4 text-amber-400" />
                <span>Missions et réalisations clés</span>
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                {exp.tasks[language].map((task: string, idx: number) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-900/70 border border-amber-500/15"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 shrink-0" />
                    <span className="text-xs text-slate-300 leading-relaxed font-normal">
                      {task}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Technologies Used */}
            <div className="mt-6 pt-4 border-t border-amber-500/15">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2 mb-3">
                <Wrench className="w-3.5 h-3.5 text-amber-400" />
                <span>Outils & Technologies mobilisés</span>
              </h3>
              <div className="flex flex-wrap gap-2">
                {exp.technologies.map((tech, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-900 border border-amber-500/25 text-amber-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Skills Acquired */}
            {exp.skillsAcquired && exp.skillsAcquired[language] && (
              <div className="mt-6 p-4 rounded-xl bg-amber-500/10 border border-amber-500/25 flex items-start gap-3">
                <Sparkles className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-amber-300 mb-1">
                    Compétences & Réflexes Acquis
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1 text-xs text-slate-300">
                    {exp.skillsAcquired[language].map((skill: string, idx: number) => (
                      <li key={idx} className="flex items-center gap-1.5">
                        <span className="text-amber-400">•</span>
                        <span>{skill}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Bottom CTA to contact */}
      <div className="navy-card rounded-2xl p-6 border border-amber-500/20 text-center flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-left">
          <h3 className="text-base font-bold text-white">
            Vous recherchez un profil polyvalent et engagé ?
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Actuellement disponible pour des opportunités de stage, alternance et premier emploi.
          </p>
        </div>
        <Link
          to="/contact"
          className="px-5 py-2.5 rounded-full bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 text-slate-950 font-bold text-xs shadow-md hover:scale-105 transition-all flex items-center gap-2 shrink-0"
        >
          <span>Me contacter</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
};
