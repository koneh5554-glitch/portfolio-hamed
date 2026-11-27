import React from 'react';
import { Link } from 'react-router-dom';
import avatarImg from '../assets/avatar.jpg';
import inphbImg from '../assets/inphb.jpg';
import robotImg from '../assets/projects/robot-livraison.jpg';
import iotImg from '../assets/projects/iot-thingsboard.jpg';
import webImg from '../assets/projects/web-dashboard.jpg';
import fireImg from '../assets/projects/fire-safety.jpg';
import { contactData } from '../data/contact';
import { 
  Download, 
  Send, 
  MapPin, 
  User, 
  Star, 
  Rocket, 
  Briefcase, 
  GraduationCap, 
  Mail, 
  Phone, 
  Code, 
  Cpu, 
  Radio, 
  Database, 
  Terminal, 
  BrainCircuit, 
  ArrowRight,
  Lightbulb,
  Award,
  Layers
} from 'lucide-react';

export const HomePage: React.FC = () => {
  const phoneClean = contactData.phone.replace(/\s+/g, '');

  const skillsList = [
    {
      title: 'Développement Web & Mobile',
      icon: Code,
      desc: 'React, Node.js, PHP, Tailwind, APIs REST',
    },
    {
      title: 'Électronique & IoT',
      icon: Cpu,
      desc: 'Arduino, ESP32, MQTT, LoRa, Capteurs',
    },
    {
      title: 'Réseaux & Télécommunications',
      icon: Radio,
      desc: 'Cisco CCNA, Routage, TCP/IP, VoIP',
    },
    {
      title: 'Bases de Données',
      icon: Database,
      desc: 'MySQL, PostgreSQL, MongoDB, ORM',
    },
    {
      title: 'Programmation (Python, C, Java...)',
      icon: Terminal,
      desc: 'POO, Algorithmique, C/C++, Java, Linux',
    },
    {
      title: 'Machine Learning',
      icon: BrainCircuit,
      desc: 'IA embarquée, TensorFlow Lite, Data',
    },
  ];

  const featuredProjects = [
    {
      id: 'balise-gps',
      title: 'Balise GPS Connectée',
      subtitle: 'Géolocalisation des véhicules',
      image: iotImg,
      link: '/projets/balise-gps',
    },
    {
      id: 'robot-livraison',
      title: 'Robot de Livraison de Gaz',
      subtitle: 'Autonome & Intelligent',
      image: robotImg,
      link: '/projets/robot-livraison',
    },
    {
      id: 'supervision-iot',
      title: 'Plateforme de Suivi de Flotte',
      subtitle: 'Gestion intelligente',
      image: webImg,
      link: '/projets/supervision-iot',
    },
    {
      id: 'securite-incendie',
      title: 'Poubelle Intelligente',
      subtitle: 'Gestion écologique',
      image: fireImg,
      link: '/projets/securite-incendie',
    },
  ];

  return (
    <div className="space-y-6">
      
      {/* ============================================================== */}
      {/* 1. HERO BANNER WITH INP-HB AERIAL VIEW & AVATAR                */}
      {/* ============================================================== */}
      <section className="relative rounded-2xl sm:rounded-3xl overflow-hidden border border-amber-500/25 bg-[#090d16] shadow-2xl">
        
        {/* Background Image: Aerial INP-HB Campus Photo */}
        <div className="absolute inset-0 z-0">
          <img
            src={inphbImg}
            alt="Campus INP-HB Yamoussoukro"
            className="w-full h-full object-cover object-center filter brightness-[0.70] contrast-[1.1] scale-105"
          />
          {/* Multi-stage Luxury Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#070b14] via-[#070b14]/90 to-[#070b14]/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#070b14] via-transparent to-transparent opacity-80" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 p-5 sm:p-8 lg:p-10 flex flex-col justify-between min-h-[380px] lg:min-h-[420px]">
          
          {/* Top Badges Row */}
          <div className="flex items-center justify-between gap-2 mb-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] sm:text-xs font-semibold bg-slate-900/80 border border-amber-500/40 text-amber-300 backdrop-blur-md shadow-sm">
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
              <span>Portfolio Personnel</span>
            </div>

            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] sm:text-xs font-semibold bg-slate-900/80 border border-amber-500/30 text-slate-200 backdrop-blur-md shadow-sm">
              <MapPin className="w-3.5 h-3.5 text-amber-400" />
              <span>INP-HB Yamoussoukro</span>
            </div>
          </div>

          {/* Middle Body: Headline & Avatar */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center my-auto">
            
            {/* Left Col: Titles & Bio & CTAs */}
            <div className="lg:col-span-8 space-y-3">
              <div className="text-xl sm:text-2xl font-bold text-white tracking-wide">
                Bonjour, je suis
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-5xl font-black text-white tracking-tight leading-tight">
                Koné{' '}
                <span className="bg-gradient-to-r from-amber-200 via-amber-400 to-amber-600 bg-clip-text text-transparent">
                  Hamed
                </span>
              </h1>

              {/* Strict identity: Technicien Supérieur */}
              <p className="text-sm sm:text-lg font-bold text-amber-300/95 tracking-wide">
                Technicien Supérieur en Électronique, Informatique et Télécommunications
              </p>

              {/* Quote with gold vertical bar */}
              <div className="flex items-start gap-2.5 pt-1">
                <span className="w-1 h-10 bg-gradient-to-b from-amber-400 to-amber-600 rounded-full shrink-0" />
                <p className="font-serif italic text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed">
                  &ldquo;Passionné par l&apos;innovation technologique, je conçois des solutions intelligentes pour un monde connecté.&rdquo;
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-4">
                <a
                  href="./docs/CV_KONE_HAMED.pdf"
                  download="CV_KONE_HAMED.pdf"
                  className="px-5 sm:px-6 py-2.5 rounded-full bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 text-slate-950 font-bold text-xs sm:text-sm shadow-lg shadow-amber-500/25 hover:shadow-amber-500/40 hover:scale-105 active:scale-95 transition-all flex items-center gap-2"
                >
                  <Download className="w-4 h-4 text-slate-950" />
                  <span>Télécharger mon CV</span>
                </a>

                <Link
                  to="/contact"
                  className="px-5 sm:px-6 py-2.5 rounded-full bg-slate-900/85 hover:bg-slate-800 text-white font-semibold text-xs sm:text-sm border border-amber-500/40 hover:border-amber-400 hover:scale-105 active:scale-95 transition-all flex items-center gap-2 backdrop-blur-md"
                >
                  <Send className="w-4 h-4 text-amber-400" />
                  <span>Me contacter</span>
                  <ArrowRight className="w-3.5 h-3.5 text-amber-400" />
                </Link>
              </div>
            </div>

            {/* Right Col: Portrait Avatar */}
            <div className="lg:col-span-4 flex justify-center lg:justify-end">
              <div className="relative group">
                {/* Glow ring */}
                <div className="absolute -inset-1 bg-gradient-to-tr from-amber-500 via-amber-400 to-amber-200 rounded-2xl blur-sm opacity-70 group-hover:opacity-100 transition duration-300" />
                
                <div className="relative w-44 h-56 sm:w-52 sm:h-64 rounded-2xl overflow-hidden border-2 border-amber-400/80 shadow-2xl bg-[#0a0f1d]">
                  <img
                    src={avatarImg}
                    alt="Koné Hamed"
                    className="w-full h-full object-cover object-top filter brightness-105 contrast-105 transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#070b14] via-[#070b14]/60 to-transparent p-2 text-center">
                    <span className="text-[11px] font-bold text-amber-300">Koné Hamed</span>
                  </div>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ============================================================== */}
      {/* 2. ROW 1: "À PROPOS DE MOI" & "MES COMPÉTENCES"                */}
      {/* ============================================================== */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* Left: À propos de moi Card */}
        <div className="lg:col-span-5 navy-card rounded-2xl p-5 sm:p-6 flex flex-col justify-between">
          <div>
            {/* Section Header */}
            <div className="flex items-center gap-2 mb-4 pb-2 border-b border-amber-500/15">
              <div className="w-7 h-7 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                <User className="w-4 h-4" />
              </div>
              <h2 className="text-base font-bold text-white tracking-wide">
                À propos de moi
              </h2>
            </div>

            {/* INP-HB photo thumbnail & presentation */}
            <div className="flex flex-col sm:flex-row gap-4 items-start mb-4">
              <div className="relative w-full sm:w-36 h-28 rounded-xl overflow-hidden shrink-0 border border-amber-500/30">
                <img
                  src={inphbImg}
                  alt="INP-HB"
                  className="w-full h-full object-cover object-center"
                />
                <span className="absolute bottom-1 left-1 px-2 py-0.5 rounded-md bg-slate-900/90 text-[10px] font-bold text-amber-400 border border-amber-500/40 flex items-center gap-1">
                  <MapPin className="w-2.5 h-2.5" />
                  INP-HB
                </span>
              </div>

              <p className="text-xs sm:text-xs text-slate-300 leading-relaxed font-normal">
                Je suis <strong className="text-white font-semibold">Koné Hamed</strong>, étudiant en 2ème année Technicien Supérieur à l&apos;INP-HB. Passionné par l&apos;électronique, l&apos;informatique et les télécommunications, je me spécialise dans le développement de solutions innovantes pour relever les défis de demain.
              </p>
            </div>
          </div>

          {/* 3 Stat pills */}
          <div className="grid grid-cols-3 gap-2 pt-3 border-t border-amber-500/15 text-center">
            <div className="p-2 rounded-xl bg-slate-900/60 border border-amber-500/20">
              <GraduationCap className="w-4 h-4 text-amber-400 mx-auto mb-1" />
              <div className="text-[11px] font-bold text-white leading-tight">2ème année</div>
              <div className="text-[9px] text-amber-400/80">TS-EIT</div>
            </div>

            <div className="p-2 rounded-xl bg-slate-900/60 border border-amber-500/20">
              <Layers className="w-4 h-4 text-amber-400 mx-auto mb-1" />
              <div className="text-[11px] font-bold text-white leading-tight">10+ Projets</div>
              <div className="text-[9px] text-amber-400/80">Réalisés</div>
            </div>

            <div className="p-2 rounded-xl bg-slate-900/60 border border-amber-500/20">
              <Award className="w-4 h-4 text-amber-400 mx-auto mb-1" />
              <div className="text-[11px] font-bold text-white leading-tight">BDE & OSCN</div>
              <div className="text-[9px] text-amber-400/80">Associatif</div>
            </div>
          </div>
        </div>

        {/* Right: Mes compétences Bento Grid */}
        <div className="lg:col-span-7 navy-card rounded-2xl p-5 sm:p-6 flex flex-col justify-between">
          <div>
            {/* Section Header */}
            <div className="flex items-center gap-2 mb-4 pb-2 border-b border-amber-500/15">
              <div className="w-7 h-7 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                <Star className="w-4 h-4" />
              </div>
              <h2 className="text-base font-bold text-white tracking-wide">
                Mes compétences
              </h2>
            </div>

            {/* 6 Grid Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {skillsList.map((skill) => {
                const Icon = skill.icon;
                return (
                  <div
                    key={skill.title}
                    className="p-3 rounded-xl bg-[#0b101c] border border-amber-500/20 hover:border-amber-400/50 hover:bg-[#111827] transition-all group"
                  >
                    <div className="w-8 h-8 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 mb-2 group-hover:scale-110 group-hover:text-amber-300 transition-all">
                      <Icon className="w-4 h-4" />
                    </div>
                    <h3 className="text-xs font-bold text-white group-hover:text-amber-300 transition-colors leading-snug">
                      {skill.title}
                    </h3>
                    <p className="text-[10px] text-slate-400 mt-1 line-clamp-2">
                      {skill.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="pt-3 text-right">
            <Link
              to="/parcours#competences"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-400 hover:text-amber-300 transition-colors"
            >
              <span>Découvrir l&apos;ensemble de mes compétences</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

      </section>

      {/* ============================================================== */}
      {/* 3. ROW 2: "MES PROJETS" 4-CARD SHOWCASE                        */}
      {/* ============================================================== */}
      <section className="navy-card rounded-2xl p-5 sm:p-6">
        {/* Section Header */}
        <div className="flex items-center justify-between gap-4 mb-5 pb-2 border-b border-amber-500/15">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
              <Rocket className="w-4 h-4" />
            </div>
            <h2 className="text-base font-bold text-white tracking-wide">
              Mes projets
            </h2>
          </div>

          <Link
            to="/projets"
            className="inline-flex items-center gap-1 text-xs font-semibold text-amber-400 hover:text-amber-300 transition-colors"
          >
            <span>Voir tous mes projets</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* 4 Projects Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {featuredProjects.map((p) => (
            <div
              key={p.id}
              className="rounded-xl overflow-hidden bg-[#0a0f1d] border border-amber-500/20 hover:border-amber-400/60 hover:shadow-xl hover:shadow-amber-500/10 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Thumbnail */}
                <div className="relative aspect-[16/10] overflow-hidden bg-slate-900">
                  <img
                    src={p.image}
                    alt={p.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f1d] via-transparent to-transparent opacity-60" />
                </div>

                {/* Details */}
                <div className="p-3.5">
                  <h3 className="text-xs sm:text-sm font-bold text-white group-hover:text-amber-300 transition-colors line-clamp-1">
                    {p.title}
                  </h3>
                  <p className="text-[11px] text-slate-400 mt-0.5 line-clamp-1">
                    {p.subtitle}
                  </p>
                </div>
              </div>

              {/* Bottom Action Arrow */}
              <div className="p-3.5 pt-0 flex justify-end">
                <Link
                  to={p.link}
                  className="w-7 h-7 rounded-full bg-amber-400/90 text-slate-950 hover:bg-amber-300 flex items-center justify-center shadow-md shadow-amber-500/20 group-hover:scale-110 transition-all"
                  aria-label={p.title}
                >
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ============================================================== */}
      {/* 4. ROW 3: EXPÉRIENCE, FORMATION, CONTACT + GOLDEN BANNER        */}
      {/* ============================================================== */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
        
        {/* Column 1: Mon expérience */}
        <div className="navy-card rounded-2xl p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-4 pb-2 border-b border-amber-500/15">
              <div className="w-7 h-7 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                <Briefcase className="w-4 h-4" />
              </div>
              <h2 className="text-sm sm:text-base font-bold text-white tracking-wide">
                Mon expérience
              </h2>
            </div>

            {/* Timeline */}
            <div className="space-y-4 relative pl-4 border-l-2 border-amber-500/30 my-2">
              <div className="relative">
                <span className="absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full bg-amber-400 shadow-sm shadow-amber-400" />
                <h3 className="text-xs font-bold text-white">Stage Développeur Web</h3>
                <div className="text-[11px] text-amber-300/90 font-medium">Mandigo (Bouaké)</div>
                <div className="text-[10px] text-slate-400">2025 - 2026</div>
              </div>

              <div className="relative">
                <span className="absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full bg-amber-400 shadow-sm shadow-amber-400" />
                <h3 className="text-xs font-bold text-white">Comité Logistique</h3>
                <div className="text-[11px] text-amber-300/90 font-medium">BDE INP-HB</div>
                <div className="text-[10px] text-slate-400">2025 - 2026</div>
              </div>

              <div className="relative">
                <span className="absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full bg-amber-400 shadow-sm shadow-amber-400" />
                <h3 className="text-xs font-bold text-white">Service Civique</h3>
                <div className="text-[11px] text-amber-300/90 font-medium">OSCN</div>
                <div className="text-[10px] text-slate-400">2024 - 2025</div>
              </div>
            </div>
          </div>

          <div className="pt-3">
            <Link
              to="/stages"
              className="inline-flex items-center gap-1 text-[11px] font-semibold text-amber-400 hover:text-amber-300 transition-colors"
            >
              <span>En savoir plus sur mes stages</span>
              <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
        </div>

        {/* Column 2: Ma formation */}
        <div className="navy-card rounded-2xl p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-4 pb-2 border-b border-amber-500/15">
              <div className="w-7 h-7 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                <GraduationCap className="w-4 h-4" />
              </div>
              <h2 className="text-sm sm:text-base font-bold text-white tracking-wide">
                Ma formation
              </h2>
            </div>

            {/* Timeline */}
            <div className="space-y-5 relative pl-4 border-l-2 border-amber-500/30 my-2">
              <div className="relative">
                <span className="absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full bg-amber-400 shadow-sm shadow-amber-400" />
                <h3 className="text-xs font-bold text-white">INP-HB Yamoussoukro (ESI)</h3>
                <div className="text-[11px] text-amber-300/90 font-medium">Technicien Supérieur en EIT</div>
                <div className="text-[10px] text-slate-400">2024 - 2026 (En cours)</div>
              </div>

              <div className="relative">
                <span className="absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full bg-amber-400 shadow-sm shadow-amber-400" />
                <h3 className="text-xs font-bold text-white">Baccalauréat Scientifique C</h3>
                <div className="text-[11px] text-amber-300/90 font-medium">Lycée Municipal Djibo Sounkalo</div>
                <div className="text-[10px] text-slate-400">2024 (Bouaké)</div>
              </div>
            </div>
          </div>

          <div className="pt-3">
            <Link
              to="/parcours#formation"
              className="inline-flex items-center gap-1 text-[11px] font-semibold text-amber-400 hover:text-amber-300 transition-colors"
            >
              <span>Consulter mon cursus complet</span>
              <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
        </div>

        {/* Column 3: Me contacter */}
        <div className="navy-card rounded-2xl p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-4 pb-2 border-b border-amber-500/15">
              <div className="w-7 h-7 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                <Mail className="w-4 h-4" />
              </div>
              <h2 className="text-sm sm:text-base font-bold text-white tracking-wide">
                Me contacter
              </h2>
            </div>

            <div className="space-y-3 text-xs my-2">
              <div className="flex items-center gap-2.5 text-slate-300">
                <div className="w-6 h-6 rounded-full bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0">
                  <Mail className="w-3 h-3" />
                </div>
                <a
                  href={`mailto:${contactData.email}`}
                  className="hover:text-amber-300 transition-colors truncate font-medium text-[11px]"
                >
                  {contactData.email}
                </a>
              </div>

              <div className="flex items-center gap-2.5 text-slate-300">
                <div className="w-6 h-6 rounded-full bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0">
                  <Phone className="w-3 h-3" />
                </div>
                <a
                  href={`tel:${phoneClean}`}
                  className="hover:text-amber-300 transition-colors font-medium text-[11px]"
                >
                  {contactData.phone}
                </a>
              </div>

              <div className="flex items-center gap-2.5 text-slate-300">
                <div className="w-6 h-6 rounded-full bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0">
                  <MapPin className="w-3 h-3" />
                </div>
                <span className="font-medium text-[11px]">INP-HB, Yamoussoukro</span>
              </div>
            </div>
          </div>

          <div className="pt-3">
            <Link
              to="/contact"
              className="w-full py-2 px-3 rounded-full bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 text-slate-950 font-bold text-xs shadow-md shadow-amber-500/20 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-1.5"
            >
              <Send className="w-3.5 h-3.5" />
              <span>M&apos;envoyer un message</span>
            </Link>
          </div>
        </div>

      </section>

      {/* ============================================================== */}
      {/* 5. GOLDEN CALLOUT BANNER: "Ensemble, réalisons de grandes choses !" */}
      {/* ============================================================== */}
      <section className="relative rounded-2xl overflow-hidden p-6 sm:p-8 bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 text-slate-950 shadow-2xl flex flex-col sm:flex-row items-center justify-between gap-6">
        
        {/* Decorative background glow & shapes */}
        <div className="absolute -top-12 -right-12 w-48 h-48 bg-white/20 rounded-full blur-2xl pointer-events-none" />

        <div className="flex items-center gap-4 z-10 text-center sm:text-left">
          <div className="w-14 h-14 rounded-2xl bg-slate-950/15 border border-slate-950/20 flex items-center justify-center shrink-0 shadow-inner">
            <Lightbulb className="w-8 h-8 text-slate-950" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-black tracking-tight leading-tight">
              Ensemble, réalisons de grandes choses !
            </h2>
            <p className="text-xs sm:text-sm font-medium text-slate-900/90 mt-1 max-w-xl">
              Ouvert aux opportunités de stage, alternance, premier emploi et collaborations innovantes en informatique & IoT.
            </p>
          </div>
        </div>

        <div className="z-10 shrink-0">
          <Link
            to="/contact"
            className="px-6 py-3 rounded-full bg-slate-950 hover:bg-slate-900 text-amber-400 hover:text-amber-300 font-bold text-xs sm:text-sm shadow-xl shadow-black/20 hover:scale-105 active:scale-95 transition-all flex items-center gap-2"
          >
            <span>Démarrer un échange</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

    </div>
  );
};
