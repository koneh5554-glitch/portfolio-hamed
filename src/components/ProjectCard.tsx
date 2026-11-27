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
        return <Globe className="w-3.5 h-3.5 text-amber-400" />;
      case 'embedded':
        return <Cpu className="w-3.5 h-3.5 text-amber-400" />;
      case 'electronics':
        return <Bot className="w-3.5 h-3.5 text-amber-400" />;
      case 'iot':
        return <Radio className="w-3.5 h-3.5 text-amber-400" />;
      case 'networks':
        return <Server className="w-3.5 h-3.5 text-amber-400" />;
      case 'database':
        return <Database className="w-3.5 h-3.5 text-amber-400" />;
      default:
        return <Sparkles className="w-3.5 h-3.5 text-amber-400" />;
    }
  };

  return (
    <div className="group rounded-2xl overflow-hidden flex flex-col justify-between h-full bg-[#0a0f1d] border border-amber-500/20 hover:border-amber-400/60 transition-all duration-300 shadow-xl hover:shadow-2xl hover:shadow-amber-500/10">
      
      <div>
        {/* Cover Image or Visual Header */}
        {project.image ? (
          <div className="relative w-full aspect-[16/10] overflow-hidden bg-slate-900 border-b border-amber-500/20">
            <img
              src={project.image}
              alt={project.title[language]}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
              loading="lazy"
            />
            {/* Ambient vignette gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f1d] via-[#0a0f1d]/30 to-transparent" />

            {/* Badges floating on top */}
            <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 z-10">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-slate-950/80 backdrop-blur-md text-amber-300 border border-amber-500/40 shadow-md">
                {getCategoryIcon(project.category)}
                <span>{project.category}</span>
              </span>
              <div className="bg-slate-950/80 backdrop-blur-md rounded-full px-1 border border-amber-500/30">
                <StatusBadge status={project.status} />
              </div>
            </div>
          </div>
        ) : (
          <div className="p-5 pb-0 flex items-center justify-between gap-3">
            <div className="p-2 rounded-xl bg-amber-500/10 border border-amber-500/25 text-amber-400 group-hover:scale-110 transition-transform">
              {getCategoryIcon(project.category)}
            </div>
            <StatusBadge status={project.status} />
          </div>
        )}

        {/* Card Body */}
        <div className="p-5 pb-2">
          <h3 className="text-base font-bold text-white group-hover:text-amber-300 transition-colors line-clamp-2 tracking-tight">
            {project.title[language]}
          </h3>
          
          <p className="mt-1 text-xs text-amber-400/90 font-medium line-clamp-1">
            {project.subtitle[language]}
          </p>

          <p className="mt-2.5 text-xs text-slate-300/80 leading-relaxed line-clamp-3 font-normal">
            {project.summary[language]}
          </p>

          {/* Key Metrics Preview */}
          {project.metrics && project.metrics.length > 0 && (
            <div className="mt-3.5 grid grid-cols-2 gap-2 pt-2.5 border-t border-amber-500/15">
              {project.metrics.slice(0, 2).map((m, idx) => (
                <div key={idx} className="bg-slate-900/60 rounded-lg p-2 text-center border border-amber-500/20">
                  <span className="block text-xs font-bold text-amber-300">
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
      <div className="p-5 pt-2">
        {/* Technologies Pill List */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.technologies.slice(0, 4).map((tech, idx) => (
            <span
              key={idx}
              className="px-2 py-0.5 rounded-md text-[10px] font-medium bg-slate-900/90 text-slate-300 border border-amber-500/20"
            >
              {tech}
            </span>
          ))}
          {project.technologies.length > 4 && (
            <span className="px-1.5 py-0.5 rounded-md text-[10px] font-medium text-amber-400/70">
              +{project.technologies.length - 4}
            </span>
          )}
        </div>

        {/* Action Button */}
        <Link
          to={`/project/${project.id}`}
          className="flex items-center justify-between w-full px-4 py-2.5 rounded-xl bg-slate-900/90 border border-amber-500/30 hover:border-amber-400 hover:bg-gradient-to-r hover:from-amber-400 hover:via-amber-500 hover:to-amber-600 hover:text-slate-950 text-amber-300 font-bold text-xs transition-all shadow-sm group/btn"
        >
          <span>{t.projects.viewProject}</span>
          <ArrowUpRight className="w-4 h-4 transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
        </Link>
      </div>

    </div>
  );
};
