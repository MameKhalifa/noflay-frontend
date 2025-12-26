import React, { useState, useEffect, useRef } from 'react';
import { Crosshair, Shield, Bug, Lock, ArrowRight, FileCheck, Terminal, ChevronRight } from 'lucide-react';

// --- CUSTOM CSS POUR L'ANIMATION ET LE GLITCH ---
const animationStyles = `
  /* Animation Rotation Mots */
  .loader-text {
    font-family: inherit;
    font-weight: 700;
    height: 1.1em; 
    display: inline-flex;
    align-items: center;
    overflow: hidden;
    vertical-align: bottom;
    position: relative;
  }

  .words-wrapper {
    display: flex;
    flex-direction: column;
    height: 100%;
    mask-image: linear-gradient(to bottom, transparent 0%, black 20%, black 80%, transparent 100%);
    -webkit-mask-image: linear-gradient(to bottom, transparent 0%, black 20%, black 80%, transparent 100%);
  }

  .word-item {
    display: flex;
    align-items: center;
    height: 100%;
    padding-left: 0.5rem;
    color: #ef4444; 
    animation: spin_words 4s infinite cubic-bezier(0.785, 0.135, 0.15, 0.86);
    white-space: nowrap;
  }

  @keyframes spin_words {
    10% { transform: translateY(-100%); }
    25% { transform: translateY(-100%); }
    35% { transform: translateY(-200%); }
    50% { transform: translateY(-200%); }
    60% { transform: translateY(-300%); }
    75% { transform: translateY(-300%); }
    85% { transform: translateY(-400%); }
    100% { transform: translateY(-400%); }
  }

  /* Effet GLITCH */
  .glitch {
    position: relative;
    color: white;
  }
  .glitch::before,
  .glitch::after {
    content: attr(data-text);
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
  }
  .glitch::before {
    left: 2px;
    text-shadow: -1px 0 #00ffff;
    clip: rect(44px, 450px, 56px, 0);
    animation: glitch-anim 5s infinite linear alternate-reverse;
  }
  .glitch::after {
    left: -2px;
    text-shadow: -1px 0 #ff00ff;
    clip: rect(44px, 450px, 56px, 0);
    animation: glitch-anim2 5s infinite linear alternate-reverse;
  }

  @keyframes glitch-anim {
    0% { clip: rect(31px, 9999px, 94px, 0); }
    4.16% { clip: rect(70px, 9999px, 19px, 0); }
    8.33% { clip: rect(6px, 9999px, 3px, 0); }
    12.5% { clip: rect(38px, 9999px, 58px, 0); }
    16.66% { clip: rect(96px, 9999px, 78px, 0); }
    20.83% { clip: rect(36px, 9999px, 86px, 0); }
    25% { clip: rect(54px, 9999px, 30px, 0); }
    /* ... pause ... */
    100% { clip: rect(69px, 9999px, 11px, 0); }
  }
  @keyframes glitch-anim2 {
    0% { clip: rect(65px, 9999px, 100px, 0); }
    100% { clip: rect(28px, 9999px, 83px, 0); }
  }
`;

// --- COMPOSANT TERMINAL STATIQUE (SANS SIMULATION) ---
const AutoTerminal = () => {
  const lines = [
    { type: 'system', content: 'WatchPro OS v2.4.0 initialized...' },
    { type: 'system', content: 'Establishing secure tunnel to target...' },
    { type: 'success', content: 'Connection established (Latency: 24ms)' },
    { type: 'user', content: 'run port-scan --target 192.168.10.5 --stealth' },
    { type: 'system', content: 'Scanning target infrastructure...' },
    { type: 'warning', content: '[!] Open Port: 22 (SSH) - Weak Cipher Detected' },
    { type: 'warning', content: '[!] Open Port: 8080 (HTTP) - Vulnerable Service' },
    { type: 'user', content: 'analyze --service apache_tomcat' },
    { type: 'system', content: 'Comparing against CVE database...' },
    { type: 'danger', content: '[CRITICAL] CVE-2024-XXXX RCE Vulnerability Found' },
    { type: 'user', content: 'generate-report --format pdf' },
    { type: 'success', content: 'Report generated: ./audit_results.pdf' },
    { type: 'info', content: 'Session closed. Secure your network now.' },
  ];

  return (
    <div className="w-full max-w-2xl mx-auto mt-12 bg-black border border-slate-700 rounded-lg shadow-2xl overflow-hidden font-mono text-sm text-left">
      <div className="bg-slate-800 px-4 py-2 flex items-center gap-2 border-b border-slate-700">
        <div className="w-3 h-3 rounded-full bg-red-500"></div>
        <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
        <div className="w-3 h-3 rounded-full bg-green-500"></div>
        <span className="ml-2 text-slate-400 text-xs">root@watchpro:~</span>
      </div>
      <div className="p-4 h-64 overflow-y-auto">
        {lines.map((line, i) => (
          <div key={i} className="mb-2 break-all">
            {line.type === 'user' ? (
              <div className="text-white">
                <span className="text-red-500 mr-2">➜</span>
                {line.content}
              </div>
            ) : (
              <div className={`
                ${line.type === 'system' ? 'text-slate-400' : ''}
                ${line.type === 'success' ? 'text-green-400' : ''}
                ${line.type === 'warning' ? 'text-yellow-400' : ''}
                ${line.type === 'danger' ? 'text-red-500 font-bold' : ''}
                ${line.type === 'info' ? 'text-blue-400' : ''}
              `}>
                {line.content}
              </div>
            )}
          </div>
        ))}
        {/* Curseur clignotant en attente */}
        <div className="flex items-center mt-2">
          <span className="text-red-500 mr-2">➜</span>
          <span className="w-2 h-4 bg-red-500 animate-pulse"></span>
        </div>
      </div>
    </div>
  );
};

const WatchProPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-900 text-white font-sans selection:bg-red-500/30">
      <style>{animationStyles}</style>

      {/* Hero WatchPro */}
      <div className="relative py-32 px-6 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        {/* Lueur rouge centrale */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-red-600/10 rounded-full blur-[100px] pointer-events-none animate-pulse"></div>

        <div className="max-w-[1200px] mx-auto text-center relative z-10 flex flex-col items-center">

          <h1 className="text-6xl md:text-8xl font-bold mb-8 tracking-tighter flex flex-col md:flex-row items-center justify-center gap-4">
            {/* TITRE GLITCH */}
            <span className="glitch" data-text="WatchPro">WatchPro</span>

            <div className="loader-text text-red-500">
              <div className="words-wrapper">
                <span className="word-item">Red Team</span>
                <span className="word-item">Infiltration</span>
                <span className="word-item">Pentest</span>
                <span className="word-item">Social Eng.</span>
                <span className="word-item">Red Team</span>
              </div>
            </div>
          </h1>

          <p className="text-2xl text-slate-400 max-w-3xl mx-auto mb-12">
            Nous hackons votre entreprise pour que les vrais criminels ne puissent pas le faire. Pentests, ingénierie sociale et simulation d'adversaires.
          </p>

          {/* INNOVATION: TERMINAL AUTOMATIQUE */}
          <AutoTerminal />

          <p className="mt-6 text-slate-500 text-xs uppercase tracking-widest">
            Simulation d'audit en temps réel
          </p>
        </div>
      </div>

      {/* Services Grid */}
      <div className="py-24 bg-slate-800/30 border-y border-slate-800">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-8 rounded-2xl bg-slate-900 border border-slate-800 hover:border-red-500/50 hover:bg-slate-800 transition-all duration-300 group cursor-pointer">
              <div className="w-14 h-14 bg-slate-800 rounded-lg flex items-center justify-center mb-6 group-hover:bg-red-500/20 transition-colors">
                <Crosshair className="w-7 h-7 text-red-500 group-hover:scale-110 transition-transform" />
              </div>
              <h3 className="text-2xl font-bold mb-4 group-hover:text-red-400 transition-colors">Pentest Web & Mobile</h3>
              <p className="text-slate-400 leading-relaxed">
                Audit approfondi de vos applications (OWASP Top 10) pour identifier les failles d'injection, XSS et problèmes d'authentification.
              </p>
            </div>
            <div className="p-8 rounded-2xl bg-slate-900 border border-slate-800 hover:border-red-500/50 hover:bg-slate-800 transition-all duration-300 group cursor-pointer">
              <div className="w-14 h-14 bg-slate-800 rounded-lg flex items-center justify-center mb-6 group-hover:bg-red-500/20 transition-colors">
                <Lock className="w-7 h-7 text-red-500 group-hover:scale-110 transition-transform" />
              </div>
              <h3 className="text-2xl font-bold mb-4 group-hover:text-red-400 transition-colors">Audit Infrastructure</h3>
              <p className="text-slate-400 leading-relaxed">
                Test de résistance de vos serveurs internes, configuration Active Directory et segmentation réseau.
              </p>
            </div>
            <div className="p-8 rounded-2xl bg-slate-900 border border-slate-800 hover:border-red-500/50 hover:bg-slate-800 transition-all duration-300 group cursor-pointer">
              <div className="w-14 h-14 bg-slate-800 rounded-lg flex items-center justify-center mb-6 group-hover:bg-red-500/20 transition-colors">
                <Shield className="w-7 h-7 text-red-500 group-hover:scale-110 transition-transform" />
              </div>
              <h3 className="text-2xl font-bold mb-4 group-hover:text-red-400 transition-colors">Campagne Phishing</h3>
              <p className="text-slate-400 leading-relaxed">
                Testez la vigilance de vos employés avec des scénarios d'attaque réalistes et formations ciblées.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Process */}
      <div className="py-24">
        <div className="max-w-[1000px] mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold">Notre Méthodologie</h2>
            <div className="w-20 h-1 bg-red-500 mx-auto mt-4 rounded-full"></div>
          </div>
          <div className="space-y-6 relative before:absolute before:left-6 before:top-0 before:h-full before:w-0.5 before:bg-slate-800">
            <div className="flex gap-8 items-start relative">
              <div className="w-12 h-12 rounded-full bg-slate-900 border-2 border-red-500 flex items-center justify-center font-bold text-xl flex-shrink-0 z-10 text-red-500 shadow-[0_0_15px_rgba(239,68,68,0.5)]">1</div>
              <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700 w-full hover:border-red-500/30 transition-colors">
                <h4 className="text-xl font-bold mb-2 flex items-center gap-2">Reconnaissance (OSINT) <ArrowRight className="w-4 h-4 text-slate-500" /></h4>
                <p className="text-slate-400">Collecte d'informations publiques sur votre entreprise pour préparer l'attaque (employés, technologies, fuites de données).</p>
              </div>
            </div>
            <div className="flex gap-8 items-start relative">
              <div className="w-12 h-12 rounded-full bg-slate-900 border-2 border-red-500/60 flex items-center justify-center font-bold text-xl flex-shrink-0 z-10 text-red-500/80">2</div>
              <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700 w-full hover:border-red-500/30 transition-colors">
                <h4 className="text-xl font-bold mb-2 flex items-center gap-2">Exploitation <ArrowRight className="w-4 h-4 text-slate-500" /></h4>
                <p className="text-slate-400">Tentative d'intrusion active, élévation de privilèges et mouvement latéral au sein du réseau.</p>
              </div>
            </div>
            <div className="flex gap-8 items-start relative">
              <div className="w-12 h-12 rounded-full bg-slate-900 border-2 border-red-500/30 flex items-center justify-center font-bold text-xl flex-shrink-0 z-10 text-red-500/60">3</div>
              <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700 w-full hover:border-red-500/30 transition-colors">
                <h4 className="text-xl font-bold mb-2 flex items-center gap-2">Reporting & Correction <FileCheck className="w-4 h-4 text-green-500" /></h4>
                <p className="text-slate-400">Rapport détaillé avec preuves de concept (PoC), évaluation de l'impact financier et recommandations de remédiation.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WatchProPage;