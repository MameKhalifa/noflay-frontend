import React from 'react';

import socPeopleSuits from '../assets/soc_team_diverse.png';

const TestimonialSection: React.FC = () => {
    return (
        <section className="py-20 bg-slate-900 border-b border-slate-800 relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    {/* Left Column: Image */}
                    <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-slate-700/50">
                        <img
                            src={socPeopleSuits}
                            alt="Cybersecurity Security Operations Center"
                            className="w-full h-full object-cover"
                        />
                    </div>

                    {/* Right Column: Testimonial Text */}
                    <div className="text-left relative z-10">
                        <div className="reveal w-20 h-20 bg-gradient-to-br from-cyan-500/20 to-cyan-600/10 rounded-full flex items-center justify-center mb-8 text-cyan-400 font-bold text-2xl shadow-inner border border-cyan-500/30">
                            AD
                        </div>
                        <h3 className="reveal delay-100 text-3xl md:text-4xl font-serif italic text-white leading-relaxed mb-8">
                            "NoFLaY Networks m'apporte la tranquillité d'esprit, sachant que nous avons la meilleure solution de sécurité pour protéger notre infrastructure numérique critique."
                        </h3>
                        <div className="reveal delay-200">
                            <div className="text-cyan-400 font-bold text-xl mb-1">Amadou Diop</div>
                            <div className="text-slate-300 font-medium">Responsable SSI, Ministère des Finances</div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default TestimonialSection;