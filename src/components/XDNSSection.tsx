import React, { useState, useEffect, useRef } from 'react';
import {
  Clock, Users, ShieldAlert, Laptop, Cpu, Database, Network, Lock,
  Activity, Globe, AlertTriangle, CheckCircle, XCircle, Server, Map,
  Search, FileWarning, ShieldCheck, ArrowRight, Zap, Menu, Filter, RefreshCw, Download, ChevronDown, LayoutDashboard, MapPin
} from 'lucide-react';

// --- CUSTOM CSS ---
const customStyles = `
  :root {
    --bg-color: #050507;
    --card-bg: #111218;
    --card-hover: #1a1c26;
    --primary: #3b82f6;
    --accent: #10b981;
    --danger: #ef4444;
    --warning: #f59e0b;
    --text-main: #f8fafc;
    --text-muted: #94a3b8;
    --border: rgba(255, 255, 255, 0.08);
    --terminal-bg: #0c0c0c;
  }
  
  html {
    scroll-behavior: smooth;
  }

  body {
    background-color: var(--bg-color);
    color: var(--text-main);
    font-family: 'Inter', system-ui, sans-serif;
    overflow-x: hidden;
  }

  /* --- SOC SCAN ANIMATION --- */
  .soc-scan-loader {
    position: relative;
    display: inline-block;
    color: #2563eb;
    font-weight: 800;
    font-style: italic;
    padding: 0 4px;
  }
  
  .soc-scan-loader span {
    display: inline-block;
    animation: soc-cut 2s infinite;
    transition: 1s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  }

  .soc-scan-loader::after {
    position: absolute;
    content: "";
    width: 100%;
    height: 6px;
    border-radius: 4px;
    background-color: rgba(37, 99, 235, 0.4);
    top: 0px;
    filter: blur(8px);
    animation: soc-scan-line 2s infinite;
    left: 0;
    z-index: 0;
  }

  .soc-scan-loader::before {
    position: absolute;
    content: "";
    width: 100%;
    height: 3px;
    border-radius: 4px;
    background-color: #3b82f6;
    top: 0px;
    animation: soc-scan-line 2s infinite;
    left: 0;
    z-index: 1;
    filter: opacity(0.9);
  }

  @keyframes soc-scan-line {
    0% { top: 0%; }
    25% { top: 100%; }
    50% { top: 0%; }
    75% { top: 100%; }
  }

  @keyframes soc-cut {
    0% { clip-path: inset(0 0 0 0); }
    25% { clip-path: inset(100% 0 0 0); }
    50% { clip-path: inset(0 0 100% 0); }
    75% { clip-path: inset(0 0 0 0); }
  }

  /* --- DNS LETTER ANIMATION --- */
  .dns-word-container {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 4px; /* Espace entre les lettres */
    vertical-align: middle;
    /* Ajustement pour que l'animation soit alignée avec le texte "Infrastructure" */
    height: 1em; 
    margin-bottom: 0.2em;
  }

  .dns-letter {
    width: 60px; /* Taille ajustée pour être lisible comme du texte */
    height: 60px;
    position: relative;
    display: inline-block;
  }

  .dns-letter svg {
    display: block;
    width: 100%;
    height: 100%;
    overflow: visible;
  }

  .dns-letter svg path {
    fill: none;
    stroke: #000000; /* Couleur noire pour le texte DNS */
    stroke-width: 6px; 
    stroke-linecap: round;
    stroke-linejoin: round;
    stroke-dasharray: 200; 
    stroke-dashoffset: 0;
    animation: drawLetter 4s ease-in-out infinite;
  }

  /* Animation spécifique pour varier le rythme */
  .dns-letter:nth-child(1) svg path {
    animation-delay: 0s;
    stroke-dasharray: 120 40; /* D */
  }
  .dns-letter:nth-child(2) svg path {
    animation-delay: 0.2s;
    stroke-dasharray: 150 50; /* N */
  }
  .dns-letter:nth-child(3) svg path {
    animation-delay: 0.4s;
    stroke-dasharray: 130 60; /* S */
  }

  @keyframes drawLetter {
    0% {
      stroke-dashoffset: 300;
      opacity: 0;
    }
    15% {
      opacity: 1;
    }
    50% {
      stroke-dashoffset: 0;
    }
    85% {
      opacity: 1;
    }
    100% {
      stroke-dashoffset: -300;
      opacity: 0;
    }
  }

  /* Optionnel: Petit point bleu qui suit le tracé (effet "circuit") */
  .dns-letter::after {
    content: '';
    position: absolute;
    width: 8px;
    height: 8px;
    background: #3b82f6; /* Bleu */
    border-radius: 50%;
    top: 0;
    left: 0;
    opacity: 0;
    animation: dotFade 4s ease-in-out infinite;
  }
  
  @keyframes dotFade {
    0%, 100% { opacity: 0; }
    20%, 80% { opacity: 1; }
  }

  /* --- SECTION ANIMATIONS --- */
  .section-animate {
    opacity: 0;
    transform: translateY(40px);
    transition: opacity 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94), 
                transform 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94);
  }

  .section-animate.is-visible {
    opacity: 1;
    transform: translateY(0);
  }
  .section-animate.delay-100 { transition-delay: 0.1s; }
  .section-animate.delay-200 { transition-delay: 0.2s; }
`;

// --- HOOKS ---
function useOnScreen(ref: React.RefObject<HTMLElement>, threshold = 0.1) {
  const [isIntersecting, setIntersecting] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIntersecting(true);
          // If we want to unobserve after first intersection:
          if (entry.target) observer.unobserve(entry.target);
        }
      },
      { threshold }
    );
    if (ref.current) observer.observe(ref.current);
    return () => { if (ref.current) observer.unobserve(ref.current); };
  }, [ref, threshold]);

  return isIntersecting;
}

// --- COMPONENTS ---

const Badge = ({ text }: { text: string }) => (
  <div className="inline-flex items-center px-3 py-1 rounded-full border border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.03)] text-xs font-semibold uppercase tracking-wider mb-6">
    <span className="w-2 h-2 bg-emerald-500 rounded-full mr-2 status-dot"></span>
    {text}
  </div>
);

const DNSWordAnimation = () => (
  <div className="dns-word-container">
    {/* Lettre D */}
    <div className="dns-letter">
      <svg viewBox="0 0 60 80">
        <path d="M 15 10 L 15 70 L 30 70 C 55 70 55 10 30 10 Z" />
      </svg>
    </div>
    {/* Lettre N */}
    <div className="dns-letter">
      <svg viewBox="0 0 60 80">
        <path d="M 15 70 L 15 10 L 45 70 L 45 10" />
      </svg>
    </div>
    {/* Lettre S */}
    <div className="dns-letter">
      <svg viewBox="0 0 60 80">
        <path d="M 45 15 C 10 5 10 35 30 40 C 50 45 50 75 15 65" />
      </svg>
    </div>
  </div>
);

const FeatureCard = ({ icon: Icon, title, desc, tag, tagType }: { icon: any, title: string, desc: string, tag: string, tagType?: string }) => (
  <div className="tech-card bg-[#111218] border border-[rgba(255,255,255,0.08)] rounded-xl p-8">
    <div className="flex justify-between items-start mb-6">
      <Icon className="w-8 h-8 text-blue-500" />
      <span className={`text-[10px] px-2 py-1 rounded font-bold uppercase tracking-wide ${tagType === 'danger' ? 'bg-red-500/10 text-red-500' : 'bg-blue-500/10 text-blue-500'}`}>
        {tag}
      </span>
    </div>
    <h3 className="text-xl font-bold mb-4 text-white">{title}</h3>
    <p className="text-slate-400 text-sm leading-relaxed mb-6 border-b border-gray-800 pb-6">
      {desc}
    </p>
    <div className="flex items-start gap-3">
      <CheckCircle className="w-5 h-5 text-emerald-500 mt-1 flex-shrink-0" />
      <div>
        <strong className="block text-emerald-500 text-sm mb-1">Solution xDNS</strong>
        <span className="text-slate-300 text-sm">Protection active et chiffrement natif.</span>
      </div>
    </div>
  </div>
);

// Composant Target déplacé avant CriticalitySection pour éviter l'erreur de référence
const Target = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <circle cx="12" cy="12" r="10" />
    <circle cx="12" cy="12" r="6" />
    <circle cx="12" cy="12" r="2" />
  </svg>
);

// --- NEW SECTION: CRITICALITY ---
const CriticalitySection = () => (
  <div className="py-24 px-6 bg-[#0a0a0e] relative overflow-hidden border-t border-gray-800">
    {/* Background elements */}
    <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>

    <div className="max-w-6xl mx-auto relative z-10">
      <div className="flex flex-col md:flex-row items-center gap-16">

        {/* Text Content */}
        <div className="md:w-1/2">
          <div className="flex items-center gap-2 mb-4 text-emerald-500 font-bold tracking-wider text-xs uppercase">
            <ShieldAlert className="w-4 h-4" /> Première Ligne de Défense
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white leading-tight">
            Pourquoi la sécurité DNS est <span className="text-blue-500">Non-Négociable</span>
          </h2>
          <p className="text-slate-400 mb-6 leading-relaxed">
            Le DNS est le point de départ de 90% des connexions internet, mais il est souvent négligé par les pare-feux traditionnels.
            Une attaque sur votre DNS ne ralentit pas seulement votre réseau : elle peut <strong>totalement déconnecter</strong> votre entreprise du monde numérique.
          </p>
          <div className="space-y-4">
            <div className="flex items-start">
              <Zap className="w-6 h-6 text-red-500 mr-4 mt-1 flex-shrink-0" />
              <div>
                <h4 className="text-white font-semibold">Point de Défaillance Unique</h4>
                <p className="text-sm text-slate-500">Si le DNS tombe, les applications, les emails et le cloud deviennent inaccessibles.</p>
              </div>
            </div>
            <div className="flex items-start">
              <Target className="w-6 h-6 text-amber-500 mr-4 mt-1 flex-shrink-0" />
              <div>
                <h4 className="text-white font-semibold">Vecteur d'Exfiltration</h4>
                <p className="text-sm text-slate-500">Les hackers utilisent le protocole DNS pour extraire discrètement des données sensibles.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="md:w-1/2 grid grid-cols-1 sm:grid-cols-2 gap-6 w-full">
          <div className="bg-[#111218] p-6 rounded-2xl border border-red-500/20 shadow-lg shadow-red-900/10 relative overflow-hidden group">
            <div className="absolute -right-6 -top-6 w-24 h-24 bg-red-500/10 rounded-full group-hover:scale-150 transition-transform duration-500"></div>
            <h3 className="text-5xl font-extrabold text-white mb-2">88<span className="text-red-500">%</span></h3>
            <p className="text-slate-400 text-sm font-medium">des organisations ont subi au moins une attaque DNS l'année dernière.</p>
            <div className="mt-4 text-xs text-slate-600 font-mono">Source: Global DNS Threat Report</div>
          </div>

          <div className="bg-[#111218] p-6 rounded-2xl border border-blue-500/20 shadow-lg shadow-blue-900/10 relative overflow-hidden group mt-0 sm:mt-12">
            <div className="absolute -right-6 -top-6 w-24 h-24 bg-blue-500/10 rounded-full group-hover:scale-150 transition-transform duration-500"></div>
            <h3 className="text-5xl font-extrabold text-white mb-2">7<span className="text-blue-500">+</span></h3>
            <p className="text-slate-400 text-sm font-medium">Attaques DNS subies en moyenne par entreprise chaque année.</p>
            <div className="mt-4 text-xs text-slate-600 font-mono">Fréquence critique</div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const InfrastructureSection = () => (
  <div className="py-24 px-6 bg-[#08090f] border-t border-gray-800">
    <div className="max-w-6xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-3xl font-bold mb-4">Infrastructure Anycast</h2>
        <p className="text-slate-400">Une latence minimale grâce à nos 40+ points de présence.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { city: 'Paris', ping: '4ms', country: 'FR' },
          { city: 'New York', ping: '12ms', country: 'US' },
          { city: 'Tokyo', ping: '45ms', country: 'JP' },
          { city: 'Frankfurt', ping: '8ms', country: 'DE' },
          { city: 'Singapore', ping: '52ms', country: 'SG' },
          { city: 'London', ping: '9ms', country: 'UK' },
          { city: 'Sydney', ping: '60ms', country: 'AU' },
          { city: 'Sao Paulo', ping: '78ms', country: 'BR' },
        ].map((node, i) => (
          <div key={i} className="flex items-center justify-between bg-[#111218] p-4 rounded-lg border border-gray-800">
            <div className="flex items-center gap-3">
              <MapPin className="w-4 h-4 text-blue-500" />
              <span className="font-semibold text-sm">{node.city}</span>
            </div>
            <span className="text-xs font-mono text-emerald-400">{node.ping}</span>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const PricingSection = () => (
  <div className="py-24 px-6 bg-[#050507]">
    <div className="max-w-5xl mx-auto text-center">
      <h2 className="text-3xl font-bold mb-16">Nos Offres de Service</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        {/* Free Plan - Community */}
        <div className="bg-[#111218] p-8 rounded-2xl border border-gray-800 text-left hover:border-gray-600 transition-colors h-full flex flex-col">
          <h3 className="text-2xl font-bold text-white mb-2">Community</h3>
          <p className="text-slate-500 text-sm mb-8 mt-4">Pour les particuliers soucieux de leur vie privée.</p>
          <ul className="space-y-4 mb-8 flex-1">
            {['DNS over HTTPS (DoH)', 'Pas de logs (No-Log)', 'Protection Phishing Basique', 'Support Communautaire'].map((item, i) => (
              <li key={i} className="flex items-center text-sm text-slate-300">
                <CheckCircle className="w-4 h-4 text-slate-500 mr-3" /> {item}
              </li>
            ))}
          </ul>
          <button className="w-full py-3 rounded-lg border border-gray-700 text-white font-semibold hover:bg-gray-800 transition">Configurer</button>
        </div>

        {/* Pro Plan - Enterprise Shield */}
        <div className="bg-[#111218] p-8 rounded-2xl border border-blue-500/50 relative text-left shadow-2xl shadow-blue-900/10 h-full flex flex-col">
          <div className="absolute top-0 right-0 bg-blue-600 text-xs font-bold px-3 py-1 rounded-bl-lg rounded-tr-lg text-white">RECOMMANDÉ</div>
          <h3 className="text-2xl font-bold text-white mb-2">Enterprise Shield</h3>
          <p className="text-slate-400 text-sm mb-8 mt-4">Sécurité avancée pour les organisations.</p>
          <ul className="space-y-4 mb-8 flex-1">
            {['Tout inclus dans Community', 'Filtrage Malware Avancé', 'Logs en temps réel (Optionnel)', 'API de gestion', 'SLA 99.99%', 'Support Dédié 24/7'].map((item, i) => (
              <li key={i} className="flex items-center text-sm text-white">
                <CheckCircle className="w-4 h-4 text-emerald-400 mr-3" /> {item}
              </li>
            ))}
          </ul>
          <button className="w-full py-3 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 transition shadow-lg shadow-blue-600/20">Nous Contacter</button>
        </div>
      </div>
    </div>
  </div>
);

// --- MAIN APP ---

export default function XDNSSection() {
  const heroRef = useRef<HTMLElement>(null);
  const criticalityRef = useRef<HTMLElement>(null);
  const techRef = useRef<HTMLElement>(null);
  const pricingRef = useRef<HTMLElement>(null);

  const heroVisible = useOnScreen(heroRef);
  const criticalityVisible = useOnScreen(criticalityRef, 0.2);
  const techVisible = useOnScreen(techRef, 0.2);
  const pricingVisible = useOnScreen(pricingRef, 0.2);

  return (
    <div className="min-h-screen flex flex-col">
      <style>{customStyles}</style>

      {/* Navbar supprimée */}

      {/* HERO SECTION */}
      <section
        ref={heroRef}
        className={`hero-glow min-h-[80vh] flex flex-col justify-center items-center text-center px-6 pt-20 section-animate ${heroVisible ? 'is-visible' : ''}`}
      >
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 max-w-4xl text-black leading-[1.1]">
          Infrastructure <DNSWordAnimation /><br />
          <span className="text-blue-500">Sécurisée & Résiliente</span>
        </h1>
        <p className="text-lg md:text-xl text-slate-400 max-w-2xl mb-10 leading-relaxed">
          Protégez votre organisation contre les attaques DNS modernes.
          Résolution ultra-rapide, chiffrement natif et protection anti-spoofing.
        </p>
      </section>

      {/* NEW SECTION: CRITICALITY */}
      <section
        ref={criticalityRef}
        className={`section-animate delay-100 ${criticalityVisible ? 'is-visible' : ''}`}
      >
        <CriticalitySection />
      </section>

      {/* TECH GRID (ID: features) */}
      <section
        id="features"
        ref={techRef}
        className={`py-20 px-6 bg-[#050507] section-animate delay-100 ${techVisible ? 'is-visible' : ''}`}
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Analyse des Menaces</h2>
            <p className="text-slate-400">Comment xDNS neutralise les vecteurs d'attaque courants.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard
              icon={Globe}
              tag="Menace : Poisoning"
              tagType="danger"
              title="DNS Cache Poisoning"
              desc="Les attaquants injectent de fausses entrées DNS pour rediriger le trafic vers des sites frauduleux."
            />
            <FeatureCard
              icon={Lock}
              tag="Menace : Espionnage"
              tagType="danger"
              title="Surveillance & Tracking"
              desc="Les requêtes DNS standards (UDP/53) sont lisibles par tous les intermédiaires (FAI, Hackers)."
            />
            <FeatureCard
              icon={Activity}
              tag="Menace : DDoS"
              tagType="danger"
              title="Attaques Volumétriques"
              desc="Saturation des serveurs DNS pour couper l'accès internet de l'entreprise et paralyser l'activité."
            />
          </div>
        </div>
      </section>

      {/* CONFIGURATION STANDARD SECTION */}
      <section
        ref={pricingRef}
        className={`py-24 px-6 bg-[#0a0a0e] border-t border-gray-800 text-center section-animate ${pricingVisible ? 'is-visible' : ''}`}
      >
        <h2 className="text-2xl font-bold mb-8">Configuration Standard</h2>
        <div className="flex flex-wrap justify-center gap-6 mb-12">
          <div className="bg-[#111218] border border-gray-800 p-8 rounded-xl backdrop-blur-sm min-w-[280px]">
            <span className="text-blue-500 text-xs font-bold uppercase tracking-widest block mb-4">IPv4 Primaire</span>
            <span className="font-mono text-3xl font-bold text-white">45.90.28.xxx</span>
          </div>
          <div className="bg-[#111218] border border-gray-800 p-8 rounded-xl backdrop-blur-sm min-w-[280px]">
            <span className="text-blue-500 text-xs font-bold uppercase tracking-widest block mb-4">IPv4 Secondaire</span>
            <span className="font-mono text-3xl font-bold text-white">45.90.30.xxx</span>
          </div>
        </div>
        <p className="text-slate-500 text-sm">
          ID Infrastructure: xDNS-2024-SEC | <span className="text-emerald-500 font-semibold">Systèmes Opérationnels</span>
        </p>
      </section>

      {/* WHY CHOOSE xDNS SECTION */}
      <section className="py-24 px-6 bg-[#050507] border-t border-gray-800">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4 text-white">Pourquoi choisir xDNS ?</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              Une infrastructure DNS de nouvelle génération conçue pour la performance, la sécurité et la fiabilité.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {/* Performance */}
            <div className="bg-[#111218] border border-gray-800 rounded-xl p-8 hover:border-blue-500/50 transition-all duration-300 group">
              <div className="w-16 h-16 bg-blue-500/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-blue-500/20 transition-colors">
                <Zap className="w-8 h-8 text-blue-500" />
              </div>
              <h3 className="text-xl font-bold text-white mb-4">Ultra-Rapide</h3>
              <p className="text-slate-400 mb-6">
                Résolution DNS en moins de 10ms grâce à notre réseau Anycast mondial avec plus de 40 points de présence.
              </p>
              <div className="text-3xl font-bold text-blue-500">{'<10ms'}</div>
              <div className="text-xs text-slate-500 mt-1">Temps de réponse moyen</div>
            </div>

            {/* Security */}
            <div className="bg-[#111218] border border-gray-800 rounded-xl p-8 hover:border-emerald-500/50 transition-all duration-300 group">
              <div className="w-16 h-16 bg-emerald-500/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-emerald-500/20 transition-colors">
                <ShieldCheck className="w-8 h-8 text-emerald-500" />
              </div>
              <h3 className="text-xl font-bold text-white mb-4">Sécurité Maximale</h3>
              <p className="text-slate-400 mb-6">
                Protection contre le phishing, malware et attaques DDoS avec filtrage en temps réel et threat intelligence.
              </p>
              <div className="text-3xl font-bold text-emerald-500">99.99%</div>
              <div className="text-xs text-slate-500 mt-1">Taux de détection des menaces</div>
            </div>

            {/* Reliability */}
            <div className="bg-[#111218] border border-gray-800 rounded-xl p-8 hover:border-cyan-500/50 transition-all duration-300 group">
              <div className="w-16 h-16 bg-cyan-500/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-cyan-500/20 transition-colors">
                <Activity className="w-8 h-8 text-cyan-500" />
              </div>
              <h3 className="text-xl font-bold text-white mb-4">Haute Disponibilité</h3>
              <p className="text-slate-400 mb-6">
                Infrastructure redondante avec basculement automatique garantissant une disponibilité continue de vos services.
              </p>
              <div className="text-3xl font-bold text-cyan-500">99.99%</div>
              <div className="text-xs text-slate-500 mt-1">Uptime garanti (SLA)</div>
            </div>
          </div>

          {/* CTA Section */}
          <div className="bg-gradient-to-r from-blue-600/10 to-cyan-600/10 border border-blue-500/30 rounded-2xl p-12 text-center">
            <h3 className="text-2xl font-bold text-white mb-4">Prêt à sécuriser votre infrastructure DNS ?</h3>
            <p className="text-slate-300 mb-8 max-w-2xl mx-auto">
              Rejoignez des milliers d'entreprises qui font confiance à xDNS pour protéger leur réseau contre les menaces modernes.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-bold shadow-lg shadow-blue-600/20 transition-all hover:-translate-y-1">
                Démarrer gratuitement
              </button>
              <button className="px-8 py-4 bg-transparent border-2 border-slate-700 hover:border-blue-500 text-white rounded-lg font-bold transition-all hover:-translate-y-1">
                Contacter les ventes
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}