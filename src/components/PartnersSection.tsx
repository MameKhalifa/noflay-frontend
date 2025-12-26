import React from 'react';

const PartnersSection: React.FC = () => {
    const partners = [
        "Cisco Secure", "Fortinet", "AWS Partner", "Cloudflare",
        "IBM Security", "Palo Alto Networks", "CrowdStrike", "Splunk",
        "Microsoft Security", "Darktrace", "Check Point", "Zscaler"
    ];

    return (
        <section className="py-10 bg-white border-b border-slate-100 overflow-hidden">
            <div className="max-w-[1400px] mx-auto px-6 lg:px-12 mb-8">
                <p className="text-center text-slate-400 text-sm font-bold uppercase tracking-widest">
                    Ils nous font confiance & Partenaires Technologiques
                </p>
            </div>

            <div className="relative w-full group">
                {/* Gradient masks for smooth fade in/out */}
                <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none"></div>
                <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none"></div>

                <div className="flex w-max animate-scroll gap-20 items-center group-hover:[animation-play-state:paused]">
                    {/* First loop of partners */}
                    {partners.map((name, idx) => (
                        <span key={`p1-${idx}`} className="text-2xl md:text-3xl font-bold text-slate-300 whitespace-nowrap uppercase tracking-tighter transition-all duration-300 cursor-pointer select-none hover:text-cyan-500 hover:scale-110 hover:drop-shadow-lg">
                            {name}
                        </span>
                    ))}
                    {/* Second loop for seamless infinity scroll */}
                    {partners.map((name, idx) => (
                        <span key={`p2-${idx}`} className="text-2xl md:text-3xl font-bold text-slate-300 whitespace-nowrap uppercase tracking-tighter transition-all duration-300 cursor-pointer select-none hover:text-cyan-500 hover:scale-110 hover:drop-shadow-lg">
                            {name}
                        </span>
                    ))}
                    {/* Third loop for safety on ultra-wide screens */}
                    {partners.map((name, idx) => (
                        <span key={`p3-${idx}`} className="text-2xl md:text-3xl font-bold text-slate-300 whitespace-nowrap uppercase tracking-tighter transition-all duration-300 cursor-pointer select-none hover:text-cyan-500 hover:scale-110 hover:drop-shadow-lg">
                            {name}
                        </span>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default PartnersSection;