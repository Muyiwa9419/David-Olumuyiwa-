
import React from 'react';
import { SKILLS, TEAM_MEMBERS } from '../constants';
import { Users, Shield, Target, Award, Github, Linkedin, Twitter } from 'lucide-react';

const AboutView: React.FC = () => {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Collective Header */}
      <section className="pt-24 pb-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-7xl font-black text-slate-900 tracking-tighter mb-8">
            The Collective <br/><span className="gradient-text">Philosophy.</span>
          </h1>
          <p className="max-w-3xl mx-auto text-xl text-slate-600 leading-relaxed mb-12">
            Nexus Collective was founded on the belief that small, elite, multi-disciplinary teams can outperform traditional agencies. We operate as a high-trust network of senior experts dedicated to craftsmanship.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
             <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 flex flex-col items-center">
                <Shield className="w-8 h-8 text-blue-600 mb-3" />
                <span className="text-xs font-black uppercase tracking-widest">Security First</span>
             </div>
             <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 flex flex-col items-center">
                <Target className="w-8 h-8 text-orange-600 mb-3" />
                <span className="text-xs font-black uppercase tracking-widest">Outcome Driven</span>
             </div>
             <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 flex flex-col items-center">
                <Award className="w-8 h-8 text-green-600 mb-3" />
                <span className="text-xs font-black uppercase tracking-widest">Elite Talent</span>
             </div>
             <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 flex flex-col items-center">
                <Users className="w-8 h-8 text-purple-600 mb-3" />
                <span className="text-xs font-black uppercase tracking-widest">Agile Sync</span>
             </div>
          </div>
        </div>
      </section>

      {/* Meet the Team */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Our Core Collective</h2>
            <p className="text-slate-500 max-w-xl mx-auto uppercase text-xs font-bold tracking-widest">Senior specialists leading every engagement</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {TEAM_MEMBERS.map((member, i) => (
              <div key={i} className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm hover:shadow-xl transition-all group">
                <div className="mb-6 relative">
                  <img src={member.avatar} alt={member.name} className="w-24 h-24 rounded-full mx-auto object-cover border-4 border-white shadow-lg" />
                  <div className="absolute inset-0 rounded-full border border-blue-600 opacity-0 group-hover:scale-110 group-hover:opacity-100 transition-all"></div>
                </div>
                <div className="text-center">
                  <h3 className="text-xl font-bold text-slate-900 mb-1">{member.name}</h3>
                  <p className="text-blue-600 font-bold text-sm mb-4">{member.role}</p>
                  <p className="text-slate-500 text-sm mb-6 leading-relaxed">Specializing in {member.specialty} for scale-ready infrastructures.</p>
                  <div className="flex justify-center gap-4">
                    <Linkedin className="w-4 h-4 text-slate-400 hover:text-blue-600 cursor-pointer" />
                    <Twitter className="w-4 h-4 text-slate-400 hover:text-blue-400 cursor-pointer" />
                    <Github className="w-4 h-4 text-slate-400 hover:text-slate-900 cursor-pointer" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Global Capabilities */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-slate-900 rounded-[3rem] p-12 md:p-20 text-white grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-5xl font-bold mb-8">Our Collective <span className="text-blue-400">Stack.</span></h2>
              <p className="text-slate-400 leading-relaxed text-lg mb-8">
                We don't just use tools; we architect solutions. Our technical stack is curated for durability, speed, and the unique challenges of modern AI integrations.
              </p>
              <div className="flex flex-wrap gap-2">
                {SKILLS.map(skill => (
                  <span key={skill.name} className="px-4 py-2 bg-slate-800 border border-slate-700 rounded-xl text-xs font-bold flex items-center gap-2">
                    <span>{skill.icon}</span> {skill.name}
                  </span>
                ))}
              </div>
            </div>
            <div className="aspect-video bg-slate-800 rounded-2xl overflow-hidden border border-slate-700 flex items-center justify-center p-8">
                <div className="grid grid-cols-3 gap-8 opacity-50">
                   {[...Array(6)].map((_, i) => (
                     <div key={i} className="h-12 w-12 bg-slate-700 rounded-lg animate-pulse" style={{ animationDelay: `${i * 150}ms` }}></div>
                   ))}
                </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutView;
