import React from 'react';

const StatsStrip: React.FC = () => {
    const stats = [
        { value: "99.9%", label: "Disponibilité" },
        { value: "24/7", label: "Surveillance" },
        { value: "500+", label: "Clients protégés" },
        { value: "15min", label: "Temps de réponse" },
    ];

    return (
        <div className="border-y border-slate-100 bg-slate-50">
            <div className="max-w-[1400px] mx-auto px-6 py-12">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                    {stats.map((stat, idx) => (
                        <div key={idx} className={`reveal delay-${idx * 100} flex flex-col items-center gap-2 group cursor-default`}>
                            <span className="text-4xl md:text-5xl font-bold text-slate-900 group-hover:text-cyan-600 transition-colors duration-300 tracking-tight">
                                {stat.value}
                            </span>
                            <span className="text-xs text-slate-500 uppercase tracking-widest font-semibold">
                                {stat.label}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default StatsStrip;