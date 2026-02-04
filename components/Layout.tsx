
import React, { useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { Menu, X, Instagram, Facebook, Mail } from 'lucide-react';
import { NAV_LINKS } from '../constants';

const Layout: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="min-h-screen flex flex-col font-sans text-stone-800 bg-sakhi-bg selection:bg-sakhi-dark selection:text-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-sakhi-bg/95 backdrop-blur-md border-b border-sakhi-dark/5 shadow-sm transition-all duration-300 h-28 md:h-36">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
          <div className="relative flex justify-between items-center h-full"> 
            
            {/* Desktop Menu Left */}
            <div className="hidden md:flex space-x-8 items-center flex-1 justify-start">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`text-sm tracking-widest uppercase transition-all duration-300 relative group ${
                    isActive(link.path) ? 'text-sakhi-dark font-bold' : 'text-stone-600 hover:text-sakhi-dark'
                  }`}
                >
                  {link.name}
                  <span className={`absolute -bottom-2 left-0 w-0 h-0.5 bg-sakhi-dark transition-all duration-300 group-hover:w-full ${isActive(link.path) ? 'w-full' : ''}`}></span>
                </Link>
              ))}
            </div>

            {/* Logo Area (Centered Absolute) */}
            <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20 flex justify-center items-center w-full md:w-auto pointer-events-none">
                <Link to="/" className="group block pointer-events-auto">
                {!logoError ? (
                    <img 
                    src="/logo.svg" 
                    alt="Sakhi Attires" 
                    className="h-24 md:h-32 w-auto max-w-[80vw] md:max-w-none object-contain transition-transform duration-300 group-hover:scale-105 drop-shadow-sm"
                    onError={() => setLogoError(true)} 
                    />
                ) : (
                    /* Fallback Logo if Image Fails */
                    <div className="flex flex-col items-center border-2 border-sakhi-dark/10 p-2 rounded-full bg-white/50 backdrop-blur-sm">
                        <span className="font-serif text-xl md:text-3xl font-bold text-sakhi-dark tracking-wider">SAKHI</span>
                        <div className="flex items-center gap-1 md:gap-2 w-full">
                            <div className="h-[1px] bg-sakhi-accent flex-1"></div>
                            <span className="text-[8px] md:text-[10px] uppercase tracking-[0.3em] text-sakhi-accent">Attires</span>
                            <div className="h-[1px] bg-sakhi-accent flex-1"></div>
                        </div>
                    </div>
                )}
                </Link>
            </div>

            {/* Desktop Menu Right */}
            <div className="hidden md:flex justify-end items-center flex-1 space-x-6">
              <Link to="/admin" className="text-xs text-sakhi-light hover:text-sakhi-dark font-medium uppercase tracking-wider border border-sakhi-light/30 px-4 py-2 rounded-full hover:bg-sakhi-light hover:text-white transition-all">
                Admin Area
              </Link>
            </div>

            {/* Mobile Menu Button - Absolute Right */}
            <div className="absolute right-0 md:hidden flex items-center z-30">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-sakhi-dark p-2 hover:bg-sakhi-dark/10 rounded-full transition-colors focus:outline-none"
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        {isMenuOpen && (
          <div className="md:hidden bg-sakhi-bg border-b border-sakhi-dark/10 animate-fade-in-down shadow-lg absolute w-full left-0 top-full">
            <div className="px-6 py-6 space-y-4 flex flex-col items-center">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsMenuOpen(false)}
                  className={`text-lg font-serif tracking-wide ${
                    isActive(link.path) 
                      ? 'text-sakhi-dark font-bold border-b-2 border-sakhi-dark' 
                      : 'text-stone-700 hover:text-sakhi-dark'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <div className="h-px w-12 bg-sakhi-dark/10 my-2"></div>
              <Link to="/admin" onClick={() => setIsMenuOpen(false)} className="text-sm text-stone-500 hover:text-sakhi-dark uppercase tracking-widest">Admin Area</Link>
            </div>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="flex-grow pt-28 md:pt-36">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-sakhi-dark text-sakhi-bg pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
            <div>
              <h3 className="font-serif text-2xl mb-4 text-sakhi-bg">Sakhi Attires</h3>
              <p className="text-sakhi-bg/80 font-light text-sm leading-relaxed max-w-xs mx-auto md:mx-0">
                Crafting timeless ethnic elegance tailored uniquely to you. Every stitch tells a story of tradition and grace.
              </p>
            </div>
            <div className="flex flex-col items-center md:items-start space-y-4">
              <h4 className="font-bold text-sm uppercase tracking-widest text-sakhi-accent">Quick Links</h4>
              <Link to="/order" className="text-sm hover:text-sakhi-accent transition-colors">Custom Orders</Link>
              <Link to="/" className="text-sm hover:text-sakhi-accent transition-colors">Our Story</Link>
            </div>
            <div className="flex flex-col items-center md:items-start">
               <h4 className="font-bold text-sm uppercase tracking-widest text-sakhi-accent mb-4">Connect</h4>
               <div className="flex space-x-6">
                 <a href="#" className="hover:text-sakhi-accent transition-colors"><Instagram size={20} /></a>
                 <a href="#" className="hover:text-sakhi-accent transition-colors"><Facebook size={20} /></a>
                 <a href="#" className="hover:text-sakhi-accent transition-colors"><Mail size={20} /></a>
               </div>
               <p className="mt-6 text-xs text-sakhi-bg/60">
                 © {new Date().getFullYear()} Sakhi Attires. All rights reserved.
               </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
