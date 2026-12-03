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
        return <Globe className="w-4 h-4 text-amber-400" />;
      case 'embedded':
        return <Cpu className="w-4 h-4 text-amber-400" />;
      case 'electronics':
        return <Bot className="w-4 h-4 text-amber-400" />;
      case 'iot':
        return <Radio className="w-4 h-4 text-amber-300" />;
      case 'networks':
        return <Server className="w-4 h-4 text-amber-400" />;
      case 'database':
        return <Database className="w-4 h-4 text-amber-400" />;
      default:
        return <Sparkles className="w-4 h-4 text-amber-400" />;
    }
  };

  return (
    <div className="group glass-card rounded-3xl overflow-hidden flex flex-col justify-between h-full border border-amber-500/15 hover:border-amber-400/60 transition-all duration-300 shadow-xl hover:shadow-2xl hover:shadow-amber-500/10">
      
      <div>
        {/* Cover Image or Visual Header */}
        {project.image ? (
          <div className="relative w-full aspect-[16/10] overflow-hidden bg-[#0a0f1c] border-b border-amber-500/10">
            <img
              src={project.image}
              alt={project.title[language]}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              loading="lazy"
            />
            {/* Ambient vignette gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/25 to-transparent" />

            {/* Badges floating on top */}
            <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 z-10">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-wider bg-slate-900/80 backdrop-blur-md text-amber-400 border border-amber-500/30 shadow-md">
                {getCategoryIcon(project.category)}
                <span>{project.category}</span>
              </span>
              <div className="bg-slate-900/80 backdrop-blur-md rounded-full px-1 border border-amber-500/15">
                <StatusBadge status={project.status} />
              </div>
            </div>
          </div>
        ) : (
          <div className="p-6 pb-0 flex items-center justify-between gap-3">
            <div className="p-2.5 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-400 group-hover:scale-110 transition-transform">
              {getCategoryIcon(project.category)}
            </div>
            <StatusBadge status={project.status} />
          </div>
        )}

        {/* Card Body */}
        <div className="p-6 pb-3">
          <h3 className="text-lg sm:text-xl font-black text-white group-hover:text-amber-400 transition-colors line-clamp-2 tracking-tight">
            {project.title[language]}
          </h3>
          
          <p className="mt-1 text-xs text-amber-400 font-semibold line-clamp-1">
            {project.subtitle[language]}
          </p>

          <p className="mt-3 text-xs sm:text-sm text-slate-400 leading-relaxed line-clamp-3 font-normal">
            {project.summary[language]}
          </p>

          {/* Key Metrics Preview */}
          {project.metrics && project.metrics.length > 0 && (
            <div className="mt-4 grid grid-cols-2 gap-2 pt-3 border-t border-amber-500/10">
              {project.metrics.slice(0, 2).map((m, idx) => (
                <div key={idx} className="bg-[#0a0f1c] rounded-xl p-2 text-center border border-amber-500/10">
                  <span className="block text-xs font-black text-white">
                    {m.value}
                  </span>
                  <span className="block text-[10px] text-slate-400 truncate">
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
              className="px-2.5 py-0.5 rounded-lg text-[11px] font-semibold bg-[#0a0f1c] text-slate-300 border border-amber-500/15"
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
          className="flex items-center justify-between w-full px-5 py-3 rounded-2xl bg-[#0a0f1c] hover:bg-gradient-to-r hover:from-amber-400 hover:via-amber-500 hover:to-amber-600 text-white hover:text-slate-950 font-bold text-xs transition-all shadow-sm group/btn border border-amber-500/15 hover:border-amber-400"
        >
          <span>{t.projects.viewProject}</span>
          <ArrowUpRight className="w-4 h-4 transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
        </Link>
      </div>

    </div>
  );
};
