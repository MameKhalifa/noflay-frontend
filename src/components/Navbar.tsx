
import React, { useState, useEffect } from 'react';
import { Menu, X, Network, ChevronDown, ChevronRight } from 'lucide-react';
import { NAV_ITEMS, EXTERNAL_LINKS } from '../constants';
import Button from './Button';
import GetDemoButton from './GetDemoButton';

interface NavbarProps {
  onNavigate?: (page: string) => void;
}

const Navbar: React.FC<NavbarProps> = ({ onNavigate }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleExternalRedirect = (url: string) => {
    // Dans une vraie app, window.location.href = url;
    // Ici on fait juste une alerte pour la démo
    alert(`Redirection vers : ${url}`);
  };

  const handleNavigation = (href: string) => {
    if (!href) return;

    // External or Login
    if (href.startsWith('http')) {
      handleExternalRedirect(href);
      return;
    }

    // Special handling for pages
    if (onNavigate) {
      if (href === '#xdns') { onNavigate('xdns'); setIsOpen(false); return; }
      if (href === '#asm') { onNavigate('asm'); setIsOpen(false); return; }
      if (href === '#soc') { onNavigate('soc'); setIsOpen(false); return; }
      if (href === '#watchpro') { onNavigate('watchpro'); setIsOpen(false); return; }
      if (href === '#about') { onNavigate('about'); setIsOpen(false); return; }
      if (href === '#demo') { onNavigate('demo'); setIsOpen(false); return; }
      if (href === '#home' || href === '#hero') { onNavigate('home'); window.scrollTo(0, 0); setIsOpen(false); return; }
    }

    // Default: try to scroll if element exists (works if we are on the page)
    // If we are on a sub-page and click a Home link (#solutions), we need to go Home.
    if (onNavigate && (href === '#solutions' || href === '#contact')) {
      onNavigate('home');
      // Allow time for render then scroll
      setTimeout(() => {
        document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
      setIsOpen(false);
      return;
    }

    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    } else if (onNavigate) {
      // If element not found, maybe go home?
      onNavigate('home');
      setTimeout(() => {
        document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
      setIsOpen(false);
    }
  };

  const handleDemoClick = () => {
    if (onNavigate) {
      onNavigate('demo');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-navy-900/95 backdrop-blur-md shadow-xl py-3' : 'bg-navy-900 py-5'}`}>
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative">
        <div className="flex items-center justify-between">

          {/* Logo (Left) */}
          <div
            className="flex items-center gap-3 cursor-pointer group flex-shrink-0 z-20"
            onClick={() => {
              if (onNavigate) onNavigate('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
              setIsOpen(false); // Ferme le menu mobile si ouvert
            }}
          >
            <div className="w-10 h-10 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(6,182,212,0.5)] transition-transform group-hover:scale-105">
              <Network className="text-white w-5 h-5" />
            </div>
            <span className="font-bold text-xl tracking-tight text-white">
              NOFLAY<span className="font-light text-cyan-400">Networks</span>
            </span>
          </div>

          {/* Desktop/Tablet Menu - Centered Absolute */}
          <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 items-center gap-4 lg:gap-10">
            <div className="flex items-center gap-4 lg:gap-6">
              {NAV_ITEMS.map((item) => (
                <div key={item.label} className="relative group py-2">
                  <button
                    onClick={() => {
                      if (!item.children && item.href) {
                        handleNavigation(item.href);
                      }
                    }}
                    className="flex items-center gap-1.5 text-[13px] lg:text-[15px] font-medium text-slate-300 group-hover:text-white transition-colors focus:outline-none whitespace-nowrap"
                  >
                    {item.label}
                    {item.children && <ChevronDown className="w-3.5 h-3.5 opacity-70 group-hover:rotate-180 transition-transform duration-300" />}
                  </button>

                  {/* Enhanced Dropdown */}
                  {item.children && (
                    <div className="absolute top-full left-1/2 -translate-x-1/2 w-80 pt-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform translate-y-2 group-hover:translate-y-0 z-50">
                      <div className="bg-[#0B1120] border border-slate-800 rounded-xl shadow-2xl overflow-hidden relative ring-1 ring-white/10">
                        {/* Top Accent Line */}
                        <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-cyan-500 to-blue-600"></div>

                        <div className="p-2 text-left">
                          {item.children.map((subItem) => (
                            <a
                              key={subItem.label}
                              href={subItem.href}
                              onClick={(e) => { e.preventDefault(); handleNavigation(subItem.href || '#'); }}
                              className="flex items-start gap-4 p-3 rounded-lg hover:bg-white/5 group/item transition-colors cursor-pointer"
                            >
                              <div className="flex-shrink-0 mt-1 p-2 rounded-md bg-slate-800 text-cyan-400 group-hover/item:bg-cyan-500 group-hover/item:text-white transition-colors">
                                {subItem.icon || <ChevronRight className="w-4 h-4" />}
                              </div>
                              <div>
                                <div className="text-sm font-semibold text-slate-200 group-hover/item:text-cyan-400 transition-colors">
                                  {subItem.label}
                                </div>
                                <div className="text-xs text-slate-500 mt-0.5 leading-snug">
                                  {subItem.description}
                                </div>
                              </div>
                            </a>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Right Side (Button + Mobile Toggle) */}
          <div className="flex items-center gap-4 z-20">
            <div className="hidden md:block">
              <GetDemoButton onClick={handleDemoClick} />
            </div>

            {/* Mobile menu button */}
            <div className="flex md:hidden">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="inline-flex items-center justify-center p-2 rounded-md text-slate-300 hover:text-white hover:bg-slate-800 focus:outline-none"
              >
                {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-navy-900 border-t border-slate-800 absolute w-full shadow-2xl h-screen overflow-y-auto pb-20">
          <div className="px-4 pt-4 space-y-2">
            {NAV_ITEMS.map((item) => (
              <div key={item.label} className="py-2">
                <div
                  className="font-bold text-white text-lg px-2 mb-2 cursor-pointer"
                  onClick={() => {
                    if (!item.children && item.href) {
                      handleNavigation(item.href);
                    }
                  }}
                >
                  {item.label}
                </div>
                {item.children && (
                  <div className="space-y-1">
                    {item.children.map((subItem) => (
                      <a
                        key={subItem.label}
                        href={subItem.href}
                        className="flex items-center gap-3 px-3 py-3 rounded-lg text-slate-400 hover:text-cyan-400 hover:bg-white/5"
                        onClick={(e) => { e.preventDefault(); handleNavigation(subItem.href || '#'); }}
                      >
                        <div className="text-slate-500">
                          {subItem.icon}
                        </div>
                        <div>
                          <div className="text-sm font-medium text-slate-200">{subItem.label}</div>
                          <div className="text-xs text-slate-500">{subItem.description}</div>
                        </div>
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div className="pt-4 border-t border-slate-800 mt-4">
              <GetDemoButton onClick={handleDemoClick} />
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
