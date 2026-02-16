
import React from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  currentView: string;
  onNavigate: (view: string) => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentView, onNavigate }) => {
  const [isOpen, setIsOpen] = React.useState(false);

  const navLinks = [
    { name: 'Home', view: 'home' },
    { name: 'Work', view: 'projects' },
    { name: 'Services', view: 'services' },
    { name: 'The Collective', view: 'about' },
    { name: 'Inquire', view: 'contact' },
  ];

  const handleNav = (view: string) => {
    onNavigate(view);
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center cursor-pointer" onClick={() => handleNav('home')}>
            <span className="text-2xl font-black tracking-tighter gradient-text uppercase">Nexus Collective</span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex space-x-8 items-center">
            {navLinks.map((link) => (
              <button 
                key={link.name} 
                onClick={() => handleNav(link.view)}
                className={`text-sm font-bold tracking-tight transition-colors ${
                  currentView === link.view ? 'text-blue-600' : 'text-slate-500 hover:text-blue-600'
                }`}
              >
                {link.name}
              </button>
            ))}
            <button 
              onClick={() => handleNav('contact')} 
              className="bg-slate-900 text-white px-5 py-2 rounded-full font-bold text-sm hover:bg-blue-600 transition-all transform hover:scale-105"
            >
              Start Project
            </button>
          </div>

          {/* Mobile button */}
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-slate-600">
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 py-4 px-4 space-y-4 shadow-lg animate-in slide-in-from-top duration-300">
          {navLinks.map((link) => (
            <button 
              key={link.name} 
              onClick={() => handleNav(link.view)}
              className={`block w-full text-left px-4 py-3 font-bold rounded-lg ${
                currentView === link.view ? 'bg-blue-50 text-blue-600' : 'text-slate-600'
              }`}
            >
              {link.name}
            </button>
          ))}
          <button 
            onClick={() => handleNav('contact')} 
            className="block w-full text-center bg-slate-900 text-white px-5 py-3 rounded-lg font-bold"
          >
            Start Project
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
