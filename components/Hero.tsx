
import React from 'react';
import { ArrowRight, Users, ChevronRight } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative pt-20 pb-32 overflow-hidden hero-gradient border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-slate-900 text-white text-xs font-bold uppercase tracking-widest mb-8">
            <Users className="w-3 h-3 mr-2 text-blue-400" />
            A Collective of Senior Engineers & Designers
          </div>
          <h1 className="text-5xl md:text-8xl font-black text-slate-900 tracking-tighter mb-8 leading-[0.9]">
            Collective Intelligence <br />
            <span className="gradient-text">Studio Grade.</span>
          </h1>
          <p className="max-w-3xl mx-auto text-xl md:text-2xl text-slate-500 mb-12 leading-relaxed font-medium">
            We are an elite studio delivering engineering excellence for high-stakes digital products. Ex-FAANG, borderless, and AI-native.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <a 
              href="#projects" 
              className="px-10 py-5 bg-blue-600 text-white rounded-full font-black text-lg hover:bg-blue-700 transition-all flex items-center justify-center group shadow-xl shadow-blue-500/20"
            >
              Our Portfolio
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a 
              href="#contact" 
              className="px-10 py-5 bg-white text-slate-900 border border-slate-200 rounded-full font-black text-lg hover:border-blue-600 hover:text-blue-600 transition-all flex items-center justify-center"
            >
              Inquire Now
              <ChevronRight className="ml-1 w-5 h-5" />
            </a>
          </div>
        </div>

        <div className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-8 opacity-60">
           <div className="flex flex-col items-center">
              <span className="text-4xl font-black text-slate-900">120+</span>
              <span className="text-xs font-bold text-slate-400 uppercase">Projects Shipped</span>
           </div>
           <div className="flex flex-col items-center">
              <span className="text-4xl font-black text-slate-900">$50M+</span>
              <span className="text-xs font-bold text-slate-400 uppercase">Client Capital Raised</span>
           </div>
           <div className="flex flex-col items-center">
              <span className="text-4xl font-black text-slate-900">100%</span>
              <span className="text-xs font-bold text-slate-400 uppercase">Remote Native</span>
           </div>
           <div className="flex flex-col items-center">
              <span className="text-4xl font-black text-slate-900">12ms</span>
              <span className="text-xs font-bold text-slate-400 uppercase">Avg Response Time</span>
           </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
