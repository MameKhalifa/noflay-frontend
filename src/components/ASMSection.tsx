import React, { useEffect, useState } from 'react';
import {
    Scan, Globe, Target, Shield, Cloud, Terminal,
    Eye, Lock, Server, ChevronRight, Activity, MapPin, AlertCircle,
    Network, FileWarning, Database
} from 'lucide-react';

// Hook personnalisé pour l'animation au défilement
const useReveal = () => {
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('active');
                    }
                });
            },
            { threshold: 0.1 }
        );

        const reveals = document.querySelectorAll('.reveal');
        reveals.forEach((el) => observer.observe(el));

        return () => reveals.forEach((el) => observer.unobserve(el));
    }, []);
};

// Composant pour l'effet de texte en cubes 3D
const WaveText = ({ text }) => {
    return (
        <div className="wave-grid inline-flex" aria-label={text}>
            {text.split('').map((char, i) => (
                <div
                    className="wave-cube"
                    key={i}
                    style={{
                        animationDelay: `${i * 0.1}s`,
                        zIndex: text.length - i
                    }}
                >
                    <div className="wave-face wave-face-front">{char === ' ' ? '\u00A0' : char}</div>
                    <div className="wave-face wave-face-back"></div>
                    <div className="wave-face wave-face-right"></div>
                    <div className="wave-face wave-face-left"></div>
                    <div className="wave-face wave-face-top"></div>
                    <div className="wave-face wave-face-bottom"></div>
                </div>
            ))}
        </div>
    );
};

// --- NOUVEAU COMPOSANT : MICRO FLOATING CARD ---
interface FloatingCardProps {
    icon: any;
    title: string;
    desc: string;
    top: string;
    left: string;
    delay: number;
    type: string;
}

const FloatingCard: React.FC<FloatingCardProps> = ({ icon: Icon, title, desc, top, left, delay, type }) => {
    // Styles basés sur le type
    const colors = {
        critical: { border: 'border-red-500', iconBg: 'bg-red-50', iconColor: 'text-red-600', badge: 'bg-red-500' },
        warning: { border: 'border-amber-500', iconBg: 'bg-amber-50', iconColor: 'text-amber-600', badge: 'bg-amber-500' },
        info: { border: 'border-indigo-500', iconBg: 'bg-indigo-50', iconColor: 'text-indigo-600', badge: 'bg-indigo-500' }
    };
    const style = colors[type] || colors.info;

    return (
        <div
            className="absolute z-30 hidden md:block animate-float-horizontal"
            style={{
                top: top,
                left: left,
                animationDelay: `${delay}s`,
                animationDuration: `${5 + Math.random() * 3}s`
            }}
        >
            <div className={`
        bg-white/95 backdrop-blur-sm p-1.5 rounded shadow-[0_8px_16px_rgba(0,0,0,0.3)] 
        border-l-2 ${style.border} 
        w-[110px] transform hover:scale-110 transition-transform duration-300
        cursor-default group
      `}>
                <div className="flex justify-between items-center mb-1">
                    <div className={`p-1 rounded ${style.iconBg}`}>
                        <Icon className={`w-3 h-3 ${style.iconColor}`} />
                    </div>
                    <div className={`w-1.5 h-1.5 rounded-full ${style.badge} animate-pulse shadow-sm`}></div>
                </div>
                <div>
                    <h4 className="font-bold text-slate-800 text-[9px] leading-tight truncate group-hover:text-indigo-600 transition-colors">{title}</h4>
                    <p className="text-[7px] text-slate-500 leading-tight truncate">{desc}</p>
                </div>
            </div>
            {/* Ligne de connexion décorative vers le point d'origine */}
            <div className="absolute top-full left-1/2 w-[1px] h-3 bg-gradient-to-b from-slate-400/50 to-transparent"></div>
        </div>
    );
};

// --- SECTION : GLOBAL MAP ---
const GlobalMapSection = () => {
    // Données fictives pour les points sur la carte (en %)
    const hotspots = [
        { id: 1, top: '34%', left: '28%', city: 'New York', status: 'active' },
        { id: 2, top: '28%', left: '49%', city: 'Paris', status: 'warning' },
        { id: 3, top: '46%', left: '47%', city: 'Dakar', status: 'active' },
        { id: 4, top: '36%', left: '84%', city: 'Tokyo', status: 'active' },
        { id: 5, top: '72%', left: '34%', city: 'Sao Paulo', status: 'warning' },
        { id: 6, top: '78%', left: '88%', city: 'Sydney', status: 'active' },
    ];

    const logs = [
        { time: '10:42:01', msg: 'New asset detected in eu-west-3', type: 'info' },
        { time: '10:42:05', msg: 'Port scan blocked from 192.168.x.x', type: 'warn' },
        { time: '10:42:12', msg: 'Certificate expiration warning (Dakar Node)', type: 'alert' },
    ];

    // Cartes flottantes (Menaces)
    const threats = [
        { id: 1, title: 'GitLab Server', desc: 'RCE Vulnerability', icon: Server, type: 'critical', top: '20%', left: '25%', delay: 0 },
        { id: 2, title: 'AWS S3 Bucket', desc: 'Public Access', icon: Database, type: 'warning', top: '58%', left: '32%', delay: 1.5 },
        { id: 3, title: 'Exposed API', desc: 'No WAF Coverage', icon: FileWarning, type: 'critical', top: '25%', left: '80%', delay: 0.5 },
        { id: 4, title: 'DNS Zone Transfer', desc: 'AXFR Enabled', icon: Globe, type: 'critical', top: '40%', left: '52%', delay: 2 },
        { id: 5, title: 'Subdomain Takeover', desc: 'Dangling CNAME', icon: Network, type: 'warning', top: '18%', left: '45%', delay: 3 },
    ];

    return (
        <section className="py-24 bg-slate-900 text-white relative overflow-hidden border-b border-slate-800">
            {/* Background Grid - Plus fin et technique */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:60px_60px] opacity-20"></div>
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#0f172a_90%)]"></div>

            <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
                <div className="flex flex-col lg:flex-row gap-16 items-center">

                    {/* Map Visual Area */}
                    <div className="w-full lg:w-2/3 relative reveal">
                        <div className="relative aspect-[16/9] w-full bg-slate-950 rounded-3xl border border-slate-700/50 shadow-2xl backdrop-blur-sm p-0 group overflow-hidden">
                            {/* Map Glow Effect */}
                            <div className="absolute inset-0 bg-indigo-500/5 rounded-3xl group-hover:bg-indigo-500/10 transition-colors duration-700 z-10 pointer-events-none"></div>

                            {/* REAL WORLD MAP (SVG + IMAGE) */}
                            <div className="absolute inset-0 flex items-center justify-center bg-slate-900">
                                <svg viewBox="0 0 1000 500" className="w-full h-full" preserveAspectRatio="none">
                                    <defs>
                                        {/* Gradient pour les lignes de connexion */}
                                        <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                            <stop offset="0%" stopColor="transparent" />
                                            <stop offset="50%" stopColor="#818cf8" />
                                            <stop offset="100%" stopColor="transparent" />
                                        </linearGradient>
                                    </defs>

                                    {/* IMAGE DE FOND : EARTH AT NIGHT
                                        Utilisation d'une balise <image> dans le SVG pour garantir que les coordonnées (0-1000, 0-500)
                                        restent synchronisées avec les lignes de données par-dessus.
                                        preserveAspectRatio="none" étire l'image pour remplir parfaitement la zone 2:1, 
                                        alignant ainsi les continents avec les coordonnées Mercator approximatives.
                                    */}
                                    <image
                                        href="https://upload.wikimedia.org/wikipedia/commons/thumb/b/ba/The_earth_at_night.jpg/1280px-The_earth_at_night.jpg"
                                        x="0"
                                        y="0"
                                        width="1000"
                                        height="500"
                                        preserveAspectRatio="none"
                                        className="opacity-60 grayscale-[30%] contrast-125 transition-opacity duration-700 group-hover:opacity-80"
                                    />

                                    {/* --- DATA FLOW CONNECTIONS (Arcs Animés) --- */}
                                    {/* Les coordonnées sont basées sur une projection standard 2:1 correspondant à l'image */}

                                    {/* New York -> Paris */}
                                    <path
                                        d="M280,170 Q375,80 490,140"
                                        fill="none"
                                        stroke="url(#lineGradient)"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        className="animate-[dash_3s_linear_infinite] opacity-70"
                                        strokeDasharray="10,10"
                                    />
                                    {/* Paris -> Dakar */}
                                    <path
                                        d="M490,140 Q510,185 470,230"
                                        fill="none"
                                        stroke="url(#lineGradient)"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        className="animate-[dash_2.5s_linear_infinite] opacity-70"
                                        strokeDasharray="10,10"
                                    />
                                    {/* Tokyo -> Sydney */}
                                    <path
                                        d="M840,180 Q920,280 880,390"
                                        fill="none"
                                        stroke="url(#lineGradient)"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        className="animate-[dash_4s_linear_infinite] opacity-70"
                                        strokeDasharray="10,10"
                                    />
                                    {/* NY -> Sao Paulo */}
                                    <path
                                        d="M280,170 Q220,260 340,360"
                                        fill="none"
                                        stroke="url(#lineGradient)"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        className="animate-[dash_3.5s_linear_infinite] opacity-70"
                                        strokeDasharray="10,10"
                                    />

                                </svg>
                            </div>

                            {/* Hotspots (Points Fixes) avec effet de ping amélioré */}
                            {hotspots.map((spot) => (
                                <div key={spot.id} className="absolute z-10" style={{ top: spot.top, left: spot.left }}>
                                    <div className="relative group/pin cursor-pointer">
                                        <div className={`absolute -inset-2 rounded-full opacity-40 animate-ping ${spot.status === 'warning' ? 'bg-amber-400' : 'bg-indigo-400'}`}></div>
                                        <div className={`absolute -inset-1 rounded-full opacity-60 animate-pulse ${spot.status === 'warning' ? 'bg-amber-500' : 'bg-indigo-500'}`}></div>
                                        <div className={`relative w-2.5 h-2.5 rounded-full border-2 border-slate-900 shadow-[0_0_10px_rgba(99,102,241,0.5)] ${spot.status === 'warning' ? 'bg-amber-400' : 'bg-indigo-400'}`}></div>
                                    </div>
                                </div>
                            ))}

                            {/* MICRO FLOATING THREAT CARDS */}
                            {threats.map((threat) => (
                                <FloatingCard
                                    key={threat.id}
                                    icon={threat.icon}
                                    title={threat.title}
                                    desc={threat.desc}
                                    top={threat.top}
                                    left={threat.left}
                                    delay={threat.delay}
                                    type={threat.type}
                                />
                            ))}

                            {/* Circular Radar Scan Animation */}
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] rounded-full border border-indigo-500/5 animate-[spin_12s_linear_infinite] pointer-events-none z-20">
                                <div className="absolute top-1/2 left-1/2 w-1/2 h-[200px] bg-gradient-to-b from-transparent via-indigo-500/5 to-transparent origin-left -translate-y-1/2 mask-image-gradient"></div>
                                <div className="absolute top-1/2 left-1/2 w-1/2 h-[200px] bg-gradient-to-b from-transparent via-indigo-500/5 to-transparent origin-left mask-image-gradient"></div>
                                <div className="absolute top-1/2 left-1/2 w-1/2 h-[1px] bg-gradient-to-r from-transparent to-indigo-400/30 origin-left"></div>
                            </div>
                        </div>
                    </div>

                    {/* Text Content */}
                    <div className="w-full lg:w-1/3 space-y-8">
                        <div>
                            <h2 className="text-3xl font-bold mb-4">
                                Surveillance <span className="text-indigo-400">Temps Réel</span>
                            </h2>
                            <p className="text-slate-400 leading-relaxed">
                                Visualisez votre empreinte numérique mondiale. Notre réseau de capteurs détecte les menaces émergentes depuis 120+ pays pour protéger vos infrastructures distribuées.
                            </p>
                        </div>

                        {/* Live Feed Widget */}
                        <div className="bg-slate-800/50 rounded-xl border border-slate-700/50 p-4 font-mono text-xs overflow-hidden">
                            <div className="flex justify-between text-slate-500 border-b border-slate-700/50 pb-2 mb-2">
                                <span>LATEST EVENTS</span>
                                <span>LIVE</span>
                            </div>
                            <div className="space-y-3">
                                {logs.map((log, i) => (
                                    <div key={i} className="flex gap-3 items-start reveal delay-100">
                                        <span className="text-slate-500 shrink-0">{log.time}</span>
                                        <span className={`${log.type === 'alert' ? 'text-red-400' :
                                            log.type === 'warn' ? 'text-amber-400' : 'text-indigo-300'
                                            }`}>
                                            {log.msg}
                                        </span>
                                    </div>
                                ))}
                                <div className="text-slate-600 animate-pulse pt-2 flex items-center gap-2">
                                    <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-ping"></span>
                                    Waiting for incoming data...
                                </div>
                            </div>
                        </div>

                        {/* Stats Grid */}
                        <div className="grid grid-cols-2 gap-4">
                            <div className="p-4 rounded-lg bg-slate-800/30 border border-slate-700/30 hover:border-indigo-500/30 transition-colors">
                                <div className="text-2xl font-bold text-white mb-1">12k+</div>
                                <div className="text-xs text-slate-500 uppercase tracking-wider">Assets Monitored</div>
                            </div>
                            <div className="p-4 rounded-lg bg-slate-800/30 border border-slate-700/30 hover:border-indigo-500/30 transition-colors">
                                <div className="text-2xl font-bold text-indigo-400 mb-1">99.9%</div>
                                <div className="text-xs text-slate-500 uppercase tracking-wider">Uptime Sensor</div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};


// Main Section Component (WatchProSection)
const WatchProSection = () => {
    useReveal();

    // Typing effect logic
    const [text, setText] = useState('');
    const fullText = 'initiate_scan --target=*.client-domain.sn';

    useEffect(() => {
        let index = 0;
        const interval = setInterval(() => {
            setText(fullText.slice(0, index));
            index++;
            if (index > fullText.length) {
                clearInterval(interval);
            }
        }, 50);
        return () => clearInterval(interval);
    }, []);

    return (
        <section id="asm" className="py-20 lg:py-32 bg-slate-50 relative overflow-hidden">
            {/* Background Decor */}
            <div className="absolute top-0 right-0 w-1/2 h-full bg-white -skew-x-12 translate-x-32 z-0"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-100/30 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2"></div>

            <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">

                {/* Header */}
                <div className="max-w-3xl mb-20">
                    <h2 className="reveal delay-100 text-4xl lg:text-5xl font-bold text-slate-900 mb-6 tracking-tight leading-tight">
                        Visibilité Totale sur Votre <br />
                        <div className="mt-2 text-indigo-600">
                            <WaveText text="Surface d'Attaque" />
                        </div>
                    </h2>
                    <p className="reveal delay-200 text-lg text-slate-500 leading-relaxed max-w-2xl mt-6">
                        Les hackers ne dorment jamais. Notre moteur de cartographie scanne l'internet en continu pour identifier vos actifs exposés, vos ports ouverts et vos vulnérabilités critiques avant qu'ils ne soient exploités.
                    </p>
                </div>

                <div className="grid lg:grid-cols-12 gap-12 items-start">

                    {/* Left Content (Features) */}
                    <div className="lg:col-span-5 space-y-6">
                        <div className="reveal delay-300 p-6 rounded-2xl bg-white border border-slate-100 shadow-xl shadow-slate-200/50 hover:border-indigo-200 transition-all duration-300 hover:-translate-y-1 group cursor-default">
                            <div className="flex gap-4">
                                <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center flex-shrink-0 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-300">
                                    <Cloud className="w-6 h-6" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-slate-900 text-lg mb-2 flex items-center gap-2">
                                        Détection Shadow IT
                                        <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all text-indigo-500" />
                                    </h4>
                                    <p className="text-slate-500 text-sm leading-relaxed">
                                        Découverte automatique des serveurs oubliés, des buckets S3 publics et des sous-domaines orphelins hors du contrôle de la DSI.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="reveal delay-400 p-6 rounded-2xl bg-white border border-slate-100 shadow-xl shadow-slate-200/50 hover:border-red-200 transition-all duration-300 hover:-translate-y-1 group cursor-default">
                            <div className="flex gap-4">
                                <div className="w-12 h-12 bg-red-50 rounded-xl flex items-center justify-center flex-shrink-0 text-red-600 group-hover:bg-red-600 group-hover:text-white transition-colors duration-300">
                                    <Eye className="w-6 h-6" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-slate-900 text-lg mb-2 flex items-center gap-2">
                                        Dark Web Monitoring
                                        <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all text-red-500" />
                                    </h4>
                                    <p className="text-slate-500 text-sm leading-relaxed">
                                        Surveillance proactive des fuites d'identifiants et des discussions concernant votre entreprise sur les forums cybercriminels.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="reveal delay-500 p-6 rounded-2xl bg-white border border-slate-100 shadow-xl shadow-slate-200/50 hover:border-emerald-200 transition-all duration-300 hover:-translate-y-1 group cursor-default">
                            <div className="flex gap-4">
                                <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center flex-shrink-0 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-colors duration-300">
                                    <Target className="w-6 h-6" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-slate-900 text-lg mb-2 flex items-center gap-2">
                                        Priorisation par le Risque
                                        <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all text-emerald-500" />
                                    </h4>
                                    <p className="text-slate-500 text-sm leading-relaxed">
                                        Triez les vulnérabilités non pas par sévérité technique (CVSS), mais par probabilité réelle d'exploitation sur votre infrastructure.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Visual (Advanced Terminal/Map) with 3D Effect */}
                    <div className="lg:col-span-7 reveal delay-300 pt-8 lg:pt-0">
                        {/* 3D Parent Container */}
                        <div className="terminal-parent w-full h-full min-h-[500px]">
                            {/* 3D Card Object */}
                            <div className="terminal-card relative w-full h-full rounded-2xl bg-slate-900 shadow-2xl border border-slate-700 flex flex-col">

                                {/* 3D Layer: Background Glow */}
                                <div className="terminal-layer-back absolute top-0 right-0 w-64 h-64 bg-indigo-500/20 rounded-full blur-[80px] pointer-events-none animate-pulse"></div>

                                {/* 3D Layer: Window Header */}
                                <div className="terminal-layer-mid flex items-center gap-2 px-4 py-3 bg-slate-800 border-b border-slate-700 rounded-t-2xl relative z-20">
                                    <div className="w-3 h-3 rounded-full bg-red-500/80 hover:bg-red-500 transition-colors shadow-lg shadow-red-500/20"></div>
                                    <div className="w-3 h-3 rounded-full bg-amber-500/80 hover:bg-amber-500 transition-colors shadow-lg shadow-amber-500/20"></div>
                                    <div className="w-3 h-3 rounded-full bg-emerald-500/80 hover:bg-emerald-500 transition-colors shadow-lg shadow-emerald-500/20"></div>
                                    <div className="ml-auto text-xs font-mono text-slate-400 flex items-center gap-2 opacity-70">
                                        <Lock className="w-3 h-3" /> asm-scanner-v4.2.0 --live
                                    </div>
                                </div>

                                {/* 3D Layer: Main Content */}
                                <div className="terminal-layer-top flex-1 p-6 font-mono text-sm text-slate-300 relative z-30 bg-slate-900/90 backdrop-blur-sm rounded-b-2xl">

                                    <div className="space-y-3 z-10 relative">
                                        <div className="flex gap-3">
                                            <span className="text-emerald-400 font-bold">root@noflay-asm:~$</span>
                                            <span className="text-white">
                                                {text}
                                                <span className="animate-blink inline-block w-2 h-4 bg-white ml-1 align-middle"></span>
                                            </span>
                                        </div>

                                        <div className={`transition-opacity duration-500 ${text.length === fullText.length ? 'opacity-100' : 'opacity-0'}`}>
                                            <div className="text-slate-500 pt-2 pb-4 border-b border-slate-700/50 mb-4">
                                                [INFO] Initializing global discovery engine...<br />
                                                [INFO] Connecting to node clusters (EU-WEST, AF-WEST)...<br />
                                                <span className="text-emerald-400">[OK] Engines ready. Scanning started.</span>
                                            </div>

                                            <div className="space-y-3">
                                                {/* Result 1 */}
                                                <div className="group relative overflow-hidden transform transition-transform hover:translate-x-2">
                                                    <div className="flex items-center justify-between p-3 bg-white/5 rounded border border-white/5 group-hover:border-red-500/30 transition-colors hover:bg-white/10">
                                                        <div className="flex items-center gap-3">
                                                            <Globe className="w-4 h-4 text-indigo-400" />
                                                            <span className="text-indigo-100">dev.dashboard.client.sn</span>
                                                        </div>
                                                        <div className="flex items-center gap-3">
                                                            <span className="text-xs text-slate-500 font-mono">203.45.12.1</span>
                                                            <span className="text-xs px-2 py-0.5 bg-red-500/20 text-red-400 rounded border border-red-500/30 font-bold animate-pulse">CRITICAL</span>
                                                        </div>
                                                    </div>
                                                    <div className="text-xs text-red-300 pl-10 mt-1 flex items-center gap-2">
                                                        <span className="w-3 h-[1px] bg-red-500/50"></span>
                                                        Exposed .git directory detected (CVE-2023-XXXX)
                                                    </div>
                                                </div>

                                                {/* Result 2 */}
                                                <div className="group transform transition-transform hover:translate-x-2">
                                                    <div className="flex items-center justify-between p-3 bg-white/5 rounded border border-white/5 group-hover:border-amber-500/30 transition-colors hover:bg-white/10">
                                                        <div className="flex items-center gap-3">
                                                            <Server className="w-4 h-4 text-blue-400" />
                                                            <span className="text-blue-100">196.202.x.x (Legacy ERP)</span>
                                                        </div>
                                                        <span className="text-xs px-2 py-0.5 bg-amber-500/20 text-amber-400 rounded border border-amber-500/30 font-bold">HIGH</span>
                                                    </div>
                                                    <div className="text-xs text-amber-300 pl-10 mt-1 flex items-center gap-2">
                                                        <span className="w-3 h-[1px] bg-amber-500/50"></span>
                                                        RDP Port 3389 Open to Public
                                                    </div>
                                                </div>

                                                {/* Result 3 */}
                                                <div className="flex items-center justify-between p-3 bg-white/5 rounded border border-white/5 opacity-60">
                                                    <div className="flex items-center gap-3">
                                                        <Cloud className="w-4 h-4 text-slate-400" />
                                                        <span className="text-slate-400">s3-bucket-backup-logs</span>
                                                    </div>
                                                    <span className="text-xs px-2 py-0.5 bg-emerald-500/10 text-emerald-500/70 rounded border border-emerald-500/20">SECURE</span>
                                                </div>
                                            </div>

                                            <div className="mt-8 pt-4 border-t border-slate-700 flex items-center justify-between text-xs font-sans">
                                                <div className="flex items-center gap-2 text-indigo-400">
                                                    <Activity className="w-3 h-3 animate-spin" />
                                                    Scanning in progress... (84%)
                                                </div>
                                                <div className="text-slate-500 font-mono">Found: 24 Assets, 3 Critical</div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

const App = () => {
    return (
        <div className="min-h-screen bg-white font-sans text-slate-900 selection:bg-indigo-100 selection:text-indigo-800">
            <style>{`
        /* General Animations */
        .reveal {
          opacity: 0;
          transform: translateY(30px);
          transition: all 0.8s cubic-bezier(0.5, 0, 0, 1);
        }
        .reveal.active {
          opacity: 1;
          transform: translateY(0);
        }
        .delay-100 { transition-delay: 0.1s; }
        .delay-200 { transition-delay: 0.2s; }
        .delay-300 { transition-delay: 0.3s; }
        .delay-400 { transition-delay: 0.4s; }
        .delay-500 { transition-delay: 0.5s; }
        
        @keyframes blink {
            0%, 100% { opacity: 1; }
            50% { opacity: 0; }
        }
        .animate-blink {
            animation: blink 1s step-end infinite;
        }

        /* Dash animation for map lines */
        @keyframes dash {
            to { stroke-dashoffset: -20; }
        }
        
        /* Floating Animation (Left/Right) */
        @keyframes float-horizontal {
            0%, 100% { transform: translateX(0) translateY(0); }
            50% { transform: translateX(15px) translateY(-5px); }
        }
        .animate-float-horizontal {
            animation-name: float-horizontal;
            animation-timing-function: ease-in-out;
            animation-iteration-count: infinite;
        }

        /* 3D Terminal Effect */
        .terminal-parent {
            perspective: 1000px;
        }

        .terminal-card {
            transform-style: preserve-3d;
            transition: all 0.5s ease-in-out;
            transform: rotateX(0deg) rotateY(0deg); 
        }

        .terminal-parent:hover .terminal-card {
            transform: rotate3d(1, 1, 0, 10deg);
            box-shadow: rgba(0, 0, 0, 0.5) 30px 50px 25px -40px, rgba(0, 0, 0, 0.3) 0px 25px 30px 0px;
            border-color: rgba(99, 102, 241, 0.4);
        }

        .terminal-layer-mid, 
        .terminal-layer-top, 
        .terminal-layer-back {
            transform-style: preserve-3d;
            transition: all 0.5s ease-in-out;
        }

        .terminal-parent:hover .terminal-layer-mid {
            transform: translate3d(0, 0, 30px);
        }
        
        .terminal-parent:hover .terminal-layer-top {
            transform: translate3d(0, 0, 60px);
        }

        .terminal-parent:hover .terminal-layer-back {
            transform: translate3d(0, 0, -20px) scale(1.1);
        }

        /* WAVE TEXT ANIMATION CSS */
        .wave-grid {
            --animation-duration: 2.1s;
            --cube-color: transparent; 
            --highlight-color: #4f46e5; 
            --cube-size: 0.7em; 
            
            perspective: 500px;
            transform-style: preserve-3d;
            padding-bottom: 0.5em; 
        }

        .wave-cube {
            position: relative;
            width: var(--cube-size);
            height: var(--cube-size);
            transform-style: preserve-3d;
            margin-right: 0.05em;
            animation: translate-z var(--animation-duration) ease-in-out infinite;
        }

        .wave-face {
            position: absolute;
            display: flex;
            align-items: center;
            justify-content: center;
            width: 100%;
            height: 100%;
            background-color: var(--cube-color);
        }

        .wave-face-front {
            transform: rotateY(0deg) translateZ(calc(var(--cube-size) / 2));
            color: var(--highlight-color); 
            font-weight: 800;
        }
        
        .wave-face-back { transform: rotateY(180deg) translateZ(calc(var(--cube-size) / 2)); }
        .wave-face-left { transform: rotateY(-90deg) translateZ(calc(var(--cube-size) / 2)); }
        .wave-face-right { transform: rotateY(90deg) translateZ(calc(var(--cube-size) / 2)); }
        .wave-face-top { transform: rotateX(90deg) translateZ(calc(var(--cube-size) / 2)); }
        .wave-face-bottom { transform: rotateX(-90deg) translateZ(calc(var(--cube-size) / 2)); }

        .wave-cube .wave-face {
             animation: text-glow var(--animation-duration) ease-in-out infinite; 
             animation-delay: inherit;
        }

        @keyframes translate-z {
            0%, 40%, 100% { transform: translateZ(0px); }
            20% { transform: translateZ(20px) translateY(-5px); }
        }

        @keyframes text-glow {
            0%, 40%, 100% { text-shadow: 0 0 0px rgba(79, 70, 229, 0); }
            20% { text-shadow: 0 0 10px rgba(79, 70, 229, 0.6); }
        }

      `}</style>

            <WatchProSection />

            <GlobalMapSection />

        </div>
    );
};

export default App;