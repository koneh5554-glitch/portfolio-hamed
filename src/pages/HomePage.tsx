import React from 'react';
import { Link } from 'react-router-dom';
import avatarImg from '../assets/avatar.jpg';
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
  Server, 
  Briefcase, 
  FolderGit2, 
  Building2, 
  CheckCircle2, 
  Radio, 
  Bot, 
  Zap 
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../components/SocialIcons';

export const HomePage: React.FC = () => {
  const { language } = useLanguage();

  // Top 3 featured projects with cover images
  const featuredProjects = projectsData.slice(0, 3);
  // Top 2 internships
  const featuredExperiences = experiencesData.slice(0, 2);

  const marqueeKeywords = [
    'SYSTÈMES EMBARQUÉS',
    'ROBOTIQUE MOBILE',
    'IOT & TÉLÉMÉTRIE',
    'DÉVELOPPEMENT WEB',
    'PYTHON & DJANGO',
    'ARDUINO & ESP32',
    'LINUX UBUNTU SERVER',
    'SÉCURITÉ INCENDIE SSI',
    'THINGSBOARD',
    'ÉLECTRONIQUE DE PUISSANCE',
  ];

  return (
    <div className="relative overflow-hidden bg-[#0a0c12] text-slate-100">
      
      {/* ============================================================ */}
      {/* 1. HERO SECTION (Behance / Award-winning High-Contrast Style) */}
      {/* ============================================================ */}
      <section className="relative min-h-[92vh] flex items-center justify-center pt-32 pb-20 overflow-hidden">
        
        {/* Ambient lighting glows */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-orange-600/10 rounded-full blur-[160px] pointer-events-none -z-10" />
        <div className="absolute top-1/3 left-1/4 w-80 h-80 bg-blue-600/10 rounded-full blur-[140px] pointer-events-none -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            
            {/* Left Column: Bold Typography & Headlines */}
            <div className="lg:col-span-7 flex flex-col items-start text-left">
              
              {/* Greeting pill */}
              <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full text-xs font-black tracking-wide uppercase bg-slate-900/90 border border-orange-500/30 text-orange-400 mb-6 shadow-lg shadow-orange-500/10">
                <span className="flex h-2 w-2 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                <span>{language === 'fr' ? 'DISPONIBLE POUR STAGE & OPPORTUNITÉS' : 'AVAILABLE FOR INTERNSHIP & ROLES'}</span>
                <span className="text-slate-600">•</span>
                <span className="text-slate-300 font-bold">{profileData.pseudonym}</span>
              </div>

              {/* Huge Editorial Headline */}
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-[1.08] text-white mb-6">
                {profileData.fullName}
                <span className="block mt-2 bg-gradient-to-r from-orange-500 via-amber-400 to-yellow-400 bg-clip-text text-transparent">
                  {language === 'fr' ? 'Ingénieur EIT & Dev' : 'EIT Engineer & Dev'}
                </span>
              </h1>

              {/* Tagline / Subtitle */}
              <p className="text-base sm:text-lg text-slate-300 font-normal leading-relaxed mb-8 max-w-xl">
                {profileData.shortPresentation[language]}
              </p>

              {/* Social Proof Stats Counter (Behance Style) */}
              <div className="grid grid-cols-3 gap-3 sm:gap-6 py-5 px-6 rounded-3xl bg-slate-900/80 border border-white/10 backdrop-blur-xl mb-8 w-full max-w-lg shadow-xl">
                <div>
                  <div className="text-2xl sm:text-3xl font-black text-orange-400 tracking-tight">08+</div>
                  <div className="text-[11px] sm:text-xs font-bold text-slate-400 uppercase tracking-wider mt-0.5">
                    {language === 'fr' ? 'Projets Concrets' : 'Real Projects'}
                  </div>
                </div>
                <div className="border-x border-white/10 px-3 sm:px-6">
                  <div className="text-2xl sm:text-3xl font-black text-white tracking-tight">03+</div>
                  <div className="text-[11px] sm:text-xs font-bold text-slate-400 uppercase tracking-wider mt-0.5">
                    {language === 'fr' ? 'Années Terrain' : 'Field Exp.'}
                  </div>
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-black text-emerald-400 tracking-tight">100%</div>
                  <div className="text-[11px] sm:text-xs font-bold text-slate-400 uppercase tracking-wider mt-0.5">
                    {language === 'fr' ? 'Hardware & Dev' : 'Hard & Soft'}
                  </div>
                </div>
              </div>

              {/* Action Buttons (Behance High-End Style) */}
              <div className="flex flex-wrap items-center gap-3 sm:gap-4 mb-8">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-2xl bg-orange-500 hover:bg-orange-600 text-white font-extrabold text-sm shadow-xl shadow-orange-500/25 transition-all hover:scale-105 active:scale-95"
                >
                  <span>{language === 'fr' ? 'Me Contacter' : 'Get In Touch'}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>

                <Link
                  to="/projets"
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-2xl bg-slate-800/90 hover:bg-slate-700 text-white font-bold text-sm border border-white/10 transition-all hover:scale-105"
                >
                  <span>{language === 'fr' ? 'Explorer mes Projets' : 'Explore Projects'}</span>
                  <ArrowUpRight className="w-4 h-4 text-orange-400" />
                </Link>

                <a
                  href="./docs/CV_KONE_HAMED_EIT.pdf"
                  download="CV_KONE_HAMED_EIT.pdf"
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white font-semibold text-xs border border-white/10 transition-all"
                >
                  <FileDown className="w-4 h-4 text-orange-400" />
                  <span>CV (PDF)</span>
                </a>
              </div>

              {/* Social profiles & GitHub / LinkedIn */}
              <div className="flex items-center gap-3 text-xs font-semibold text-slate-400">
                <span className="uppercase tracking-wider text-[11px] text-slate-500 font-bold">Réseaux :</span>
                <a
                  href={contactData.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 border border-white/10 hover:text-orange-400 hover:border-orange-500/40 transition-colors"
                >
                  <GithubIcon className="w-3.5 h-3.5" />
                  <span>GitHub</span>
                </a>
                <a
                  href={contactData.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 border border-white/10 hover:text-orange-400 hover:border-orange-500/40 transition-colors"
                >
                  <LinkedinIcon className="w-3.5 h-3.5" />
                  <span>LinkedIn</span>
                </a>
              </div>

            </div>

            {/* Right Column: Stylized Portrait Frame with Floating Tech Badges */}
            <div className="lg:col-span-5 flex justify-center relative">
              <div className="relative w-full max-w-sm sm:max-w-md">
                
                {/* Ambient glow behind avatar */}
                <div className="absolute -inset-2 rounded-3xl bg-gradient-to-tr from-orange-500 via-amber-500 to-cyan-500 opacity-20 blur-2xl" />

                {/* Main Card Frame */}
                <div className="relative rounded-3xl overflow-hidden bg-slate-900/90 border border-white/15 p-4 sm:p-5 shadow-2xl backdrop-blur-xl">
                  
                  {/* Portrait photo */}
                  <div className="relative w-full aspect-[4/5] rounded-2xl overflow-hidden bg-slate-950 border border-white/10 group">
                    <img
                      src={avatarImg}
                      alt={`${profileData.fullName} (${profileData.pseudonym})`}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                    />
                    
                    {/* Bottom gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent pointer-events-none" />

                    {/* Corner Crosshairs (Tech aesthetic) */}
                    <div className="absolute top-3 left-3 w-3 h-3 border-t-2 border-l-2 border-orange-400" />
                    <div className="absolute top-3 right-3 w-3 h-3 border-t-2 border-r-2 border-orange-400" />
                    <div className="absolute bottom-3 left-3 w-3 h-3 border-b-2 border-l-2 border-orange-400" />
                    <div className="absolute bottom-3 right-3 w-3 h-3 border-b-2 border-r-2 border-orange-400" />

                    {/* Overlay badge at bottom */}
                    <div className="absolute bottom-3 left-3 right-3 z-10 p-3 rounded-xl bg-slate-900/90 backdrop-blur-md border border-white/10 flex items-center justify-between">
                      <div>
                        <div className="text-sm font-black text-white flex items-center gap-1.5">
                          <span>{profileData.fullName}</span>
                          <span className="px-1.5 py-0.2 rounded bg-orange-500 text-white text-[10px] font-black">
                            {profileData.pseudonym}
                          </span>
                        </div>
                        <div className="text-[11px] text-orange-400 font-semibold mt-0.5">
                          {profileData.academic.specialtyShort} • {profileData.academic.schoolShort}
                        </div>
                      </div>
                      <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                    </div>
                  </div>

                  {/* Floating Micro-Badge 1: Robotics */}
                  <div className="absolute -top-3 -right-3 sm:-right-4 px-3.5 py-2 rounded-2xl bg-slate-900/95 border border-orange-500/40 shadow-xl backdrop-blur-md flex items-center gap-2">
                    <Bot className="w-4 h-4 text-orange-400" />
                    <span className="text-xs font-extrabold text-white">Robotique 300 kg</span>
                  </div>

                  {/* Floating Micro-Badge 2: IoT */}
                  <div className="absolute -bottom-3 -left-3 sm:-left-4 px-3.5 py-2 rounded-2xl bg-slate-900/95 border border-cyan-500/40 shadow-xl backdrop-blur-md flex items-center gap-2">
                    <Radio className="w-4 h-4 text-cyan-400" />
                    <span className="text-xs font-extrabold text-white">IoT ThingsBoard</span>
                  </div>

                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 2. INFINITE RUNNING TICKER / MARQUEE BAND (Behance Style)    */}
      {/* ============================================================ */}
      <section className="py-5 bg-orange-500 border-y border-orange-600 overflow-hidden select-none">
        <div className="animate-marquee flex items-center gap-8 whitespace-nowrap text-slate-950 font-black text-sm uppercase tracking-widest">
          {marqueeKeywords.concat(marqueeKeywords).map((word, idx) => (
            <div key={idx} className="flex items-center gap-8">
              <span>{word}</span>
              <span className="text-white text-base">★</span>
            </div>
          ))}
        </div>
      </section>

      {/* ============================================================ */}
      {/* 3. BENTO GRID: DOMAINES D'EXPERTISE ("What I do for projects")*/}
      {/* ============================================================ */}
      <section className="py-24 relative bg-slate-950/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider bg-orange-500/10 text-orange-400 border border-orange-500/30 mb-3">
                <Zap className="w-3.5 h-3.5" />
                <span>Ce que j'apporte</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
                {language === 'fr' ? 'Mes Domaines d\'Expertise' : 'Areas of Expertise'}
              </h2>
            </div>
            <p className="text-sm sm:text-base text-slate-400 max-w-md">
              {language === 'fr'
                ? 'Une triple compétence rare combinant électronique embarquée, développement full-stack et sens du diagnostic terrain.'
                : 'A versatile synergy combining embedded hardware, full-stack software development, and industrial troubleshooting.'}
            </p>
          </div>

          {/* Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Bento Card 1 */}
            <div className="glass-card rounded-3xl p-7 border border-white/10 hover:border-orange-500/50 flex flex-col justify-between group">
              <div>
                <div className="p-3.5 rounded-2xl bg-orange-500/10 border border-orange-500/20 text-orange-400 w-fit mb-5 group-hover:scale-110 transition-transform">
                  <Bot className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-orange-400 transition-colors">
                  Systèmes Embarqués & Robotique
                </h3>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed mb-6">
                  Conception de robots autonomes, régulation moteur coupleux, gestion des capteurs ultrasons/IR, et dimensionnement batterie.
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/10">
                {['Arduino', 'ESP32', 'C/C++', 'Pont en H L298N', 'LiDAR/Ultrasons'].map((t, i) => (
                  <span key={i} className="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-slate-900 text-slate-300 border border-white/5">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Bento Card 2 */}
            <div className="glass-card rounded-3xl p-7 border border-white/10 hover:border-cyan-500/50 flex flex-col justify-between group">
              <div>
                <div className="p-3.5 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 w-fit mb-5 group-hover:scale-110 transition-transform">
                  <Radio className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">
                  IoT, Télémétrie & Télécoms
                </h3>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed mb-6">
                  Balises GPS connectées, modem SIM808 GSM/GPRS, décodage des trames NMEA et tableaux de bord en temps réel sous ThingsBoard.
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/10">
                {['SIM808', 'ThingsBoard', 'NMEA GPS', 'MQTT / HTTP', 'Réseaux Mobiles'].map((t, i) => (
                  <span key={i} className="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-slate-900 text-slate-300 border border-white/5">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Bento Card 3 */}
            <div className="glass-card rounded-3xl p-7 border border-white/10 hover:border-indigo-500/50 flex flex-col justify-between group">
              <div>
                <div className="p-3.5 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 w-fit mb-5 group-hover:scale-110 transition-transform">
                  <Globe className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-indigo-400 transition-colors">
                  Développement Logiciel & Web
                </h3>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed mb-6">
                  Conception d'applications web robustes en Python/Django et PHP, bases de données relationnelles MySQL/PostgreSQL et interfaces React.
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/10">
                {['Python', 'Django', 'PHP', 'React', 'SQL', 'Git'].map((t, i) => (
                  <span key={i} className="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-slate-900 text-slate-300 border border-white/5">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Bento Card 4 */}
            <div className="glass-card rounded-3xl p-7 border border-white/10 hover:border-emerald-500/50 flex flex-col justify-between group">
              <div>
                <div className="p-3.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 w-fit mb-5 group-hover:scale-110 transition-transform">
                  <Server className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-emerald-400 transition-colors">
                  Systèmes Linux & Terrain
                </h3>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed mb-6">
                  Administration Linux Ubuntu Server, sécurité incendie industrielle (système PACIFIC / SSI), câblage et diagnostic électromécanique.
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/10">
                {['Ubuntu Server', 'TCP/IP', 'Système PACIFIC', 'SSI', 'Diagnostic 12V'].map((t, i) => (
                  <span key={i} className="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-slate-900 text-slate-300 border border-white/5">
                    {t}
                  </span>
                ))}
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ============================================================ */}
      {/* 4. FEATURED PROJECTS WITH REAL HIGH-TECH COVER IMAGES        */}
      {/* ============================================================ */}
      <section className="py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider bg-orange-500/10 text-orange-400 border border-orange-500/30 mb-3">
                <FolderGit2 className="w-3.5 h-3.5" />
                <span>Réalisations Concrètes</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
                {language === 'fr' ? 'Projets Phares' : 'Featured Projects'}
              </h2>
            </div>

            <Link
              to="/projets"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-orange-500 hover:bg-orange-600 text-white font-extrabold text-xs shadow-lg shadow-orange-500/25 transition-all self-start md:self-auto hover:scale-105"
            >
              <span>{language === 'fr' ? 'Voir l\'ensemble des 8 projets' : 'View all 8 projects'}</span>
              <ArrowUpRight className="w-4 h-4" />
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
      {/* 5. INTERNSHIPS & PROFESSIONAL IMMERSION                      */}
      {/* ============================================================ */}
      <section className="py-24 relative bg-slate-950/70 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider bg-orange-500/10 text-orange-400 border border-orange-500/30 mb-3">
                <Briefcase className="w-3.5 h-3.5" />
                <span>Expérience en Entreprise</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
                {language === 'fr' ? 'Stages & Immersion Terrain' : 'Internships & Experience'}
              </h2>
            </div>

            <Link
              to="/stages"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-slate-800 hover:bg-slate-700 text-white font-extrabold text-xs border border-white/10 transition-all self-start md:self-auto hover:scale-105"
            >
              <span>{language === 'fr' ? 'Découvrir tous mes stages' : 'View all internships'}</span>
              <ArrowUpRight className="w-4 h-4 text-orange-400" />
            </Link>
          </div>

          {/* Grid of featured experiences */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {featuredExperiences.map((exp) => (
              <div
                key={exp.id}
                className="glass-card rounded-3xl p-8 border border-white/10 hover:border-orange-500/50 transition-all flex flex-col justify-between group shadow-xl"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="px-3.5 py-1 rounded-full text-xs font-extrabold bg-orange-500/15 text-orange-400 border border-orange-500/30">
                      {exp.badge[language]}
                    </span>
                    <span className="text-xs text-slate-400 font-semibold">
                      {exp.period[language]}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-black text-white mb-1 group-hover:text-orange-400 transition-colors">
                    {exp.role[language]}
                  </h3>
                  
                  <p className="text-xs sm:text-sm font-bold text-orange-400 flex items-center gap-1.5 mb-5">
                    <Building2 className="w-4 h-4" />
                    <span>{exp.company}</span>
                    <span className="text-slate-500">•</span>
                    <span className="text-slate-400 font-normal">{exp.location[language]}</span>
                  </p>

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-6 font-normal">
                    {exp.description[language]}
                  </p>

                  <div className="space-y-2.5 mb-6">
                    {exp.tasks[language].slice(0, 3).map((task, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-300">
                        <CheckCircle2 className="w-4 h-4 text-orange-400 mt-0.5 flex-shrink-0" />
                        <span>{task}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-5 border-t border-white/10 flex items-center justify-between">
                  <div className="flex flex-wrap gap-1.5">
                    {exp.technologies.slice(0, 3).map((tech, idx) => (
                      <span key={idx} className="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-slate-900 text-slate-300 border border-white/5">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <Link
                    to="/stages"
                    className="text-xs font-black text-orange-400 hover:text-orange-300 flex items-center gap-1"
                  >
                    <span>Détails</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ============================================================ */}
      {/* 6. FINAL HIGH-IMPACT CALL TO ACTION (Behance Style)          */}
      {/* ============================================================ */}
      <section className="py-24 relative">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl p-10 sm:p-16 border border-orange-500/30 text-center bg-gradient-to-b from-slate-900 via-slate-950 to-slate-950 shadow-2xl relative overflow-hidden">
            
            {/* Ambient orange glow inside banner */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-orange-500/15 rounded-full blur-[120px] pointer-events-none" />

            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wider bg-orange-500/15 text-orange-400 border border-orange-500/30 mb-6">
              Prêt pour de nouveaux défis
            </span>

            <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight mb-4">
              {language === 'fr' 
                ? 'Donnons vie à vos projets d\'ingénierie.' 
                : 'Let\'s build your engineering solutions.'}
            </h2>

            <p className="text-sm sm:text-base text-slate-300 max-w-xl mx-auto mb-10 leading-relaxed">
              {language === 'fr'
                ? 'Disponible pour un stage d\'application ou de fin de cycle, une alternance, ou une collaboration technique ambitieuse.'
                : 'Available immediately for application internships, work-study programs, or ambitious technical collaborations.'}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2.5 px-8 py-4 rounded-2xl bg-orange-500 hover:bg-orange-600 text-white font-black text-sm shadow-xl shadow-orange-500/30 transition-all hover:scale-105"
              >
                <Send className="w-4 h-4" />
                <span>{language === 'fr' ? 'Démarrer une discussion' : 'Start a conversation'}</span>
              </Link>
              
              <a
                href="./docs/CV_KONE_HAMED_EIT.pdf"
                download="CV_KONE_HAMED_EIT.pdf"
                className="inline-flex items-center gap-2 px-7 py-4 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm border border-white/10 transition-all hover:scale-105"
              >
                <FileDown className="w-4 h-4 text-orange-400" />
                <span>{language === 'fr' ? 'Télécharger le CV officiel (PDF)' : 'Download Official CV (PDF)'}</span>
              </a>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
};
