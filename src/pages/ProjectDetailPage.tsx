import React, { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { projectsData } from '../data/projects';
import { useLanguage } from '../translations/LanguageContext';
import { StatusBadge } from '../components/Badge';
import { 
  ArrowLeft, 
  ArrowRight, 
  ChevronLeft, 
  ExternalLink, 
  CheckCircle2, 
  AlertTriangle, 
  Lightbulb, 
  Wrench, 
  Layers
} from 'lucide-react';
import { GithubIcon } from '../components/SocialIcons';

export const ProjectDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { language, t } = useLanguage();
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [id]);

  const currentIndex = projectsData.findIndex((p) => p.id === id);
  const project = projectsData[currentIndex];

  if (!project) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center p-4">
        <div className="text-center navy-card p-10 rounded-3xl max-w-md mx-auto border border-amber-500/25">
          <h2 className="text-xl font-bold text-white mb-2">Projet introuvable</h2>
          <p className="text-xs text-slate-300 mb-6">Le projet demandé n&apos;existe pas ou a été déplacé.</p>
          <Link
            to="/projets"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 text-slate-950 font-bold text-xs shadow-md"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{t.projects.backToProjects}</span>
          </Link>
        </div>
      </div>
    );
  }

  const prevProject = currentIndex > 0 ? projectsData[currentIndex - 1] : null;
  const nextProject = currentIndex < projectsData.length - 1 ? projectsData[currentIndex + 1] : null;

  return (
    <div className="space-y-6">
      {/* Top Breadcrumb */}
      <div className="flex items-center justify-between">
        <Link
          to="/projets"
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-amber-400 hover:text-amber-300 transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>{t.projects.backToProjects}</span>
        </Link>

        <span className="text-xs text-amber-400/80 font-medium">
          Projet {currentIndex + 1} sur {projectsData.length}
        </span>
      </div>

      {/* Project Header Banner */}
      <div className="navy-card rounded-2xl p-6 sm:p-8 border border-amber-500/25 relative overflow-hidden">
        {project.image && (
          <div className="relative w-full aspect-[21/9] sm:aspect-[24/9] rounded-xl overflow-hidden mb-6 border border-amber-500/20 bg-slate-900">
            <img
              src={project.image}
              alt={project.title[language]}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0d1424] via-transparent to-transparent opacity-80" />
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
          <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-amber-500/10 text-amber-300 border border-amber-500/30">
            {project.category.toUpperCase()}
          </span>
          <StatusBadge status={project.status} />
        </div>

        <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
          {project.title[language]}
        </h1>

        <p className="mt-2 text-sm sm:text-base text-amber-400 font-semibold leading-relaxed">
          {project.subtitle[language]}
        </p>

        <p className="mt-3 text-xs sm:text-sm text-slate-300 leading-relaxed max-w-3xl">
          {project.summary[language]}
        </p>

        {/* Key Metrics */}
        {project.metrics && project.metrics.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-6 pt-5 border-t border-amber-500/15">
            {project.metrics.map((m, idx) => (
              <div key={idx} className="p-3 rounded-xl bg-slate-900/80 border border-amber-500/20 text-center">
                <span className="block text-base sm:text-lg font-black text-amber-300">
                  {m.value}
                </span>
                <span className="block text-[11px] text-slate-400 mt-0.5">
                  {m.label[language]}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Case Study Details Grid */}
      <div className="space-y-6">
        {/* Context & Problem */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="navy-card rounded-2xl p-6 border border-amber-500/20">
            <h3 className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-2 mb-3">
              <Layers className="w-4 h-4 text-amber-400" />
              <span>Contexte du projet</span>
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {project.context[language]}
            </p>
          </div>

          <div className="navy-card rounded-2xl p-6 border border-amber-500/20">
            <h3 className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-2 mb-3">
              <AlertTriangle className="w-4 h-4 text-amber-400" />
              <span>{t.projects.problemTitle}</span>
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {project.problem[language]}
            </p>
          </div>
        </div>

        {/* Solution & Role */}
        <div className="navy-card rounded-2xl p-6 sm:p-8 border border-amber-500/20 space-y-5">
          <div>
            <h3 className="text-base font-bold text-white flex items-center gap-2 mb-2">
              <Lightbulb className="w-5 h-5 text-amber-400" />
              <span>{t.projects.solutionTitle}</span>
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {project.solution[language]}
            </p>
          </div>

          <div className="pt-4 border-t border-amber-500/15">
            <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-1">
              {t.projects.roleTitle}
            </h4>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {project.role[language]}
            </p>
          </div>
        </div>

        {/* Technologies & Components */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="navy-card rounded-2xl p-6 border border-amber-500/20">
            <h3 className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-2 mb-4">
              <Wrench className="w-4 h-4 text-amber-400" />
              <span>{t.projects.technologiesTitle}</span>
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 rounded-lg text-xs font-medium bg-slate-900 border border-amber-500/30 text-amber-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {project.components && project.components.length > 0 && (
            <div className="navy-card rounded-2xl p-6 border border-amber-500/20">
              <h3 className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-2 mb-4">
                <CheckCircle2 className="w-4 h-4 text-amber-400" />
                <span>{t.projects.componentsTitle}</span>
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.components.map((comp, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 rounded-lg text-xs font-medium bg-slate-900 border border-amber-500/30 text-slate-200"
                  >
                    {comp}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Action Links & Project Navigation */}
        <div className="navy-card rounded-2xl p-6 border border-amber-500/20 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-full bg-slate-900 border border-amber-500/30 hover:border-amber-400 text-white font-semibold text-xs flex items-center gap-2 transition-all"
              >
                <GithubIcon className="w-4 h-4 text-amber-400" />
                <span>{t.projects.githubRepo}</span>
              </a>
            )}

            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-full bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 text-slate-950 font-bold text-xs flex items-center gap-2 shadow-md hover:scale-105 transition-all"
              >
                <span>{t.projects.liveDemo}</span>
                <ExternalLink className="w-3.5 h-3.5 text-slate-950" />
              </a>
            )}
          </div>

          {/* Navigation between projects */}
          <div className="flex items-center gap-2 w-full sm:w-auto justify-between sm:justify-end">
            {prevProject && (
              <button
                onClick={() => navigate(`/project/${prevProject.id}`)}
                className="px-3 py-1.5 rounded-full bg-slate-900 border border-amber-500/30 text-amber-400 hover:text-white text-xs flex items-center gap-1 transition-all"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Précédent</span>
              </button>
            )}

            {nextProject && (
              <button
                onClick={() => navigate(`/project/${nextProject.id}`)}
                className="px-3 py-1.5 rounded-full bg-slate-900 border border-amber-500/30 text-amber-400 hover:text-white text-xs flex items-center gap-1 transition-all"
              >
                <span className="hidden sm:inline">Suivant</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
