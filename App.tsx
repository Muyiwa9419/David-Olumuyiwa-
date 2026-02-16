
import React, { useState } from 'react';
import Navbar from './components/Navbar';
import HomeView from './views/HomeView';
import AboutView from './views/AboutView';
import ProjectsView from './views/ProjectsView';
import ServicesView from './views/ServicesView';
import ContactView from './views/ContactView';
import AiAssistant from './components/AiAssistant';
import { Github, Linkedin, Mail, Twitter } from 'lucide-react';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState('home');

  const renderView = () => {
    switch (currentView) {
      case 'home': return <HomeView onNavigate={setCurrentView} />;
      case 'about': return <AboutView />;
      case 'projects': return <ProjectsView />;
      case 'services': return <ServicesView />;
      case 'contact': return <ContactView />;
      default: return <HomeView onNavigate={setCurrentView} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Navbar currentView={currentView} onNavigate={setCurrentView} />
      
      <main className="flex-grow">
        {renderView()}
      </main>

      <footer className="py-20 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            <div className="md:col-span-2">
              <div 
                className="text-3xl font-black gradient-text tracking-tighter cursor-pointer mb-6" 
                onClick={() => setCurrentView('home')}
              >
                NEXUS COLLECTIVE
              </div>
              <p className="text-slate-500 max-w-sm leading-relaxed">
                A premier engineering and design collective building high-performance digital solutions for the next generation of software pioneers.
              </p>
            </div>
            <div>
              <h4 className="font-black text-xs uppercase tracking-widest mb-6">Explore</h4>
              <ul className="space-y-4 text-sm text-slate-500">
                <li><button onClick={() => setCurrentView('projects')} className="hover:text-blue-600 transition-colors">Our Work</button></li>
                <li><button onClick={() => setCurrentView('services')} className="hover:text-blue-600 transition-colors">Capabilities</button></li>
                <li><button onClick={() => setCurrentView('about')} className="hover:text-blue-600 transition-colors">The Team</button></li>
              </ul>
            </div>
            <div>
              <h4 className="font-black text-xs uppercase tracking-widest mb-6">Social</h4>
              <div className="flex gap-4">
                 <a href="#" className="text-slate-400 hover:text-blue-600 transition-colors"><Twitter className="w-5 h-5" /></a>
                 <a href="#" className="text-slate-400 hover:text-blue-600 transition-colors"><Github className="w-5 h-5" /></a>
                 <a href="#" className="text-slate-400 hover:text-blue-600 transition-colors"><Linkedin className="w-5 h-5" /></a>
              </div>
            </div>
          </div>
          <div className="pt-8 border-t border-slate-100 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">© 2024 Nexus Collective Studio. San Francisco // Remote.</p>
            <div className="flex gap-8 text-xs font-bold text-slate-400 uppercase tracking-widest">
               <a href="#" className="hover:text-slate-900">Privacy Policy</a>
               <a href="#" className="hover:text-slate-900">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>

      <AiAssistant />
    </div>
  );
};

export default App;
