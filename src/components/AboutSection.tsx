import React from 'react';
import {
    Rocket,
    Target,
    Heart,
    Shield,
    Users,
    Zap,
    Award,
    Lock,
    Globe,
    CheckCircle2,
    Terminal
} from 'lucide-react';
import socPeopleSuits from '../assets/soc_about_illustration.png';

const AboutSection = () => {
    return (
        <div className="bg-slate-950 min-h-screen font-sans text-slate-300 selection:bg-cyan-500/30">

            {/* Background Grid Pattern */}
            <div className="fixed inset-0 z-0 opacity-20 pointer-events-none"
                style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, #22d3ee 1px, transparent 0)', backgroundSize: '40px 40px' }}>
            </div>

            {/* Hero About */}
            <section className="relative pt-32 pb-20 overflow-hidden">
                {/* Glow Effects */}
                <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-cyan-500/20 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2 z-0"></div>
                <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-violet-600/20 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/4 z-0"></div>

                <div className="max-w-7xl mx-auto px-6 relative z-10">
                    <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">

                        {/* Left Content */}
                        <div className="flex-1 text-center lg:text-left">

                            <h1 className="text-5xl lg:text-7xl font-bold mb-6 tracking-tight text-white leading-tight">
                                Nous sommes <br />
                                <span className="text-cyan-400 drop-shadow-[0_0_10px_rgba(34,211,238,0.6)] animate-[pulse_3s_ease-in-out_infinite] inline-block">
                                    NOFLAY NETWORKS
                                </span>
                            </h1>

                            <p className="text-xl text-slate-400 max-w-2xl mx-auto lg:mx-0 leading-relaxed mb-8">
                                La cybersécurité nouvelle génération pour l'Afrique de l'Ouest.
                                Moins de complexité, plus de sérénité.
                            </p>

                            {/* Definition Card */}
                            <div className="bg-slate-900/50 backdrop-blur-md border border-slate-800 p-6 rounded-2xl inline-block text-left max-w-md shadow-2xl">
                                <div className="flex items-center gap-3 mb-2 text-cyan-500">
                                    <Terminal size={18} />
                                    <span className="text-xs font-mono uppercase opacity-70">definition.json</span>
                                </div>
                                <p className="font-mono text-sm text-slate-400">
                                    <span className="text-violet-400">"NoFLaY"</span> (Wolof): <br />
                                    <span className="pl-4 text-slate-300">1. Tranquillité, repos.</span><br />
                                    <span className="pl-4 text-slate-300">2. État de paix numérique absolue.</span>
                                </p>
                            </div>
                        </div>

                        {/* Right Visual (Changed to Team Photo) */}
                        <div className="flex-1 relative w-full max-w-lg lg:max-w-xl">
                            <div className="relative aspect-square rounded-3xl overflow-hidden border border-slate-800 shadow-2xl bg-slate-900/50 group">
                                <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/10 to-violet-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                                <img
                                    src={socPeopleSuits}
                                    alt="Équipe IT NoFLaY"
                                    className="object-cover w-full h-full opacity-80 hover:scale-105 transition-transform duration-700"
                                />

                                {/* Floating Stats Cards */}
                                <div className="absolute bottom-6 left-6 right-6 flex gap-4">
                                    <div className="flex-1 bg-slate-950/80 backdrop-blur-md border border-slate-700 p-4 rounded-xl">
                                        <div className="text-2xl font-bold text-white mb-1">100%</div>
                                        <div className="text-xs text-slate-400 uppercase tracking-wide">Talents Locaux</div>
                                    </div>
                                    <div className="flex-1 bg-slate-950/80 backdrop-blur-md border border-slate-700 p-4 rounded-xl">
                                        <div className="text-2xl font-bold text-cyan-400 mb-1">24/7</div>
                                        <div className="text-xs text-slate-400 uppercase tracking-wide">Veille Active</div>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/* Story Section - Modern Grid */}
            <section className="py-24 bg-slate-900/50 border-y border-slate-800/50">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid md:grid-cols-2 gap-16 items-start">
                        <div>
                            <h2 className="text-3xl lg:text-4xl font-bold mb-8 text-white">
                                Une ambition africaine,<br />
                                <span className="text-cyan-500">des standards mondiaux.</span>
                            </h2>
                            <div className="prose prose-lg prose-invert text-slate-400">
                                <p>
                                    Fondée en 2025, NOFLAY NETWORKS est née d'un constat simple : la cybersécurité ne doit plus être un frein, mais un catalyseur pour l'économie numérique africaine.
                                </p>
                                <p>
                                    Contrairement aux géants historiques, nous sommes une startup. Nous bougeons vite.
                                    Nous construisons une sécurité <span className="text-white font-medium">Cloud Native</span> et <span className="text-white font-medium">Zero Trust</span>,
                                    adaptée aux défis spécifiques de notre région (connectivité, souveraineté, coûts).
                                </p>
                            </div>

                            <div className="mt-8 flex flex-wrap gap-4">
                                <span className="px-4 py-2 rounded-lg bg-slate-800 border border-slate-700 text-sm text-slate-300 flex items-center gap-2">
                                    <CheckCircle2 size={16} className="text-green-500" /> Pas de dette technique
                                </span>
                                <span className="px-4 py-2 rounded-lg bg-slate-800 border border-slate-700 text-sm text-slate-300 flex items-center gap-2">
                                    <CheckCircle2 size={16} className="text-green-500" /> Infrastructure Agile
                                </span>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="col-span-2 bg-gradient-to-br from-slate-800 to-slate-900 p-6 rounded-2xl border border-slate-700 hover:border-cyan-500/50 transition-colors group">
                                <Users className="w-8 h-8 text-cyan-400 mb-4 group-hover:scale-110 transition-transform" />
                                <h3 className="text-lg font-bold text-white mb-2">Proximité Réelle</h3>
                                <p className="text-sm text-slate-400">Basés à Dakar, nous comprenons vos réalités culturelles et techniques.</p>
                            </div>
                            <div className="bg-slate-900 p-6 rounded-2xl border border-slate-700 hover:border-violet-500/50 transition-colors">
                                <Shield className="w-8 h-8 text-violet-400 mb-4" />
                                <h3 className="text-lg font-bold text-white mb-2">Souveraineté</h3>
                                <p className="text-sm text-slate-400">Vos données restent protégées.</p>
                            </div>
                            <div className="bg-slate-900 p-6 rounded-2xl border border-slate-700 hover:border-cyan-500/50 transition-colors">
                                <Rocket className="w-8 h-8 text-cyan-400 mb-4" />
                                <h3 className="text-lg font-bold text-white mb-2">Vitesse</h3>
                                <p className="text-sm text-slate-400">Déploiement en jours, pas en mois.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Values Section - "Bento" Style */}
            <section className="py-24 relative">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold mb-4 text-white">Notre ADN</h2>
                        <p className="text-slate-400">Les principes immuables qui guident nos algorithmes et nos équipes.</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-6">
                        {/* Value 1 */}
                        <div className="bg-slate-900/40 backdrop-blur-sm p-8 rounded-2xl border border-slate-800 hover:bg-slate-800/60 transition-all duration-300 group">
                            <div className="w-12 h-12 bg-blue-500/10 rounded-lg flex items-center justify-center text-blue-400 mb-6 group-hover:bg-blue-500 group-hover:text-white transition-colors">
                                <Zap className="w-6 h-6" />
                            </div>
                            <h3 className="text-xl font-bold mb-3 text-white">Agilité Radicale</h3>
                            <p className="text-slate-400 leading-relaxed text-sm">
                                Les menaces évoluent chaque heure. Nous aussi. Pas de bureaucratie, juste de l'action rapide et précise ("Ship fast, stay safe").
                            </p>
                        </div>

                        {/* Value 2 - Highlighted */}
                        <div className="bg-gradient-to-b from-slate-800 to-slate-900 p-8 rounded-2xl border border-cyan-500/30 relative shadow-xl transform md:-translate-y-4">
                            <div className="absolute top-0 right-0 -mt-2 -mr-2 w-20 h-20 bg-cyan-500/20 blur-xl rounded-full"></div>
                            <div className="w-12 h-12 bg-cyan-500/10 rounded-lg flex items-center justify-center text-cyan-400 mb-6">
                                <Target className="w-6 h-6" />
                            </div>
                            <h3 className="text-xl font-bold mb-3 text-white">Transparence Totale</h3>
                            <p className="text-slate-300 leading-relaxed text-sm">
                                Pas de "Black Box". Pas de jargon inutile. Pas de frais cachés. Nous croyons en une sécurité Open Book. Votre confiance est notre actif le plus précieux.
                            </p>
                        </div>

                        {/* Value 3 */}
                        <div className="bg-slate-900/40 backdrop-blur-sm p-8 rounded-2xl border border-slate-800 hover:bg-slate-800/60 transition-all duration-300 group">
                            <div className="w-12 h-12 bg-emerald-500/10 rounded-lg flex items-center justify-center text-emerald-400 mb-6 group-hover:bg-emerald-500 group-hover:text-white transition-colors">
                                <Heart className="w-6 h-6" />
                            </div>
                            <h3 className="text-xl font-bold mb-3 text-white">Human Centric</h3>
                            <p className="text-slate-400 leading-relaxed text-sm">
                                Derrière chaque écran, il y a un humain. Nous concevons la sécurité pour les gens, pas juste pour les machines.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Why Choose Us - Tech Stack Vibe */}
            <section className="py-24 bg-slate-900 border-t border-slate-800">
                <div className="max-w-5xl mx-auto px-6">
                    <div className="grid md:grid-cols-2 gap-12 items-center">

                        <div className="order-2 md:order-1 grid grid-cols-1 gap-4">
                            <div className="flex gap-4 p-4 rounded-xl bg-slate-950 border border-slate-800 hover:border-cyan-500/30 transition-colors">
                                <Lock className="w-6 h-6 text-cyan-500 shrink-0" />
                                <div>
                                    <h4 className="font-bold text-white text-sm">Sécurité Offensive</h4>
                                    <p className="text-slate-500 text-xs mt-1">Nous pensons comme les attaquants pour mieux vous défendre.</p>
                                </div>
                            </div>
                            <div className="flex gap-4 p-4 rounded-xl bg-slate-950 border border-slate-800 hover:border-cyan-500/30 transition-colors">
                                <Globe className="w-6 h-6 text-violet-500 shrink-0" />
                                <div>
                                    <h4 className="font-bold text-white text-sm">Standards Internationaux</h4>
                                    <p className="text-slate-500 text-xs mt-1">Conformité ISO & NIST, appliqué au contexte local.</p>
                                </div>
                            </div>
                            <div className="flex gap-4 p-4 rounded-xl bg-slate-950 border border-slate-800 hover:border-cyan-500/30 transition-colors">
                                <Award className="w-6 h-6 text-orange-400 shrink-0" />
                                <div>
                                    <h4 className="font-bold text-white text-sm">Support Premium</h4>
                                    <p className="text-slate-500 text-xs mt-1">Accès direct aux ingénieurs fondateurs. Pas de tickets sans fin.</p>
                                </div>
                            </div>
                        </div>

                        <div className="order-1 md:order-2 text-left">
                            <h2 className="text-3xl font-bold mb-6 text-white">Pourquoi choisir une <span className="text-cyan-400">Jeune Pousse</span> ?</h2>
                            <p className="text-slate-400 mb-6 leading-relaxed">
                                Choisir NoFLaY, c'est choisir l'audace technique. C'est refuser les solutions "copier-coller" obsolètes pour embrasser une architecture de sécurité vivante.
                            </p>
                            {/* Button removed here */}
                        </div>

                    </div>
                </div>
            </section>

        </div>
    );
};

export default AboutSection;