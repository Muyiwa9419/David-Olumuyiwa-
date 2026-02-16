
import React from 'react';
import Hero from '../components/Hero';
import ProjectCard from '../components/ProjectCard';
import Services from '../components/Services';
import { PROJECTS, TESTIMONIALS } from '../constants';
import { ExternalLink } from 'lucide-react';

interface HomeViewProps {
  onNavigate: (view: string) => void;
}

const HomeView: React.FC<HomeViewProps> = ({ onNavigate }) => {
  return (
    <>
      <Hero />
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <h2 className="text-4xl font-black text-slate-900 mb-4 tracking-tighter uppercase">Selected Ventures</h2>
              <p className="text-slate-500 text-lg max-w-xl font-medium leading-relaxed">
                A selection of high-impact products architected and delivered by our studio.
              </p>
            </div>
            <button 
              onClick={() => onNavigate('projects')} 
              className="flex items-center text-blue-600 font-black uppercase text-xs tracking-widest hover:gap-3 transition-all"
            >
              Browse Full Portfolio <ExternalLink className="ml-2 w-4 h-4" />
            </button>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
            {PROJECTS.map(project => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>

      <Services />

      <section className="py-24 bg-slate-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-black text-center mb-16 text-slate-900 tracking-tighter uppercase">Studio Success</h2>
          <div className="grid md:grid-cols-2 gap-12">
            {TESTIMONIALS.map((t, idx) => (
              <div key={idx} className="bg-white p-12 rounded-[3rem] border border-slate-200 shadow-sm relative group hover:border-blue-500 transition-colors">
                <div className="text-8xl text-blue-50/50 font-black absolute top-6 left-8 select-none">“</div>
                <p className="text-xl text-slate-700 italic mb-10 relative z-10 leading-relaxed font-medium">
                  {t.content}
                </p>
                <div className="flex items-center gap-4 relative z-10">
                  <img src={t.avatar} alt={t.name} className="w-16 h-16 rounded-full border-2 border-slate-100" />
                  <div>
                    <h4 className="font-black text-slate-900 uppercase text-xs tracking-widest">{t.name}</h4>
                    <p className="text-xs text-slate-500 font-bold uppercase tracking-widest mt-1">{t.role} @ {t.company}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default HomeView;
