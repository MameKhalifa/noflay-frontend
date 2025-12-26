
import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import StatsStrip from './components/StatsStrip';
import PartnersSection from './components/PartnersSection';
import SolutionsGrid from './components/SolutionsGrid';
import XDNSSection from './components/XDNSSection';
import ASMSection from './components/ASMSection';
import SocNocSection from './components/SocNocSection';
import WatchProSection from './components/WatchProSection';
import AboutSection from './components/AboutSection';
import TestimonialSection from './components/TestimonialSection';
import ContactSection from './components/ContactSection';
import DemoSection from './components/DemoSection';
import Footer from './components/Footer';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const handleNavigate = (page: string) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  return (
    <div className="bg-white text-slate-900 min-h-screen font-sans selection:bg-cyan-100 selection:text-cyan-900">
      <Navbar onNavigate={handleNavigate} />
      <main>
        {currentPage === 'home' && (
          <>
            <Hero />
            <StatsStrip />
            <PartnersSection />
            <SolutionsGrid onNavigate={handleNavigate} />
            <TestimonialSection />
            <ContactSection onNavigate={handleNavigate} />
          </>
        )}

        {currentPage === 'xdns' && (
          <>
            <div className="pt-20">
              <XDNSSection />
            </div>
          </>
        )}

        {currentPage === 'asm' && (
          <>
            <div className="pt-20">
              <ASMSection />
            </div>
          </>
        )}

        {currentPage === 'soc' && (
          <>
            <div className="pt-20">
              <SocNocSection onNavigate={handleNavigate} />
            </div>
          </>
        )}

        {currentPage === 'watchpro' && (
          <>
            <div className="pt-20">
              <WatchProSection />
            </div>
          </>
        )}

        {currentPage === 'about' && (
          <>
            <AboutSection />
          </>
        )}

        {currentPage === 'demo' && (
          <>
            <div className="pt-20">
              <DemoSection />
            </div>
          </>
        )}
      </main>
      <Footer />
    </div>
  );
}

export default App;
