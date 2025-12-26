
import React, { useState } from 'react';
import {
  Shield,
  Eye,
  Activity,
  Check,
  X,
  Server,
  Users,
  Cpu,
  ArrowRight,
  TrendingUp,
  Lock, // Utilisé pour le pack Pro maintenant
  Settings,
  ShieldCheck
} from 'lucide-react';

// --- CUSTOM CSS for Animations ---
const customStyles = `
  @keyframes fade-in-up {
    0% { opacity: 0; transform: translateY(20px); }
    100% { opacity: 1; transform: translateY(0); }
  }
  .animate-fade-in-up {
    animation: fade-in-up 0.8s ease-out forwards;
  }
`;

const SocNocSection = ({ onNavigate }: { onNavigate: (page: string) => void }) => {
  const [hoveredPack, setHoveredPack] = useState<string | null>(null);

  // Données des packs mises à jour avec le contenu exact du document
  const packs = [
    {
      id: 'essentiel',
      name: 'ESSENTIEL',
      color: 'cyan',
      icon: Eye,
      tagline: 'Visibilité Sécurité Indispensable',
      target: 'PME, Structures en croissance, exigences de conformité de base(RGPD, ISO 27001 - socle)',
      features: [
        'Collecte centralisée de vos journaux de sécurité (serveurs, firewalls, authentification)',
        'Détection des menaces connues(attaques courantes, comportements suspects)',
        'Supervision par nos analystes SOC',
        'Qualification des alertes & réduction des faux positifs',
        'Notifications par e-mail ou ticket',
        'Rapport de sécurité mensuel'
      ],
      technical: [
        'Capteur de sécurité léger installé dans votre réseau',
        'Transmission sécurisée (chiffrement TLS) vers notre SOC central',
        'Tableaux de bord dédiés'
      ],
      sla: { coverage: '8h x 5j', response: '≤ 8h ouvrées' },
      objective: (
        <span className="font-bold text-slate-300 not-italic">
          <span className="text-slate-400">Objectif : </span>
          Savoir rapidement si vous êtes attaqué, sans action intrusive sur votre système.
        </span>
      )
    },
    {
      id: 'avance',
      name: 'AVANCÉ',
      color: 'orange',
      icon: Activity,
      tagline: 'Protection Active',
      target: 'PME/ETI exposées à Internet, environnements critiques, RSSI à temps partiel',
      features: [
        'Toutes les fonctionnalités du pack Essentiel ',
        'Détection avancée des attaques (Réseau, Systèmes,comptes utilisateurs)',
        'Supervision par Analystes Niveau 1 & 2',
        'Gestion des incidents de sécurité (ouverture & suivi de cas)',
        'Enrichissement automatique des alertes(Threat Intelligence)',
        'Accompagnement pendant les incidents',
        'Rapports mensuels + analyses trimestrielles'
      ],
      technical: [
        'Capteur de sécurité réseau avancé (IDS/NSM)',
        'Agents de sécurité sur serveurs/postes critiques',
        'Plateforme de gestion d’incidents dédiée'
      ],
      sla: { coverage: '12h x 5j / 24h x 5j', response: '≤ 2h' },
      objective: (
        <span className="font-bold text-slate-300 not-italic">
          <span className="text-slate-400">Objectif : </span>
          Détecter plus tôt, comprendre plus vite et réagir efficacement avec l’appui d’experts.
        </span>
      )
    },
    {
      id: 'pro',
      name: 'PRO',
      color: 'rose',
      icon: Lock, // Changement de l'icône ici (Cadenas)
      tagline: 'Cyber-Défense Complète 24/7',
      target: 'ETI, Organisations sensibles,secteurs régulés(Industrie, Santé, Finance)',
      features: [
        'Toutes les fonctionnalités du pack Avancé ',
        'Supervision 24h/24 – 7j/7 (L1, L2, L3)',
        'Réponse active aux incidents(Confinement, Blocage, Isolation)',
        'Analyse forensique(postes, serveurs, traces réseau)',
        'Threat Hunting proactif',
        'Rapports d’incident détaillés (RCA)',
        'Accompagnement RSSI et amélioration continue'
      ],
      technical: [
        'Capteurs de sécurité complets dans votre environnement',
        'Automatisation avancée de la réponse(SOAR)',
        'Threat Intelligence premium & personnalisée'
      ],
      sla: { coverage: '24h x 7j', response: '≤ 30 min' },
      objective: (
        <span className="font-bold text-slate-300 not-italic">
          <span className="text-slate-400">Objectif : </span>
          Réduire drastiquement le temps de compromission et limiter l’impact business d'une attaque.
        </span>
      )
    }
  ];

  // Helper pour les classes de couleurs
  const getColorClasses = (color: string) => {
    const map: any = {
      cyan: {
        text: 'text-cyan-400',
        bg: 'bg-cyan-500/10',
        border: 'border-cyan-500/50',
        hoverBorder: 'hover:border-cyan-500',
        gradient: 'from-cyan-500 to-blue-600',
        techBg: 'bg-cyan-950/30'
      },
      orange: {
        text: 'text-orange-400',
        bg: 'bg-orange-500/10',
        border: 'border-orange-500/50',
        hoverBorder: 'hover:border-orange-500',
        gradient: 'from-orange-500 to-red-600',
        techBg: 'bg-orange-950/30'
      },
      rose: {
        text: 'text-rose-500',
        bg: 'bg-rose-500/10',
        border: 'border-rose-500/50',
        hoverBorder: 'hover:border-rose-500',
        gradient: 'from-rose-500 to-purple-600',
        techBg: 'bg-rose-950/30'
      }
    };
    return map[color];
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-300 font-sans selection:bg-cyan-500/30">

      {/* Inject Custom Styles */}
      <style>{customStyles}</style>

      {/* Background Decor */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-blue-900/20 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-cyan-900/10 rounded-full blur-[100px]"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 space-y-32">

        {/* HERO SECTION */}
        <header className="text-center space-y-8 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900 border border-slate-700 text-cyan-400 text-sm font-semibold tracking-wider uppercase shadow-lg shadow-cyan-900/20">
            Offre SOC Managé – Surveillance & Réponse aux Incidents
          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight leading-tight">
            Votre sécurité, <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
              pilotée par des experts
            </span>
          </h1>

          <div className="text-lg md:text-xl text-slate-400 max-w-4xl mx-auto leading-relaxed space-y-6">
            <p>
              Face à l’augmentation constante des cybermenaces, disposer d’un Security Operations Center (SOC) n’est plus un luxe mais une nécessité.
              Notre SOC managé vous permet de bénéficier d’une surveillance de sécurité continue, d’une détection avancée des attaques et, selon le niveau choisi, d’une réponse rapide et efficace aux incidents — sans avoir à construire un SOC interne coûteux.
            </p>
            <p className="text-slate-300 font-medium">
              Notre offre est basée sur des technologies éprouvées, hébergées dans un datacenter sécurisé sur infrastructure dédiée, avec des capteurs de sécurité installés directement dans votre environnement.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-4 md:gap-8 text-sm font-medium text-slate-500 pt-4">
            <span className="flex items-center gap-2 px-3 py-1 bg-slate-900/50 rounded-lg border border-slate-800"><Check className="w-4 h-4 text-cyan-500" /> Infrastructure dédiée</span>
            <span className="flex items-center gap-2 px-3 py-1 bg-slate-900/50 rounded-lg border border-slate-800"><Check className="w-4 h-4 text-cyan-500" /> Datacenter sécurisé</span>
            <span className="flex items-center gap-2 px-3 py-1 bg-slate-900/50 rounded-lg border border-slate-800"><Check className="w-4 h-4 text-cyan-500" /> Technologies éprouvées</span>
          </div>
        </header>

        {/* PACKS GRID */}
        <section>
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-white mb-4">Une offre claire en 3 niveaux</h2>
            <p className="text-slate-400">Nous avons conçu trois packs pour s’adapter à votre taille, votre exposition au risque et vos exigences réglementaires.</p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 items-start">
            {packs.map((pack) => {
              const colors = getColorClasses(pack.color);
              const Icon = pack.icon;
              const isHovered = hoveredPack === pack.id;

              return (
                <div
                  key={pack.id}
                  onMouseEnter={() => setHoveredPack(pack.id)}
                  onMouseLeave={() => setHoveredPack(null)}
                  className={`
                    relative rounded-3xl p-8 border transition-all duration-300 flex flex-col h-full
                    ${isHovered
                      ? `bg-slate-900 ${colors.border} shadow-2xl scale-105 z-10 shadow-${pack.color}-500/10`
                      : 'bg-slate-900/40 border-slate-800'
                    }
                  `}
                >
                  {/* Header Card */}
                  <div className="mb-6">
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 ${colors.bg} ${colors.text}`}>
                      <Icon className="w-8 h-8" />
                    </div>
                    <h3 className={`text-2xl font-bold text-white mb-2`}>{pack.name}</h3>
                    <p className={`text-sm font-bold uppercase tracking-wider ${colors.text}`}>{pack.tagline}</p>
                    <p className="text-xs text-slate-500 mt-2 font-medium">Idéal pour : {pack.target}</p>
                  </div>

                  {/* Features */}
                  <div className="flex-grow space-y-4 mb-6">
                    <h4 className="text-xs font-semibold uppercase text-slate-500 tracking-wider mb-2">Ce que vous obtenez</h4>
                    {pack.features.map((feat, idx) => (
                      <div key={idx} className="flex items-start gap-3 text-sm text-slate-300">
                        <Check className={`w-4 h-4 flex-shrink-0 mt-0.5 ${colors.text}`} />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>

                  {/* Technical Stack */}
                  <div className={`rounded-xl p-4 mb-6 ${colors.techBg} border border-slate-800/50`}>
                    <h4 className="text-xs font-semibold uppercase text-slate-400 tracking-wider mb-3 flex items-center gap-2">
                      <Settings className="w-3 h-3" /> Fonctionnement technique
                    </h4>
                    <ul className="space-y-2">
                      {pack.technical.map((tech: string, idx: number) => (
                        <li key={idx} className="flex items-start gap-2 text-xs text-slate-400">
                          <div className={`w-1 h-1 rounded-full mt-1.5 flex-shrink-0 bg-${pack.color}-500`}></div>
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* SLA Box */}
                  <div className="bg-slate-950 rounded-xl p-4 border border-slate-800 mb-6">
                    <div className="flex justify-between items-center mb-2 border-b border-slate-900 pb-2">
                      <span className="text-xs text-slate-500 uppercase font-semibold">Supervision</span>
                      <span className={`font-bold ${colors.text} text-right text-sm`}>{pack.sla.coverage}</span>
                    </div>
                    <div className="flex justify-between items-center pt-1">
                      <span className="text-xs text-slate-500 uppercase font-semibold">Délai de prise en compte</span>
                      <span className={`font-bold ${colors.text} text-right text-sm`}>{pack.sla.response}</span>
                    </div>
                  </div>

                  {/* Objective (Modifié) */}
                  <p className="text-xs text-center text-slate-500 border-t border-slate-800 pt-4 italic">
                    {pack.objective}
                  </p>

                  {/* Top Border Accent */}
                  <div className={`absolute top-0 left-8 right-8 h-[1px] bg-gradient-to-r ${colors.gradient} opacity-50`}></div>
                </div>
              );
            })}
          </div>
        </section>

        {/* COMPARISON TABLE */}
        <section className="bg-slate-900/30 rounded-3xl p-6 lg:p-12 border border-slate-800 backdrop-blur-sm">
          <h2 className="text-3xl font-bold text-white mb-10 text-center">Comparatif des offres</h2>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[900px]">
              <thead>
                <tr>
                  <th className="p-4 text-slate-400 font-medium border-b border-slate-800 w-1/3">Fonctionnalités</th>
                  <th className="p-4 text-cyan-400 font-bold border-b border-slate-800 text-center w-1/5 bg-cyan-950/10 rounded-t-lg">Essentiel</th>
                  <th className="p-4 text-orange-400 font-bold border-b border-slate-800 text-center w-1/5 bg-orange-950/10 rounded-t-lg">Avancé</th>
                  <th className="p-4 text-rose-500 font-bold border-b border-slate-800 text-center w-1/5 bg-rose-950/10 rounded-t-lg">Pro</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 text-sm lg:text-base">
                <TableRow label="SIEM centralisé" v1={true} v2={true} v3={true} />
                <TableRow label="Détection réseau (IDS)" v1={true} v2={true} v3={true} />
                <TableRow label="Tableaux de bord personnalisés" v1={true} v2={true} v3={true} />
                <TableRow label="Supervision analystes" v1="L1" v2="L1-L2" v3="L1-L3" />
                <TableRow label="Gestion d'incidents" v1={false} v2={true} v3={true} />
                <TableRow label="Threat Intelligence" v1="Basique" v2="Avancée" v3="Premium" />
                <TableRow label="Automatisation (SOAR)" v1={false} v2="Partielle" v3="Complète" />
                <TableRow label="Réponse Active" v1={false} v2="Guidée" v3="Automatique" />
                <TableRow label="Forensic & Hunting" v1={false} v2={false} v3={true} />
                <TableRow label="Couverture horaire" v1="8x5" v2="12x5 / 24x5" v3="24x7" />
                <TableRow label="Tests d'intrusion & Audits de sécurité" v1={false} v2={false} v3={true} />
              </tbody>
            </table>
          </div>
        </section>

        {/* WHY US GRID */}
        <section>
          <h2 className="text-3xl font-bold text-white mb-12 text-center">Pourquoi choisir notre SOC ?</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            <WhyCard
              icon={Server}
              title="Souveraineté"
              desc="Infrastructure dédiée et souveraine (hébergement en datacenter)."
              color="text-blue-400"
            />
            <WhyCard
              icon={Cpu}
              title="Open Source"
              desc="Technologies éprouvées (transparence, maîtrise des coûts)."
              color="text-green-400"
            />
            <WhyCard
              icon={Users}
              title="Scalable"
              desc="Approche MSP multi‑clients, scalable et évolutive."
              color="text-purple-400"
            />
            <WhyCard
              icon={Lock}
              title="Expertise"
              desc="Équipe SOC expérimentée, processus ITIL & sécurité."
              color="text-red-400"
            />
            <WhyCard
              icon={TrendingUp}
              title="Évolutivité"
              desc="Montée en gamme simple selon votre maturité."
              color="text-yellow-400"
            />
          </div>
        </section>

        {/* CTA SECTION & OPTIONS */}
        <section className="space-y-16">
          <div className="max-w-4xl mx-auto px-6">
            <h3 className="text-2xl font-bold text-white mb-8 text-center">Options & services complémentaires</h3>
            <div className="grid md:grid-cols-3 gap-6 text-center">
              <div className="p-6 rounded-xl bg-slate-900/50 border border-slate-800">
                <div className="w-10 h-10 rounded-full bg-cyan-500/20 text-cyan-400 flex items-center justify-center mx-auto mb-4">
                  <Server className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-slate-200 mb-2">Conservation étendue</h4>
                <p className="text-sm text-slate-500">Stockage long terme des logs pour conformité</p>
              </div>
              <div className="p-6 rounded-xl bg-slate-900/50 border border-slate-800">
                <div className="w-10 h-10 rounded-full bg-orange-500/20 text-orange-400 flex items-center justify-center mx-auto mb-4">
                  <Activity className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-slate-200 mb-2">Intégration SIEM / ITSM</h4>
                <p className="text-sm text-slate-500">Connexion avec vos outils métiers existants</p>
              </div>
              <div className="p-6 rounded-xl bg-slate-900/50 border border-slate-800">
                <div className="w-10 h-10 rounded-full bg-rose-500/20 text-rose-500 flex items-center justify-center mx-auto mb-4">
                  <Users className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-slate-200 mb-2">Facteur Humain</h4>
                <p className="text-sm text-slate-500">Sensibilisation et accompagnement des utilisateurs</p>
              </div>
            </div>
          </div>

          <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-slate-900 to-slate-950 border border-slate-800 p-12 lg:p-20 text-center">
            {/* Glow BG */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none"></div>

            <div className="relative z-10 max-w-2xl mx-auto">
              <h2 className="text-4xl font-bold text-white mb-6">Parlons de votre sécurité</h2>
              <p className="text-lg text-slate-400 mb-10">
                Chaque organisation est unique. Nous vous accompagnons pour choisir le pack SOC le plus adapté et le faire évoluer selon vos enjeux.
              </p>

              <button
                onClick={() => onNavigate('demo')}
                className="group relative inline-flex items-center gap-3 px-8 py-4 bg-cyan-500 text-slate-950 font-bold text-lg rounded-full hover:bg-cyan-400 transition-all hover:scale-105 hover:shadow-[0_0_20px_rgba(34,211,238,0.4)]"
              >
                <span className="relative z-10">Contactez-nous pour une étude personnalisée</span>
                <ArrowRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
};

// --- Sub-components helpers ---

const TableRow = ({ label, v1, v2, v3 }: { label: string, v1: any, v2: any, v3: any }) => (
  <tr className="hover:bg-slate-800/30 transition-colors border-b border-slate-800/50 last:border-0">
    <td className="p-4 text-slate-300 font-medium">{label}</td>
    <td className="p-4 text-center border-l border-slate-800/50 bg-cyan-900/5">{renderValue(v1, 'text-cyan-400', 'bg-cyan-500/20')}</td>
    <td className="p-4 text-center border-l border-slate-800/50 bg-orange-900/5">{renderValue(v2, 'text-orange-400', 'bg-orange-500/20')}</td>
    <td className="p-4 text-center border-l border-slate-800/50 bg-rose-900/5">{renderValue(v3, 'text-rose-500', 'bg-rose-500/20')}</td>
  </tr>
);

const renderValue = (val: any, textColor: string, bgColor: string) => {
  if (val === true) return <div className="flex justify-center"><div className={`w-6 h-6 rounded-full ${bgColor} flex items-center justify-center ${textColor}`}><Check size={14} strokeWidth={3} /></div></div>;
  if (val === false) return <div className="flex justify-center"><X size={16} className="text-slate-700" /></div>;
  return <span className={`font-semibold ${textColor}`}>{val}</span>;
};

const WhyCard = ({ icon: Icon, title, desc, color }: any) => (
  <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 hover:border-slate-600 transition-colors group">
    <div className={`p-3 rounded-lg bg-slate-950 w-fit mb-4 border border-slate-800 group-hover:border-${color.split('-')[1]}-500/30 transition-colors`}>
      <Icon className={`w-6 h-6 ${color}`} />
    </div>
    <h4 className="text-lg font-bold text-white mb-2">{title}</h4>
    <p className="text-sm text-slate-400 leading-relaxed">{desc}</p>
  </div>
);

export default SocNocSection;
