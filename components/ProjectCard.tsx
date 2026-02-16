
import React, { useState } from 'react';
import { Project } from '../types';
import { ExternalLink, Github, Sparkles, Loader2 } from 'lucide-react';
import { generateProjectSummary } from '../services/geminiService';

interface ProjectCardProps {
  project: Project;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  const [aiSummary, setAiSummary] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleAiSummary = async () => {
    if (aiSummary) return;
    setLoading(true);
    const summary = await generateProjectSummary(project.title, project.description);
    setAiSummary(summary);
    setLoading(false);
  };

  return (
    <div className="bg-white rounded-2xl overflow-hidden border border-slate-200 hover:shadow-xl transition-all group">
      <div className="relative overflow-hidden h-48 sm:h-64">
        <img 
          src={project.imageUrl} 
          alt={project.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6 gap-3">
          <a href={project.link} className="p-2 bg-white rounded-full text-slate-900 hover:bg-blue-600 hover:text-white transition-colors">
            <ExternalLink className="w-5 h-5" />
          </a>
          <a href={project.github} className="p-2 bg-white rounded-full text-slate-900 hover:bg-blue-600 hover:text-white transition-colors">
            <Github className="w-5 h-5" />
          </a>
        </div>
      </div>
      
      <div className="p-6">
        <div className="flex flex-wrap gap-2 mb-4">
          {project.tags.map(tag => (
            <span key={tag} className="px-2 py-1 bg-slate-100 text-slate-600 text-xs font-semibold rounded uppercase tracking-wider">
              {tag}
            </span>
          ))}
        </div>
        <h3 className="text-xl font-bold text-slate-900 mb-2">{project.title}</h3>
        <p className="text-slate-600 mb-6 line-clamp-2">{project.description}</p>
        
        {/* AI Section */}
        <div className="mt-4 pt-4 border-t border-slate-100">
          {aiSummary ? (
            <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 animate-in fade-in slide-in-from-bottom-2 duration-500">
              <div className="flex items-center gap-2 mb-2">
                <Sparkles className="w-4 h-4 text-blue-600" />
                <span className="text-xs font-bold text-blue-700 uppercase">AI Case Study Summary</span>
              </div>
              <p className="text-sm text-blue-900 italic leading-relaxed">"{aiSummary}"</p>
            </div>
          ) : (
            <button 
              onClick={handleAiSummary}
              disabled={loading}
              className="flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors disabled:opacity-50"
            >
              {loading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Sparkles className="w-4 h-4" />
              )}
              {loading ? "Generating Insight..." : "Summarize with Gemini AI"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
