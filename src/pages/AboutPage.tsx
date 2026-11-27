import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '../translations/LanguageContext';
import { profileData } from '../data/profile';
import { educationData } from '../data/education';
import { skillsData } from '../data/skills';
import { leadershipData } from '../data/leadership';
import { documentsData } from '../data/documents';
import avatarImg from '../assets/avatar.jpg';
import { 
  GraduationCap, 
  Code2, 
  Cpu, 
  Server, 
  Radio, 
  Database, 
  CheckCircle2, 
  FileDown, 
  Sparkles, 
  ArrowRight,
  BookOpen,
  Trophy,
  Users
} from 'lucide-react';

export const AboutPage: React.FC = () => {
  const { language } = useLanguage();
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const elem = document.querySelector(location.hash);
      if (elem) {
        elem.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [location]);

  const getSkillCategoryIcon = (icon: string) => {
    switch (icon) {
      case 'Code2':
        return <Code2 className="w-4 h-4 text-amber-400" />;
      case 'Cpu':
        return <Cpu className="w-4 h-4 text-amber-400" />;
      case 'Server':
        return <Server className="w-4 h-4 text-amber-400" />;
      case 'Radio':
        return <Radio className="w-4 h-4 text-amber-400" />;
      case 'Database':
        return <Database className="w-4 h-4 text-amber-400" />;
      default:
        return <Sparkles className="w-4 h-4 text-amber-400" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="navy-card rounded-2xl p-6 sm:p-8 relative overflow-hidden">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-amber-500/10 text-amber-400 border border-amber-500/30 mb-2">
          <BookOpen className="w-4 h-4" />
          <span>Profil, Formation & Compétences</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
          {language === 'fr' ? 'Parcours & Savoir-Faire' : 'Background & Skillset'}
        </h1>
        <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl leading-relaxed">
          {profileData.tagline[language]}
        </p>
      </div>

      {/* Presentation & Identity Card */}
      <div className="navy-card rounded-2xl p-6 sm:p-8 border border-amber-500/20">
        <div className="flex flex-col lg:flex-row gap-6 items-start">
          <div className="relative w-32 h-40 sm:w-40 sm:h-48 rounded-xl overflow-hidden shrink-0 border-2 border-amber-500/40 shadow-xl bg-slate-900 mx-auto lg:mx-0">
            <img
              src={avatarImg}
              alt="Koné Hamed"
              className="w-full h-full object-cover object-top"
            />
            <span className="absolute bottom-1 left-1 right-1 py-0.5 rounded bg-slate-950/90 text-center text-[10px] font-bold text-amber-400">
              INP-HB Yamoussoukro
            </span>
          </div>

          <div className="flex-1 space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-500/10 text-amber-300 border border-amber-500/30">
                INP-HB • ESI • STIC • EIT
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-slate-900 text-slate-300 border border-slate-700">
                2ème année Technicien Supérieur
              </span>
            </div>

            <h2 className="text-lg sm:text-xl font-bold text-white">
              Une vision transverse : Informatique, Électronique & Télécommunications
            </h2>

            <div className="space-y-2 text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
              <p>{profileData.fullBio.paragraph1[language]}</p>
              <p>{profileData.fullBio.paragraph2[language]}</p>
              <p>{profileData.fullBio.paragraph3[language]}</p>
            </div>
          </div>
        </div>

        {/* 3 Highlights */}
        <div className="mt-6 pt-5 border-t border-amber-500/15 grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="p-3.5 rounded-xl bg-slate-900 border border-amber-500/20">
            <div className="text-xs font-bold text-amber-400 uppercase tracking-wider mb-1">
              Double Compétence
            </div>
            <div className="text-xs text-slate-300">
              Systèmes embarqués (Arduino, ESP32) & Développement Logiciel (Web, Python, C)
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-900 border border-amber-500/20">
            <div className="text-xs font-bold text-amber-400 uppercase tracking-wider mb-1">
              Pragmatisme Terrain
            </div>
            <div className="text-xs text-slate-300">
              Sécurité incendie industrielle, câblage réseaux et immersion en entreprise
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-900 border border-amber-500/20">
            <div className="text-xs font-bold text-amber-400 uppercase tracking-wider mb-1">
              Disponibilité
            </div>
            <div className="text-xs text-slate-300">
              {profileData.status.subtext[language]}
            </div>
          </div>
        </div>
      </div>

      {/* Section: Academic Formation */}
      <div id="formation" className="space-y-4">
        <div className="flex items-center gap-2.5 pb-2 border-b border-amber-500/20">
          <div className="p-2 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-400">
            <GraduationCap className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-white">
              {language === 'fr' ? 'Formation Académique' : 'Academic Education'}
            </h2>
            <p className="text-xs text-slate-400">
              Institut National Polytechnique Félix Houphouët-Boigny & Cursus Scientifique
            </p>
          </div>
        </div>

        <div className="space-y-4">
          {educationData.map((edu) => (
            <div
              key={edu.id}
              className="navy-card rounded-2xl p-5 sm:p-6 border border-amber-500/20"
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 mb-3">
                <div>
                  <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-500/10 text-amber-300 border border-amber-500/25 mb-1.5">
                    {edu.degree[language]}
                  </span>
                  <h3 className="text-base font-bold text-white">
                    {edu.specialty[language]}
                  </h3>
                  <p className="text-xs font-medium text-amber-400 mt-0.5">
                    {edu.institution} {edu.school ? `— ${edu.school}` : ''}
                  </p>
                </div>
                <span className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-slate-900 border border-amber-500/20 text-slate-300 whitespace-nowrap self-start">
                  {edu.period}
                </span>
              </div>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-3">
                {edu.description[language]}
              </p>

              {edu.keyPoints && edu.keyPoints[language].length > 0 && (
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-3 border-t border-amber-500/15">
                  {edu.keyPoints[language].map((kp, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 mt-0.5 shrink-0" />
                      <span>{kp}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Section: Technical Skills */}
      <div id="competences" className="space-y-4">
        <div className="flex items-center gap-2.5 pb-2 border-b border-amber-500/20">
          <div className="p-2 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-400">
            <Cpu className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-white">
              {language === 'fr' ? 'Compétences Techniques Détaillées' : 'Detailed Technical Skills'}
            </h2>
            <p className="text-xs text-slate-400">
              Technologies, langages et outils maîtrisés
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {skillsData.map((category) => (
            <div
              key={category.id}
              className="navy-card rounded-2xl p-5 border border-amber-500/20"
            >
              <div className="flex items-center gap-2.5 mb-3 pb-2.5 border-b border-amber-500/15">
                <div className="p-1.5 rounded-lg bg-slate-900 border border-amber-500/30">
                  {getSkillCategoryIcon(category.icon)}
                </div>
                <h3 className="text-xs font-bold text-white">
                  {category.title[language]}
                </h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, idx) => (
                  <div
                    key={idx}
                    className={`px-2.5 py-1 rounded-lg text-xs font-medium flex items-center justify-between gap-2 border ${
                      skill.highlighted
                        ? 'bg-amber-500/15 text-amber-300 border-amber-500/40 font-semibold'
                        : 'bg-slate-900 text-slate-300 border-slate-700/60'
                    }`}
                  >
                    <span>{skill.name}</span>
                    <span className="text-[10px] text-slate-400">
                      {skill.level[language]}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Section: Leadership & Community */}
      <div className="space-y-4">
        <div className="flex items-center gap-2.5 pb-2 border-b border-amber-500/20">
          <div className="p-2 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-400">
            <Trophy className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-white">
              {language === 'fr' ? 'Engagement Associatif & Responsabilités' : 'Community & Leadership'}
            </h2>
            <p className="text-xs text-slate-400">
              {leadershipData.organization[language]}
            </p>
          </div>
        </div>

        <div className="space-y-3">
          {leadershipData.positions.map((pos, idx) => (
            <div
              key={idx}
              className="navy-card rounded-2xl p-5 border border-amber-500/20"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-1.5">
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-amber-400" />
                  <h3 className="text-sm font-bold text-white">
                    {pos.title[language]}
                  </h3>
                </div>
                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-lg bg-slate-900 border border-amber-500/20 text-slate-300 self-start sm:self-auto">
                  {pos.period}
                </span>
              </div>
              <p className="text-xs font-semibold text-amber-400 mb-1.5">
                {pos.organization[language]}
              </p>
              <p className="text-xs text-slate-300 leading-relaxed font-normal">
                {pos.description[language]}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Section: Official Resume Download Banner */}
      <div className="navy-card rounded-2xl p-6 border border-amber-500/30 bg-gradient-to-r from-[#0d1424] via-[#10192d] to-[#0d1424]">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-500/10 text-amber-400 border border-amber-500/30 mb-2">
              <FileDown className="w-3.5 h-3.5" />
              <span>Documents Officiels</span>
            </div>
            <h2 className="text-base sm:text-lg font-bold text-white mb-1">
              {language === 'fr' ? 'Télécharger mon Curriculum Vitæ' : 'Download My Official Resume'}
            </h2>
            <p className="text-xs text-slate-300 max-w-xl">
              Consultez la synthèse officielle de mes compétences et réalisations, au format PDF certifié.
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            {documentsData.filter(d => d.available).map((doc) => (
              <a
                key={doc.id}
                href={doc.fileUrl}
                download={doc.filename}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 text-slate-950 font-bold text-xs shadow-md hover:scale-105 transition-all"
              >
                <FileDown className="w-3.5 h-3.5 text-slate-950" />
                <span>{doc.filename.endsWith('.pdf') ? 'Télécharger PDF (265 Ko)' : 'Format Word DOCX'}</span>
              </a>
            ))}
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900 border border-amber-500/30 text-amber-400 hover:text-white font-semibold text-xs transition-all"
            >
              <span>Me contacter</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
