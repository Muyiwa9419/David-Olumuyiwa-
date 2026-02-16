
import React from 'react';
import { SERVICES } from '../constants';
import { CheckCircle2 } from 'lucide-react';

const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black mb-4 uppercase tracking-tighter">Capabilities</h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg font-medium leading-relaxed">
            Enterprise-grade engineering delivered with the agility of a startup. Our collective focuses on durability and scale.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-12">
          {SERVICES.map((service, index) => (
            <div 
              key={index} 
              className="bg-slate-800 p-10 rounded-[3rem] border border-slate-700 hover:border-blue-500 transition-all flex flex-col group"
            >
              <div className="mb-8 p-5 bg-slate-700/50 rounded-3xl w-fit group-hover:bg-blue-600/20 transition-colors">
                {service.icon}
              </div>
              <h3 className="text-2xl font-black mb-4 uppercase tracking-tight">{service.title}</h3>
              <p className="text-slate-400 mb-8 flex-grow leading-relaxed">{service.description}</p>
              
              <div className="space-y-4 mb-8 border-t border-slate-700 pt-8">
                <div className="flex items-center gap-3 text-xs font-bold text-slate-300 uppercase tracking-widest">
                  <CheckCircle2 className="w-4 h-4 text-blue-400" /> Collaborative Sprinting
                </div>
                <div className="flex items-center gap-3 text-xs font-bold text-slate-300 uppercase tracking-widest">
                  <CheckCircle2 className="w-4 h-4 text-blue-400" /> Dedicated Technical Lead
                </div>
                <div className="flex items-center gap-3 text-xs font-bold text-slate-300 uppercase tracking-widest">
                  <CheckCircle2 className="w-4 h-4 text-blue-400" /> End-to-End Delivery
                </div>
              </div>

              <div>
                <span className="text-blue-400 font-black block mb-6 text-sm uppercase tracking-widest">{service.price}</span>
                <a 
                  href="#contact" 
                  className="block text-center py-4 bg-white text-slate-900 font-black rounded-2xl hover:bg-blue-600 hover:text-white transition-all uppercase text-sm tracking-widest"
                >
                  Book Assessment
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
