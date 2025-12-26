
import React from 'react';
import { Globe, Search, ShieldCheck, BarChart3, ArrowRight, Sparkles } from 'lucide-react';

interface SolutionsGridProps {
  onNavigate?: (page: string) => void;
}

const SolutionsGrid: React.FC<SolutionsGridProps> = ({ onNavigate }) => {
  const solutions = [
    {
      icon: <Globe className="w-8 h-8" />,
      gradient: 'from-cyan-500 to-blue-600',
      glowColor: 'cyan',
      title: "Domain Protection",
      tag: "xDNS",
      pageId: "xdns",
      desc: "Solution avancée pour la protection des ventes et des marques de domaine avec filtrage intelligent.",
      features: ["Filtrage DNS", "Anti-phishing", "Protection marque"]
    },
    {
      icon: <Search className="w-8 h-8" />,
      gradient: 'from-violet-500 to-purple-600',
      glowColor: 'violet',
      title: "Attaque Surface Management",
      tag: "xASM",
      pageId: "asm",
      desc: "Visibilité complète sur votre surface d'attaque externe. Identifiez les vulnérabilités avant les attaquants.",
      features: ["Scan continu", "Détection assets", "Scoring risque"]
    },
    {
      icon: <ShieldCheck className="w-8 h-8" />,
      gradient: 'from-emerald-500 to-teal-600',
      glowColor: 'emerald',
      title: "Monitoring 24/7",
      tag: "SOC / NOC",
      pageId: "soc",
      desc: "Centre opérationnel de sécurité avec surveillance continue et réponse aux incidents en temps réel.",
      features: ["Alertes temps réel", "Analyse SIEM", "Réponse rapide"]
    },
    {
      icon: <BarChart3 className="w-8 h-8" />,
      gradient: 'from-red-500 to-rose-600',
      glowColor: 'red',
      title: "Pentest & Response",
      tag: "WatchPro",
      pageId: "watchpro",
      desc: "Tests d'intrusion rigoureux et intervention rapide par nos experts certifiés en cas de cyberattaque.",
      features: ["Tests intrusion", "Red Team", "Incident Response"]
    }
  ];

  return (
    <section id="solutions" className="py-32 bg-white relative overflow-hidden">
      {/* CSS Animations */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }
        @keyframes float-reverse {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(20px) rotate(-5deg); }
        }
        @keyframes pulse-glow {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 0.6; transform: scale(1.1); }
        }
        @keyframes orbit {
          0% { transform: rotate(0deg) translateX(100px) rotate(0deg); }
          100% { transform: rotate(360deg) translateX(100px) rotate(-360deg); }
        }
        @keyframes scan-line {
          0% { top: -5%; }
          100% { top: 105%; }
        }
        @keyframes particle-float {
          0%, 100% { transform: translateY(0) translateX(0); opacity: 0.5; }
          25% { transform: translateY(-30px) translateX(10px); opacity: 1; }
          50% { transform: translateY(-50px) translateX(-10px); opacity: 0.5; }
          75% { transform: translateY(-30px) translateX(15px); opacity: 1; }
        }
        @keyframes data-stream {
          0% { transform: translateY(-100%); opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { transform: translateY(100vh); opacity: 0; }
        }
        @keyframes blink {
          0%, 100% { opacity: 0.2; }
          50% { opacity: 0.8; }
        }
        .animate-float { animation: float 6s ease-in-out infinite; }
        .animate-float-reverse { animation: float-reverse 8s ease-in-out infinite; }
        .animate-float-slow { animation: float 10s ease-in-out infinite; }
        .animate-pulse-glow { animation: pulse-glow 3s ease-in-out infinite; }
        .animate-orbit { animation: orbit 20s linear infinite; }
        .animate-orbit-reverse { animation: orbit 25s linear infinite reverse; }
        .animate-scan { animation: scan-line 8s linear infinite; }
        .animate-particle { animation: particle-float 4s ease-in-out infinite; }
        .animate-data-stream { animation: data-stream 5s linear infinite; }
        .animate-blink { animation: blink 2s ease-in-out infinite; }
      `}</style>

      {/* Background Base */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] pointer-events-none"></div>

      {/* Animated Gradient Orbs */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-cyan-500/20 rounded-full blur-[150px] pointer-events-none animate-pulse-glow"></div>
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-violet-500/20 rounded-full blur-[150px] pointer-events-none animate-pulse-glow" style={{ animationDelay: '1.5s' }}></div>
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-emerald-500/15 rounded-full blur-[120px] pointer-events-none animate-pulse-glow" style={{ animationDelay: '2s' }}></div>
      <div className="absolute top-1/4 right-0 w-[350px] h-[350px] bg-orange-500/10 rounded-full blur-[100px] pointer-events-none animate-pulse-glow" style={{ animationDelay: '0.5s' }}></div>

      {/* Animated Grid Pattern */}
      <div className="absolute inset-0 opacity-[0.04]" style={{
        backgroundImage: `linear-gradient(rgba(6,182,212,.3) 1px, transparent 1px), linear-gradient(90deg, rgba(6,182,212,.3) 1px, transparent 1px)`,
        backgroundSize: '60px 60px'
      }}></div>

      {/* Scanning Line */}
      <div className="absolute left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent animate-scan pointer-events-none"></div>

      {/* Floating Particles */}
      {[...Array(20)].map((_, i) => (
        <div
          key={i}
          className="absolute w-1 h-1 rounded-full bg-cyan-400/60 animate-particle pointer-events-none"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 4}s`,
            animationDuration: `${3 + Math.random() * 3}s`
          }}
        ></div>
      ))}

      {/* Data Stream Lines */}
      {[...Array(5)].map((_, i) => (
        <div
          key={`stream-${i}`}
          className="absolute w-[1px] h-20 bg-gradient-to-b from-transparent via-cyan-400/30 to-transparent animate-data-stream pointer-events-none"
          style={{
            left: `${15 + i * 20}%`,
            animationDelay: `${i * 1.5}s`,
            animationDuration: `${4 + Math.random() * 2}s`
          }}
        ></div>
      ))}

      {/* Orbital Ring */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] pointer-events-none">
        <div className="absolute inset-0 border border-cyan-500/10 rounded-full"></div>
        <div className="absolute inset-8 border border-violet-500/10 rounded-full"></div>
        <div className="absolute inset-16 border border-emerald-500/10 rounded-full"></div>
        <div className="w-3 h-3 bg-cyan-400 rounded-full shadow-lg shadow-cyan-400/50 animate-orbit"></div>
        <div className="w-2 h-2 bg-violet-400 rounded-full shadow-lg shadow-violet-400/50 animate-orbit-reverse" style={{ animationDelay: '-5s' }}></div>
      </div>

      {/* Floating Geometric Shapes */}
      <div className="absolute top-20 left-[10%] w-16 h-16 border border-cyan-500/20 rotate-45 animate-float pointer-events-none"></div>
      <div className="absolute top-40 right-[15%] w-12 h-12 border border-violet-500/20 rounded-full animate-float-reverse pointer-events-none"></div>
      <div className="absolute bottom-32 left-[20%] w-20 h-20 border border-emerald-500/20 animate-float-slow pointer-events-none" style={{ clipPath: 'polygon(50% 0%, 100% 100%, 0% 100%)' }}></div>
      <div className="absolute bottom-20 right-[10%] w-14 h-14 border border-orange-500/20 rotate-12 animate-float pointer-events-none"></div>

      {/* Corner Accents */}
      <div className="absolute top-0 left-0 w-64 h-64 border-l-2 border-t-2 border-cyan-500/10 pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-64 h-64 border-r-2 border-b-2 border-violet-500/10 pointer-events-none"></div>

      {/* Blinking Dots */}
      <div className="absolute top-[20%] left-[5%] w-2 h-2 bg-cyan-400 rounded-full animate-blink pointer-events-none"></div>
      <div className="absolute top-[60%] right-[8%] w-2 h-2 bg-violet-400 rounded-full animate-blink pointer-events-none" style={{ animationDelay: '0.5s' }}></div>
      <div className="absolute bottom-[30%] left-[12%] w-2 h-2 bg-emerald-400 rounded-full animate-blink pointer-events-none" style={{ animationDelay: '1s' }}></div>
      <div className="absolute top-[40%] right-[3%] w-2 h-2 bg-orange-400 rounded-full animate-blink pointer-events-none" style={{ animationDelay: '1.5s' }}></div>

      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
        {/* Header Section */}
        <div className="text-center mb-20">
          <h2 className="reveal delay-100 text-4xl lg:text-6xl font-bold text-slate-800 mb-6 tracking-tight">
            Nos Solutions{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-600">
              Stratégiques
            </span>
          </h2>
          <p className="reveal delay-200 text-slate-600 text-lg lg:text-xl leading-relaxed max-w-3xl mx-auto">
            Une gamme complète de services pour sécuriser et optimiser votre infrastructure numérique,
            de la protection DNS à la réponse aux incidents critiques.
          </p>
        </div>

        {/* Solutions - Alternating Layout */}
        <div className="space-y-24 lg:space-y-32">
          {solutions.map((sol, idx) => {
            const isReversed = idx % 2 === 1;
            return (
              <div
                key={idx}
                className={`reveal delay-${(idx + 2) * 100} flex flex-col ${isReversed ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-12 lg:gap-20`}
              >
                {/* Card Side */}
                <div className="w-full lg:w-1/2 group">
                  <div className="relative bg-slate-50 backdrop-blur-xl border border-slate-200 rounded-3xl p-8 lg:p-12 transition-all duration-500 hover:bg-white hover:border-slate-300 hover:shadow-2xl hover:shadow-cyan-500/10 overflow-hidden">

                    {/* Gradient Border on Hover */}
                    <div className={`absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`}>
                      <div className={`absolute inset-[-1px] rounded-3xl bg-gradient-to-r ${sol.gradient} opacity-20`}></div>
                    </div>

                    {/* Number Badge */}
                    <div className="absolute top-6 right-6 w-12 h-12 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-400 font-mono text-lg font-bold group-hover:border-slate-300 transition-colors">
                      0{idx + 1}
                    </div>

                    {/* Content */}
                    <div className="relative z-10">
                      {/* Icon with Glow */}
                      <div className="relative mb-8">
                        <div className={`absolute inset-0 bg-gradient-to-r ${sol.gradient} blur-3xl opacity-0 group-hover:opacity-50 transition-opacity duration-500 scale-150`}></div>
                        <div className={`relative w-20 h-20 rounded-2xl bg-gradient-to-br ${sol.gradient} flex items-center justify-center text-white shadow-xl transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-500`}>
                          <div className="w-10 h-10">{sol.icon}</div>
                        </div>
                      </div>

                      {/* Tag */}
                      <div className={`inline-flex items-center px-4 py-2 rounded-full bg-slate-100 border border-slate-200 mb-6`}>
                        <span className={`text-sm font-bold uppercase tracking-wider text-slate-900`}>
                          {sol.tag}
                        </span>
                      </div>

                      {/* Title */}
                      <h3 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-6 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-slate-700 group-hover:to-slate-900 transition-all duration-300">
                        {sol.title}
                      </h3>

                      {/* Features Pills */}
                      <div className="flex flex-wrap gap-3">
                        {sol.features.map((feature, fIdx) => (
                          <span
                            key={fIdx}
                            className={`px-4 py-2 bg-gradient-to-r ${sol.gradient} bg-opacity-10 border border-slate-200 rounded-xl text-sm text-slate-700 font-semibold`}
                          >
                            {feature}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Decorative Corner */}
                    <div className={`absolute bottom-0 right-0 w-40 h-40 bg-gradient-to-tl ${sol.gradient} opacity-5 rounded-tl-full pointer-events-none`}></div>
                  </div>
                </div>

                {/* Description Side */}
                <div className={`w-full lg:w-1/2 ${isReversed ? 'lg:text-right' : 'lg:text-left'}`}>
                  <div className={`space-y-6 ${isReversed ? 'lg:pr-8' : 'lg:pl-8'}`}>
                    {/* Decorative Line */}
                    <div className={`flex items-center gap-4 ${isReversed ? 'lg:justify-end' : ''}`}>
                      <div className={`h-1 w-16 rounded-full bg-gradient-to-r ${sol.gradient}`}></div>
                      <span className={`text-xs font-bold uppercase tracking-widest text-transparent bg-clip-text bg-gradient-to-r ${sol.gradient}`}>
                        Solution #{idx + 1}
                      </span>
                    </div>

                    {/* Description Title */}
                    <h4 className="text-2xl lg:text-3xl font-bold text-slate-800">
                      Pourquoi choisir{' '}
                      <span className={`text-transparent bg-clip-text bg-gradient-to-r ${sol.gradient}`}>
                        {sol.tag}
                      </span>
                      {' '}?
                    </h4>

                    {/* Description Text */}
                    <p className="text-slate-600 text-lg lg:text-xl leading-relaxed">
                      {sol.desc}
                    </p>

                    {/* Additional Benefits */}
                    <ul className={`space-y-3 ${isReversed ? 'lg:ml-auto' : ''}`}>
                      {sol.features.map((feature, fIdx) => (
                        <li
                          key={fIdx}
                          className={`flex items-center gap-3 text-slate-700 ${isReversed ? 'lg:flex-row-reverse' : ''}`}
                        >
                          <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${sol.gradient}`}></div>
                          <span className="font-medium">{feature}</span>
                        </li>
                      ))}
                    </ul>

                    {/* CTA Button */}
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        if (onNavigate) onNavigate(sol.pageId);
                      }}
                      className={`inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-gradient-to-r ${sol.gradient} text-white font-bold text-base transition-all duration-300 hover:shadow-xl hover:shadow-cyan-500/25 hover:-translate-y-1 group/btn mt-4`}
                    >
                      Découvrir {sol.tag}
                      <ArrowRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="reveal delay-500 text-center mt-16">
          <p className="text-slate-600 text-sm mb-4">
            Besoin d'une solution sur mesure ?
          </p>
          <button
            onClick={() => onNavigate?.('demo')}
            className="inline-flex items-center gap-2 text-cyan-600 font-semibold hover:text-cyan-700 transition-colors group"
          >
            Contactez nos experts
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default SolutionsGrid;

