import React from 'react';
import { Link } from 'react-router-dom';
import avatarImg from '../assets/avatar.png';
import { useLanguage } from '../translations/LanguageContext';
import { profileData } from '../data/profile';
import { contactData } from '../data/contact';
import { projectsData } from '../data/projects';
import { experiencesData } from '../data/experience';
import { ProjectCard } from '../components/ProjectCard';
import { 
  ArrowUpRight, 
  Send, 
  FileDown, 
  Globe, 
  Building2, 
  CheckCircle2, 
  Cpu, 
  Radio, 
  ArrowRight 
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../components/SocialIcons';

export const HomePage: React.FC = () => {
  const { language } = useLanguage();

  const featuredProjects = projectsData.slice(0, 3);
  const featuredExperiences = experiencesData.slice(0, 2);

  const techStack = [
    'HTML5',
    'CSS3',
    'JavaScript',
    'Python',
    'Django',
    'PHP',
    'Arduino',
    'ESP32',
    'Linux',
    'ThingsBoard',
    'Git',
    'GitHub',
  ];

  return (
    <div className="relative overflow-hidden bg-[#070b14] text-slate-100">
      
      {/* ============================================================ */}
      {/* 1. HERO SECTION (Jensen Omega Clean Minimalist Dark Style)   */}
      {/* ============================================================ */}
      <section className="relative min-h-[88vh] flex items-center justify-center pt-28 pb-16 overflow-hidden">
        
        {/* Soft radial glow behind portrait */}
        <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-96 h-96 bg-amber-500/10 rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            
            {/* Left Column: Headlines & CTAs */}
            <div className="lg:col-span-7 flex flex-col items-start text-left z-10">
              
              {/* Greeting */}
              <div className="text-2xl sm:text-3xl font-extrabold text-white mb-2 flex items-center gap-1.5">
                <span>Hello</span>
                <span className="text-amber-400 text-4xl leading-none">.</span>
              </div>

              {/* Sub-greeting with horizontal line */}
              <div className="flex items-center gap-3 mb-4">
                <span className="w-10 h-[2px] bg-amber-400" />
                <span className="text-base sm:text-lg font-medium text-slate-300">
                  {language === 'fr' ? "Je suis Hamed" : "I'm Hamed"}
                </span>
              </div>

              {/* Main Headline: TECHNICIEN SUPÉRIEUR EIT */}
              <h1 className="text-4xl sm:text-6xl lg:text-6xl font-black text-white tracking-tight leading-[1.1] mb-2">
                Technicien Supérieur
              </h1>
              
              <div className="text-2xl sm:text-4xl font-extrabold text-slate-300 mb-6">
                EIT & Développeur Informatique
              </div>

              {/* Brief presentation */}
              <p className="text-sm sm:text-base text-slate-400 font-normal leading-relaxed mb-8 max-w-lg">
                {language === 'fr' 
                  ? "Élève Technicien Supérieur à l'INP-HB (ESI). Je conçois et développe des solutions concrètes associant systèmes embarqués, IoT et programmation logicielle."
                  : "Higher Technician student in EIT at INP-HB (ESI). I engineer practical solutions bridging embedded hardware, IoT, and full-stack software development."}
              </p>

              {/* Buttons: Got a project? / My resume */}
              <div className="flex flex-wrap items-center gap-4 mb-8">
                <Link
                  to="/contact"
                  className="px-7 py-3 rounded-xl bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 hover:from-amber-300 hover:to-amber-500 text-slate-950 font-bold text-sm shadow-lg shadow-amber-500/25 transition-all hover:scale-105 active:scale-95"
                >
                  {language === 'fr' ? 'Me contacter' : 'Got a project?'}
                </Link>

                <a
                  href="./docs/CV_KONE_HAMED_EIT.pdf"
                  download="CV_KONE_HAMED_EIT.pdf"
                  className="px-7 py-3 rounded-xl bg-transparent hover:bg-white/5 text-slate-200 hover:text-white font-bold text-sm border border-slate-700 hover:border-amber-500 transition-all"
                >
                  {language === 'fr' ? 'Mon CV (PDF)' : 'My resume'}
                </a>
              </div>

              {/* Social profiles & GitHub / LinkedIn */}
              <div className="flex items-center gap-4 text-xs font-semibold text-slate-400 pt-2">
                <span className="text-slate-500 uppercase tracking-wider text-[11px] font-bold">Réseaux :</span>
                <a
                  href={contactData.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 hover:text-amber-400 hover:border-amber-500/40 transition-colors"
                >
                  <GithubIcon className="w-3.5 h-3.5" />
                  <span>GitHub</span>
                </a>
                <a
                  href={contactData.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 hover:text-amber-400 hover:border-amber-500/40 transition-colors"
                >
                  <LinkedinIcon className="w-3.5 h-3.5" />
                  <span>LinkedIn</span>
                </a>
              </div>

            </div>

            {/* Right Column: Framed Portrait (Gold & Navy Luxury Style) */}
            <div className="lg:col-span-5 flex justify-center items-center relative">
              <div className="relative w-72 sm:w-80 lg:w-[340px]">
                {/* Ambient gold glow behind frame */}
                <div className="absolute -inset-3 bg-gradient-to-tr from-amber-500/20 via-amber-400/5 to-transparent rounded-[2rem] blur-2xl pointer-events-none" />

                {/* Decorative corner accents */}
                <div className="absolute -top-2 -left-2 w-8 h-8 border-t-2 border-l-2 border-amber-400 rounded-tl-2xl pointer-events-none" />
                <div className="absolute -bottom-2 -right-2 w-8 h-8 border-b-2 border-r-2 border-amber-400 rounded-br-2xl pointer-events-none" />

                {/* Main Frame */}
                <div className="relative rounded-3xl p-2 bg-gradient-to-b from-amber-400/30 via-amber-500/10 to-[#0d1424] border border-amber-400/40 shadow-[0_20px_50px_rgba(0,0,0,0.6)]">
                  <div className="aspect-[4/5] w-full rounded-2xl overflow-hidden bg-[#0a0f1c] relative">
                    <img
                      src={avatarImg}
                      alt={`${profileData.fullName} (${profileData.pseudonym})`}
                      className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#070b14]/80 via-[#070b14]/20 to-transparent pointer-events-none" />
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 2. TECH STACK STRIP (Subtle horizontal bar below hero)       */}
      {/* ============================================================ */}
      <section className="py-5 bg-[#060a12] border-y border-amber-500/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center sm:justify-between gap-4 text-xs sm:text-sm font-semibold text-slate-400">
            {techStack.map((tech, idx) => (
              <span
                key={idx}
                className="hover:text-amber-400 transition-colors cursor-default"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 3. ABOUT ME SECTION (Exact split replica from screenshot)     */}
      {/* ============================================================ */}
      <section className="py-24 relative bg-[#070b14]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column: 3 Services / Capabilities with Vertical Line */}
            <div className="lg:col-span-5 relative pl-6">
              
              {/* Vertical accent line with 3 nodes */}
              <div className="absolute left-0 top-3 bottom-3 w-[2px] bg-amber-400">
                <span className="absolute -left-[5px] top-0 w-3 h-3 rounded-full bg-amber-400" />
                <span className="absolute -left-[5px] top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-amber-400" />
                <span className="absolute -left-[5px] bottom-0 w-3 h-3 rounded-full bg-amber-400" />
              </div>

              <div className="space-y-10">
                {/* Service 1 */}
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-xl bg-[#0d1424] border border-amber-500/20 text-amber-400">
                    <Cpu className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white">
                      Systèmes Embarqués & Robotique
                    </h3>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Arduino, ESP32, capteurs, actionneurs, régulation moteur
                    </p>
                  </div>
                </div>

                {/* Service 2 */}
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-xl bg-[#0d1424] border border-amber-500/20 text-amber-400">
                    <Radio className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white">
                      IoT & Télémétrie
                    </h3>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Balises GPS connectées, SIM808, ThingsBoard, MQTT
                    </p>
                  </div>
                </div>

                {/* Service 3 */}
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-xl bg-[#0d1424] border border-amber-500/20 text-amber-400">
                    <Globe className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white">
                      Développement Web & Logiciel
                    </h3>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Python/Django, PHP, MySQL, React, architectures robustes
                    </p>
                  </div>
                </div>
              </div>

            </div>

            {/* Right Column: Bio Statement & Stats (Screenshot replica) */}
            <div className="lg:col-span-7 flex flex-col items-start text-left">
              
              {/* Header: About me . */}
              <div className="text-3xl sm:text-4xl font-extrabold text-white mb-6 flex items-center gap-1">
                <span>About me</span>
                <span className="text-amber-400 text-4xl leading-none">.</span>
              </div>

              {/* Bio narrative */}
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-6 font-normal">
                {language === 'fr'
                  ? "Élève Technicien Supérieur en fin de cycle EIT (Électronique, Informatique et Télécommunications) à l'École Supérieure d'Industrie (INP-HB Yamoussoukro). Fort de stages d'application en sécurité incendie (système PACIFIC / SSI), de pratique du développement web et de 2 ans d'apprentissage en atelier électromécanique, j'associe la rigueur du terrain à la précision du code."
                  : "Final-year Higher Technician student in EIT at INP-HB (ESI). Combining industrial fire safety experience, web development, and 2 years of automotive electromechanics training, I blend hands-on field troubleshooting with disciplined software engineering."}
              </p>

              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed mb-10">
                {profileData.tagline[language]}
              </p>

              {/* 3 Stats (Screenshot replica: 120+, 95%, 10+) */}
              <div className="grid grid-cols-3 gap-6 sm:gap-12 w-full pt-6 border-t border-amber-500/15">
                <div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-white">
                    08 <span className="text-amber-400">+</span>
                  </div>
                  <div className="text-xs text-slate-400 mt-1">
                    {language === 'fr' ? 'Projets Réalisés' : 'Completed Projects'}
                  </div>
                </div>

                <div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-white">
                    100 <span className="text-amber-400">%</span>
                  </div>
                  <div className="text-xs text-slate-400 mt-1">
                    {language === 'fr' ? 'Rigueur & Fiabilité' : 'Dedication & Rigor'}
                  </div>
                </div>

                <div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-white">
                    03 <span className="text-amber-400">+</span>
                  </div>
                  <div className="text-xs text-slate-400 mt-1">
                    {language === 'fr' ? 'Années de Terrain' : 'Years of Field Exp.'}
                  </div>
                </div>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* ============================================================ */}
      {/* 4. PROJECTS SECTION (Screenshot replica with vertical line)   */}
      {/* ============================================================ */}
      <section className="py-24 relative bg-[#060a12]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
            <div>
              {/* Title with vertical amber bar */}
              <div className="flex items-center gap-3">
                <span className="w-1.5 h-8 bg-amber-400 rounded-full" />
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight flex items-center gap-1">
                  <span>Projects</span>
                  <span className="text-amber-400">.</span>
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-slate-400 mt-2 pl-4">
                {language === 'fr' ? 'Aperçu de mes réalisations techniques avec fiches complètes' : 'Technical achievements and engineering projects'}
              </p>
            </div>

            <Link
              to="/projets"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0d1424] hover:bg-gradient-to-r hover:from-amber-400 hover:via-amber-500 hover:to-amber-600 text-slate-300 hover:text-slate-950 font-bold text-xs border border-amber-500/20 hover:border-amber-400 transition-all self-start sm:self-auto"
            >
              <span>{language === 'fr' ? 'Voir tous les projets' : 'View all projects'}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Grid of 3 featured projects with cover images */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>

        </div>
      </section>

      {/* ============================================================ */}
      {/* 5. STAGES & EXPÉRIENCES SECTION                              */}
      {/* ============================================================ */}
      <section className="py-24 relative bg-[#070b14]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
            <div>
              <div className="flex items-center gap-3">
                <span className="w-1.5 h-8 bg-amber-400 rounded-full" />
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight flex items-center gap-1">
                  <span>Stages & Expériences</span>
                  <span className="text-amber-400">.</span>
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-slate-400 mt-2 pl-4">
                {language === 'fr' ? 'Immersion professionnelle en entreprise et pratique terrain' : 'Professional internships and technical practice'}
              </p>
            </div>

            <Link
              to="/stages"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0d1424] hover:bg-gradient-to-r hover:from-amber-400 hover:via-amber-500 hover:to-amber-600 text-slate-300 hover:text-slate-950 font-bold text-xs border border-amber-500/20 hover:border-amber-400 transition-all self-start sm:self-auto"
            >
              <span>{language === 'fr' ? 'Consulter le détail des stages' : 'View internships detail'}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {featuredExperiences.map((exp) => (
              <div
                key={exp.id}
                className="rounded-2xl p-7 bg-[#0d1424] border border-amber-500/15 hover:border-amber-500/45 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-500/15 text-amber-400 border border-amber-500/30">
                      {exp.badge[language]}
                    </span>
                    <span className="text-xs text-slate-400 font-medium">
                      {exp.period[language]}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-1">
                    {exp.role[language]}
                  </h3>
                  
                  <p className="text-xs sm:text-sm font-semibold text-amber-400 flex items-center gap-1.5 mb-4">
                    <Building2 className="w-4 h-4" />
                    <span>{exp.company}</span>
                    <span className="text-slate-500">•</span>
                    <span className="text-slate-400 font-normal">{exp.location[language]}</span>
                  </p>

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-6">
                    {exp.description[language]}
                  </p>

                  <div className="space-y-2 mb-6">
                    {exp.tasks[language].slice(0, 3).map((task, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 mt-0.5 flex-shrink-0" />
                        <span>{task}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-amber-500/10 flex items-center justify-between">
                  <div className="flex flex-wrap gap-1.5">
                    {exp.technologies.slice(0, 3).map((tech, idx) => (
                      <span key={idx} className="px-2 py-0.5 rounded text-[11px] font-medium bg-[#0a0f1c] text-slate-300 border border-amber-500/15">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <Link
                    to="/stages"
                    className="text-xs font-bold text-amber-400 hover:underline flex items-center gap-1"
                  >
                    <span>Détails</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ============================================================ */}
      {/* 6. CALL TO ACTION SECTION                                    */}
      {/* ============================================================ */}
      <section className="py-20 relative bg-[#060a12] border-t border-amber-500/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
            {language === 'fr' ? 'À la recherche d\'un Technicien Supérieur EIT rigoureux ?' : 'Looking for a skilled Higher Technician in EIT?'}
          </h2>
          <p className="text-sm sm:text-base text-slate-400 max-w-xl mx-auto mb-8">
            {language === 'fr'
              ? 'Disponible pour un stage d\'application de fin de cycle, une opportunité professionnelle ou un projet technique.'
              : 'Available immediately for final-year internships, technical roles, or engineering collaboration.'}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/contact"
              className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 hover:from-amber-300 hover:to-amber-500 text-slate-950 font-bold text-sm shadow-lg shadow-amber-500/25 transition-all hover:scale-105"
            >
              <Send className="w-4 h-4 inline mr-2" />
              <span>{language === 'fr' ? 'Me contacter' : 'Contact me'}</span>
            </Link>
            <a
              href="./docs/CV_KONE_HAMED_EIT.pdf"
              download="CV_KONE_HAMED_EIT.pdf"
              className="px-8 py-3.5 rounded-xl bg-[#0d1424] hover:bg-[#0f1830] text-slate-200 hover:text-white font-bold text-sm border border-amber-500/20 transition-all hover:scale-105"
            >
              <FileDown className="w-4 h-4 inline mr-2 text-amber-400" />
              <span>{language === 'fr' ? 'Télécharger CV (PDF)' : 'Download CV (PDF)'}</span>
            </a>
          </div>
        </div>
      </section>

    </div>
  );
};
