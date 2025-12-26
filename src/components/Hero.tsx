import React, { useMemo } from 'react';
import { ArrowRight, ShieldAlert, AlertTriangle, Activity, Radio } from 'lucide-react';
import Globe from './Globe';
import FloatingCard from './FloatingCard';

const Hero: React.FC = () => {
    const scrollToSection = (id: string) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    // Sequential markers for the 20s cycle (5 cards, 4s interval)
    // Longitudes are adjusted to try and make them appear on the left side sequentially
    // as the globe rotates Rightward (West-to-East).
    const markers = useMemo(() => [
        {
            id: 'api-exposed',
            lat: 40,
            lon: -105, // North America
            component: (
                <FloatingCard
                    icon={ShieldAlert}
                    title="Exposed API"
                    subtitle="Unauthorized access detected"
                    type="critical"
                    positionClass=""
                    delay="0s"
                />
            )
        },
        {
            id: 'ddos-attack',
            lat: 35,
            lon: -160, // Pacific Edge
            component: (
                <FloatingCard
                    icon={Activity}
                    title="DDoS Attack"
                    subtitle="Traffic spike mitigated"
                    type="critical"
                    positionClass=""
                    delay="4s"
                />
            )
        },
        {
            id: 'malware-asia',
            lat: 45,
            lon: 145, // East Asia/Australia
            component: (
                <FloatingCard
                    icon={AlertTriangle}
                    title="Malware"
                    subtitle="Ransomware blocked"
                    type="critical"
                    positionClass=""
                    delay="8s"
                />
            )
        },
        {
            id: 'leak-europe',
            lat: 52,
            lon: 90, // Central Asia
            component: (
                <FloatingCard
                    icon={ShieldAlert}
                    title="Data Leak"
                    subtitle="Encryption successful"
                    type="critical"
                    positionClass=""
                    delay="12s"
                />
            )
        },
        {
            id: 'access-africa',
            lat: 5,
            lon: 30, // Africa/Middle East
            component: (
                <FloatingCard
                    icon={Radio}
                    title="Access Control"
                    subtitle="Unauthorized IP revoked"
                    type="critical"
                    positionClass=""
                    delay="16s"
                />
            )
        }
    ], []);

    return (
        <section id="hero" className="relative min-h-[90vh] flex items-center justify-center pt-32 pb-20 overflow-hidden bg-white">
            <style>{`
                .text-gradient-noflay {
                    background: linear-gradient(to right, #0891b2, #2563eb, #155e75);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    background-clip: text;
                }
            `}</style>

            {/* Background elements */}
            <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-slate-50 rounded-full blur-[120px] -mr-96 -mt-96 opacity-50"></div>
            <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-slate-50 rounded-full blur-[100px] -ml-72 -mb-72 opacity-30"></div>

            <div className="max-w-[1400px] mx-auto px-6 lg:px-12 w-full relative z-10">
                <div className="lg:grid lg:grid-cols-2 gap-12 items-center">

                    {/* Left Column: Text Content */}
                    <div className="space-y-8 max-w-2xl text-center lg:text-left">
                        <h1 className="text-5xl lg:text-7xl font-bold leading-[1.1] tracking-tight text-slate-900">
                            Sécurisez votre <br />
                            <span className="inline-flex flex-wrap items-center justify-center lg:justify-start gap-x-4">
                                <span className="text-slate-900">présence numérique chez</span>
                                <span className="text-gradient-noflay whitespace-nowrap">NOFLAY NETWORKS</span>
                            </span>
                        </h1>

                        <p className="text-xl lg:text-2xl text-slate-800 leading-relaxed font-medium">
                            Redéfinissez l'excellence en cybersécurité. Fusionnez la puissance du <strong className="text-gradient-noflay font-bold">xDNS</strong>, l'intelligence du <strong className="text-gradient-noflay font-bold">xASM</strong>, la vigilance du <strong className="text-gradient-noflay font-bold">SOC/NOC</strong> et l'anticipation de <strong className="text-gradient-noflay font-bold">WatchPro</strong> pour une infrastructure invincible.
                            <span className="block mt-4 font-normal text-slate-900 opacity-80">
                                Ne laissez pas les cybermenaces ralentir votre croissance : transformez votre défense en un avantage stratégique absolu.
                            </span>
                        </p>

                        <div className="flex flex-col sm:flex-row gap-5 pt-4 justify-center lg:justify-start">
                            <button
                                onClick={() => scrollToSection('contact')}
                                className="group relative px-8 py-4 text-white rounded-full font-bold overflow-hidden transition-all active:scale-95 shadow-lg shadow-cyan-500/30"
                                style={{ background: 'linear-gradient(to right, #0891b2, #2563eb, #155e75)' }}
                            >
                                <span className="relative z-10 flex items-center gap-2">
                                    Démarrer maintenant
                                    <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                                </span>
                            </button>
                            <button
                                onClick={() => scrollToSection('solutions')}
                                className="px-8 py-4 bg-white text-slate-900 rounded-full font-bold border-2 border-slate-100 hover:border-slate-200 transition-all active:scale-95"
                            >
                                Explorer nos solutions
                            </button>
                        </div>
                    </div>

                    {/* Right Column: Visual Component */}
                    <div className="hidden lg:flex items-center justify-center relative scale-110">
                        <Globe markers={markers} />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
