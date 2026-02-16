
import React from 'react';
import { Mail, MapPin, Linkedin, Github, Twitter, MessageSquare, Clock } from 'lucide-react';

const ContactView: React.FC = () => {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 min-h-screen bg-slate-50">
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-[4rem] shadow-2xl overflow-hidden border border-slate-200">
            <div className="grid lg:grid-cols-2">
              {/* Left Side: Studio Info */}
              <div className="bg-slate-900 p-12 lg:p-24 text-white">
                <h1 className="text-5xl md:text-7xl font-black mb-8 tracking-tighter leading-[0.9]">Start a <br/><span className="text-blue-400">Venture.</span></h1>
                <p className="text-xl text-slate-400 mb-12 font-medium leading-relaxed">
                  We specialize in taking complex technical challenges and turning them into market-ready assets. Our team is currently accepting high-impact engagements for Q1-Q2 2025.
                </p>

                <div className="space-y-8 mb-16">
                  <div className="flex items-center gap-6">
                    <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center text-blue-400 border border-white/10">
                      <Mail className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-xs font-black text-slate-500 uppercase tracking-widest">Inquiries</p>
                      <p className="text-xl font-bold">studio@nexuscollective.io</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center text-blue-400 border border-white/10">
                      <Clock className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-xs font-black text-slate-500 uppercase tracking-widest">Typical Sync</p>
                      <p className="text-xl font-bold">Within 24 Hours</p>
                    </div>
                  </div>
                </div>

                <div className="flex gap-4">
                  {[Linkedin, Github, Twitter].map((Icon, i) => (
                    <a key={i} href="#" className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors text-white border border-white/10">
                      <Icon className="w-5 h-5" />
                    </a>
                  ))}
                </div>
              </div>

              {/* Right Side: Inquiry Form */}
              <div className="p-12 lg:p-24">
                <form onSubmit={e => e.preventDefault()} className="space-y-8">
                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-3">
                      <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Full Name</label>
                      <input type="text" className="w-full px-5 py-5 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none font-bold" placeholder="Alex Chen" />
                    </div>
                    <div className="space-y-3">
                      <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Company Email</label>
                      <input type="email" className="w-full px-5 py-5 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none font-bold" placeholder="alex@venture.com" />
                    </div>
                  </div>
                  <div className="space-y-3">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Engagement Type</label>
                    <select className="w-full px-5 py-5 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none font-bold appearance-none">
                      <option>SaaS Development (Full-Cycle)</option>
                      <option>AI Strategy & Integration</option>
                      <option>Design System Architecture</option>
                      <option>Technical Consultation</option>
                    </select>
                  </div>
                  <div className="space-y-3">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Project Scope</label>
                    <textarea className="w-full px-5 py-5 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none h-44 font-bold" placeholder="Tell us about the problem you are solving..."></textarea>
                  </div>
                  <button className="w-full py-6 bg-blue-600 text-white font-black rounded-2xl hover:bg-blue-700 transition-all text-lg shadow-2xl shadow-blue-500/20 flex items-center justify-center gap-3 group uppercase tracking-widest">
                    Submit Inquiry
                    <MessageSquare className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactView;
