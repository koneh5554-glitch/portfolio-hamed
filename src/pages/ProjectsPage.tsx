import React, { useState, useMemo } from 'react';
import { useLanguage } from '../translations/LanguageContext';
import { ProjectCard } from '../components/ProjectCard';
import { projectsData } from '../data/projects';
import type { ProjectCategory } from '../types';
import { 
  FolderGit2, 
  Search, 
  Sparkles, 
  Layers, 
  Cpu, 
  Globe, 
  Server, 
  Radio, 
  Filter
} from 'lucide-react';

export const ProjectsPage: React.FC = () => {
  const { language, t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filterTabs: { id: ProjectCategory; label: string; icon: React.ReactNode }[] = [
    { id: 'all', label: t.projects.filterAll, icon: <Layers className="w-3.5 h-3.5" /> },
    { id: 'embedded', label: t.projects.filterEmbedded, icon: <Cpu className="w-3.5 h-3.5" /> },
    { id: 'iot', label: t.projects.filterIot, icon: <Radio className="w-3.5 h-3.5" /> },
    { id: 'web', label: t.projects.filterWeb, icon: <Globe className="w-3.5 h-3.5" /> },
    { id: 'networks', label: t.projects.filterNetworks, icon: <Server className="w-3.5 h-3.5" /> },
    { id: 'electronics', label: t.projects.filterElectronics, icon: <Sparkles className="w-3.5 h-3.5" /> },
    { id: 'studies', label: t.projects.filterStudies, icon: <Filter className="w-3.5 h-3.5" /> },
  ];

  const filteredProjects = useMemo(() => {
    return projectsData.filter((p) => {
      const matchCategory = selectedCategory === 'all' || p.category === selectedCategory;
      if (!matchCategory) return false;

      if (!searchQuery.trim()) return true;

      const q = searchQuery.toLowerCase();
      const title = p.title[language]?.toLowerCase() || '';
      const subtitle = p.subtitle[language]?.toLowerCase() || '';
      const summary = p.summary[language]?.toLowerCase() || '';
      const techs = p.technologies.join(' ').toLowerCase();

      return title.includes(q) || subtitle.includes(q) || summary.includes(q) || techs.includes(q);
    });
  }, [selectedCategory, searchQuery, language]);

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="navy-card rounded-2xl p-6 sm:p-8 relative overflow-hidden">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-amber-500/10 text-amber-400 border border-amber-500/30 mb-2">
              <FolderGit2 className="w-4 h-4" />
              <span>Catalogue des Réalisations</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              {t.projects.title}
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl leading-relaxed">
              {language === 'fr'
                ? "Découvrez mes réalisations techniques concrètes : robotique autonome, télémétrie IoT, développement d'applications web et systèmes embarqués conçus à l'INP-HB et sur le terrain."
                : "Explore my technical projects: autonomous robotics, IoT telemetry, web applications and embedded systems developed at INP-HB and on the field."}
            </p>
          </div>
        </div>

        {/* Search & Filters */}
        <div className="mt-6 pt-5 border-t border-amber-500/15 flex flex-col md:flex-row gap-4 items-center justify-between">
          {/* Search Input */}
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-amber-400/70" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={language === 'fr' ? "Rechercher par mot-clé, techno..." : "Search by keyword, tech..."}
              className="w-full pl-10 pr-8 py-2 text-xs rounded-xl bg-slate-900 border border-amber-500/30 text-white placeholder-slate-400 focus:outline-none focus:border-amber-400 transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-white"
              >
                ✕
              </button>
            )}
          </div>

          <div className="text-xs text-amber-300 font-medium whitespace-nowrap">
            <span>{filteredProjects.length} {filteredProjects.length > 1 ? (language === 'fr' ? 'projets trouvés' : 'projects found') : (language === 'fr' ? 'projet trouvé' : 'project found')}</span>
            <span className="mx-1">•</span>
            <span>{projectsData.length} au total</span>
          </div>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 mt-4">
          {filterTabs.map((tab) => {
            const count = tab.id === 'all' 
              ? projectsData.length 
              : projectsData.filter((p) => p.category === tab.id).length;

            if (count === 0 && tab.id !== 'all') return null;

            return (
              <button
                key={tab.id}
                onClick={() => setSelectedCategory(tab.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                  selectedCategory === tab.id
                    ? 'bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 text-slate-950 font-bold shadow-md shadow-amber-500/20'
                    : 'bg-slate-900/80 text-slate-300 hover:text-white border border-amber-500/20 hover:border-amber-500/40'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
                <span className={`text-[10px] ml-1 px-1.5 py-0.2 rounded-full ${
                  selectedCategory === tab.id ? 'bg-slate-950/20 text-slate-950' : 'bg-slate-800 text-amber-400'
                }`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Projects Grid */}
      {filteredProjects.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      ) : (
        <div className="navy-card rounded-2xl p-12 text-center border border-amber-500/20">
          <FolderGit2 className="w-12 h-12 text-amber-400/40 mx-auto mb-3" />
          <h3 className="text-base font-bold text-white mb-1">
            Aucun projet ne correspond à ces critères
          </h3>
          <p className="text-xs text-slate-400 mb-4">
            Essayez de modifier votre mot-clé de recherche ou réinitialisez le filtre.
          </p>
          <button
            onClick={() => {
              setSelectedCategory('all');
              setSearchQuery('');
            }}
            className="px-4 py-2 rounded-full bg-gradient-to-r from-amber-400 to-amber-600 text-slate-950 font-bold text-xs"
          >
            Réinitialiser les filtres
          </button>
        </div>
      )}
    </div>
  );
};
