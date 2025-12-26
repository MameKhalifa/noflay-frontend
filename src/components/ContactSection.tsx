
import React from 'react';
import { Mail, Phone, MapPin, ArrowRight, MessageSquare } from 'lucide-react';

interface ContactSectionProps {
  onNavigate?: (page: string) => void;
}

const ContactSection: React.FC<ContactSectionProps> = ({ onNavigate }) => {
  const handleConsultationClick = () => {
    if (onNavigate) {
      onNavigate('demo');
    }
  };

  return (
    <section id="contact" className="py-16 bg-navy-900 relative border-t border-white/5 overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">

        {/* Header Centered */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="reveal delay-100 text-4xl md:text-5xl font-bold mb-6 text-white tracking-tight">
            Prêt à sécuriser votre <br /> <span className="text-cyan-400">infrastructure ?</span>
          </h2>
          <p className="reveal delay-200 text-slate-400 text-lg leading-relaxed">
            Nos experts SOC/NOC sont disponibles 24/7 pour auditer vos systèmes et répondre à vos incidents critiques.
          </p>
        </div>

        {/* Contact Cards Grid */}
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {/* Card 1 */}
          <div className="reveal delay-300 bg-white/5 border border-white/10 rounded-2xl p-8 text-center hover:bg-white/10 transition-colors group">
            <div className="w-16 h-16 mx-auto bg-cyan-500/10 rounded-full flex items-center justify-center text-cyan-400 mb-6 group-hover:scale-110 transition-transform">
              <Phone className="w-7 h-7" />
            </div>
            <h4 className="text-white font-bold text-xl mb-2">Par Téléphone</h4>
            <p className="text-slate-400 text-sm mb-6">Ligne directe pour les urgences SOC</p>
            <a href="tel:+221338000000" className="text-xl font-bold text-white hover:text-cyan-400 transition-colors">
              +221 33 800 00 00
            </a>
          </div>

          {/* Card 2 */}
          <div className="reveal delay-400 bg-white/5 border border-white/10 rounded-2xl p-8 text-center hover:bg-white/10 transition-colors group relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-500 to-blue-600"></div>
            <div className="w-16 h-16 mx-auto bg-blue-500/10 rounded-full flex items-center justify-center text-blue-400 mb-6 group-hover:scale-110 transition-transform">
              <Mail className="w-7 h-7" />
            </div>
            <h4 className="text-white font-bold text-xl mb-2">Par Email</h4>
            <p className="text-slate-400 text-sm mb-6">Réponse garantie sous 15 minutes</p>
            <a href="mailto:contact@noflay.sn" className="text-xl font-bold text-white hover:text-cyan-400 transition-colors">
              contact@noflaynetworks.com
            </a>
          </div>

          {/* Card 3 */}
          <div className="reveal delay-500 bg-white/5 border border-white/10 rounded-2xl p-8 text-center hover:bg-white/10 transition-colors group">
            <div className="w-16 h-16 mx-auto bg-purple-500/10 rounded-full flex items-center justify-center text-purple-400 mb-6 group-hover:scale-110 transition-transform">
              <MapPin className="w-7 h-7" />
            </div>
            <h4 className="text-white font-bold text-xl mb-2">Nos Bureaux</h4>
            <p className="text-slate-400 text-sm mb-6">Venez rencontrer nos experts</p>
            <div className="text-lg font-medium text-white">
              12 Avenue de la République<br />Dakar, Sénégal
            </div>
          </div>
        </div>

        {/* CTA Button */}
        <div className="reveal delay-500 text-center mt-10">
          <button
            onClick={handleConsultationClick}
            className="px-10 py-5 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white rounded-full font-bold text-lg transition-all shadow-lg shadow-cyan-900/50 inline-flex items-center gap-3 group hover:shadow-cyan-500/25"
          >
            <MessageSquare className="w-5 h-5" />
            Programmer une consultation gratuite
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

      </div>
    </section>
  );
};

export default ContactSection;
