
import React from 'react';
import { SERVICES } from '../constants';
import { CheckCircle2, ArrowRight, Zap, Target, ShieldCheck } from 'lucide-react';

const ServicesView: React.FC = () => {
  const steps = [
    { title: 'Discovery', desc: 'Detailed consultation to understand your business goals and technical requirements.', icon: <Target className="text-blue-600" /> },
    { title: 'Development', desc: 'Agile sprints with weekly demos and constant communication to ensure alignment.', icon: <Zap className="text-orange-600" /> },
    { title: 'Quality Assurance', desc: 'Rigorous testing, security audits, and performance optimization before launch.', icon: <ShieldCheck className="text-green-600" /> }
  ];

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
      <section className="pt-24 pb-20 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h1 className="text-5xl font-bold mb-8">Professional Services <br/><span className="text-blue-400">for Modern Brands.</span></h1>
              <p className="text-xl text-slate-400 leading-relaxed mb-8">
                Whether you need a full SaaS platform or a specialized AI integration, I provide elite engineering talent to push your vision forward.
              </p>
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-2 text-blue-300 bg-blue-900/30 px-4 py-2 rounded-lg text-sm font-semibold">
                  <CheckCircle2 className="w-4 h-4" /> 99.9% Uptime Guarantee
                </div>
                <div className="flex items-center gap-2 text-blue-300 bg-blue-900/30 px-4 py-2 rounded-lg text-sm font-semibold">
                  <CheckCircle2 className="w-4 h-4" /> SEO Optimized
                </div>
              </div>
            </div>
            <div className="grid gap-6">
              {SERVICES.map((s, i) => (
                <div key={i} className="bg-slate-800 p-6 rounded-2xl border border-slate-700 flex items-start gap-4">
                  <div className="bg-slate-700 p-3 rounded-xl">{s.icon}</div>
                  <div>
                    <h3 className="font-bold text-xl mb-1">{s.title}</h3>
                    <p className="text-slate-400 text-sm mb-2">{s.description}</p>
                    <p className="text-blue-400 font-bold">{s.price}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* The Process */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-slate-900 mb-16">The Working Process</h2>
          <div className="grid md:grid-cols-3 gap-12">
            {steps.map((step, i) => (
              <div key={i} className="relative">
                {i < 2 && <ArrowRight className="absolute top-1/2 -right-6 hidden lg:block text-slate-200" />}
                <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-sm border border-slate-100 text-2xl">
                  {step.icon}
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4">{step.title}</h3>
                <p className="text-slate-600 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServicesView;
