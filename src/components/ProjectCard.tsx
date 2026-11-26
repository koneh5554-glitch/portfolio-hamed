import React from 'react';
import { Link } from 'react-router-dom';
import type { Project } from '../types';
import { useLanguage } from '../translations/LanguageContext';
import { StatusBadge } from './Badge';
import { ArrowUpRight, Bot, Cpu, Globe, Server, Database, Radio, Sparkles } from 'lucide-react';

interface ProjectCardProps {
  project: Project;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  const { language, t } = useLanguage();

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'web':
        return <Globe className="w-4 h-4 text-orange-400" />;
      case 'embedded':
        return <Cpu className="w-4 h-4 text-rose-400" />;
      case 'electronics':
        return <Bot className="w-4 h-4 text-cyan-400" />;
      case 'iot':
        return <Radio className="w-4 h-4 text-emerald-400" />;
      case 'networks':
        return <Server className="w-4 h-4 text-amber-400" />;
      case 'database':
        return <Database className="w-4 h-4 text-purple-400" />;
      default:
        return <Sparkles className="w-4 h-4 text-teal-400" />;
    }
  };

  return (
    <div className="group glass-card rounded-3xl overflow-hidden flex flex-col justify-between h-full border border-slate-200/80 dark:border-white/10 hover:border-orange-500/50 transition-all duration-300 shadow-xl hover:shadow-2xl hover:shadow-orange-500/10">
      
      <div>
        {/* Cover Image or Visual Header */}
        {project.image ? (
          <div className="relative w-full aspect-[16/10] overflow-hidden bg-slate-900 border-b border-white/5">
            <img
              src={project.image}
              alt={project.title[language]}
              className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 ease-out"
              loading="lazy"
            />
            {/* Ambient vignette gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/25 to-transparent" />

            {/* Badges floating on top */}
            <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 z-10">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-wider bg-slate-900/80 backdrop-blur-md text-orange-400 border border-orange-500/30 shadow-md">
                {getCategoryIcon(project.category)}
                <span>{project.category}</span>
              </span>
              <div className="bg-slate-900/80 backdrop-blur-md rounded-full px-1 border border-white/10">
                <StatusBadge status={project.status} />
              </div>
            </div>
          </div>
        ) : (
          <div className="p-6 pb-0 flex items-center justify-between gap-3">
            <div className="p-2.5 rounded-2xl bg-orange-500/10 border border-orange-500/20 text-orange-500 group-hover:scale-110 transition-transform">
              {getCategoryIcon(project.category)}
            </div>
            <StatusBadge status={project.status} />
          </div>
        )}

        {/* Card Body */}
        <div className="p-6 pb-3">
          <h3 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white group-hover:text-orange-500 transition-colors line-clamp-2 tracking-tight">
            {project.title[language]}
          </h3>
          
          <p className="mt-1 text-xs text-orange-600 dark:text-orange-400 font-semibold line-clamp-1">
            {project.subtitle[language]}
          </p>

          <p className="mt-3 text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-3 font-normal">
            {project.summary[language]}
          </p>

          {/* Key Metrics Preview */}
          {project.metrics && project.metrics.length > 0 && (
            <div className="mt-4 grid grid-cols-2 gap-2 pt-3 border-t border-slate-100 dark:border-slate-800/60">
              {project.metrics.slice(0, 2).map((m, idx) => (
                <div key={idx} className="bg-slate-100/70 dark:bg-slate-800/40 rounded-xl p-2 text-center border border-slate-200/40 dark:border-slate-700/40">
                  <span className="block text-xs font-black text-slate-900 dark:text-slate-200">
                    {m.value}
                  </span>
                  <span className="block text-[10px] text-slate-500 dark:text-slate-400 truncate">
                    {m.label[language]}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Card Footer */}
      <div className="p-6 pt-2">
        {/* Technologies Pill List */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.technologies.slice(0, 4).map((tech, idx) => (
            <span
              key={idx}
              className="px-2.5 py-0.5 rounded-lg text-[11px] font-semibold bg-slate-100 dark:bg-slate-800/90 text-slate-700 dark:text-slate-300 border border-slate-200/60 dark:border-slate-700/50"
            >
              {tech}
            </span>
          ))}
          {project.technologies.length > 4 && (
            <span className="px-1.5 py-0.5 rounded-lg text-[11px] font-medium text-slate-400">
              +{project.technologies.length - 4}
            </span>
          )}
        </div>

        {/* Action Button */}
        <Link
          to={`/project/${project.id}`}
          className="flex items-center justify-between w-full px-5 py-3 rounded-2xl bg-slate-100 dark:bg-slate-800 hover:bg-orange-600 dark:hover:bg-orange-600 text-slate-900 dark:text-white hover:text-white font-bold text-xs transition-all shadow-sm group/btn"
        >
          <span>{t.projects.viewProject}</span>
          <ArrowUpRight className="w-4 h-4 transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
        </Link>
      </div>

    </div>
  );
};
