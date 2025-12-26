import React from 'react';
import { Network, Twitter, Linkedin, Facebook, MapPin, Mail, Phone, ShieldCheck, CheckCircle, Globe2, Lock, FileCheck, Server } from 'lucide-react';
import { APP_NAME } from '../constants';

const Footer: React.FC = () => {
  return (
    <>
      {/* Creative Decorative Line Above Footer */}
      <div className="relative h-[8px] w-full overflow-hidden">
        {/* Animated gradient background */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-cyan-500 via-blue-500 to-violet-500"
          style={{
            backgroundSize: '200% 100%',
            animation: 'gradientSlide 3s ease infinite'
          }}
        />
        {/* Center glow effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent" />
        {/* Shimmer effect */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
          style={{
            backgroundSize: '50% 100%',
            animation: 'shimmer 2s ease-in-out infinite'
          }}
        />
        <style>{`
          @keyframes gradientSlide {
            0%, 100% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
          }
          @keyframes shimmer {
            0% { transform: translateX(-100%); }
            100% { transform: translateX(200%); }
          }
        `}</style>
      </div>

      <footer className="bg-navy-900 border-t border-slate-800 text-slate-400 font-sans">

        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 pt-16 pb-8">

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">

            {/* Brand Column (Larger) */}
            <div className="lg:col-span-2 space-y-8">
              <div className="flex items-center gap-3 font-bold text-2xl text-white">
                <div className="w-10 h-10 bg-gradient-to-br from-cyan-600 to-blue-700 rounded-lg flex items-center justify-center shadow-lg border border-white/10">
                  <Network className="text-white w-6 h-6" />
                </div>
                <span>NOFLAY<span className="font-light text-cyan-400">Networks</span></span>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
                Partenaire de confiance pour la résilience numérique en Afrique de l'Ouest. Nous combinons expertise locale et standards internationaux pour sécuriser vos actifs critiques.
              </p>

              <div className="flex flex-wrap gap-3">
                <div className="group flex items-center gap-2 px-3 py-2 rounded-lg bg-white/5 border border-white/10 hover:border-cyan-500/50 transition-colors">
                  <ShieldCheck className="w-4 h-4 text-cyan-500" />
                  <span className="text-xs font-semibold text-slate-200">ISO 27001 Certified</span>
                </div>
                <div className="group flex items-center gap-2 px-3 py-2 rounded-lg bg-white/5 border border-white/10 hover:border-cyan-500/50 transition-colors">
                  <FileCheck className="w-4 h-4 text-cyan-500" />
                  <span className="text-xs font-semibold text-slate-200">GDPR Compliant</span>
                </div>
              </div>
            </div>

            {/* Links Columns */}
            <div>
              <h4 className="text-white font-bold mb-6 text-xs uppercase tracking-widest text-cyan-500">Solutions</h4>
              <ul className="space-y-4 text-sm font-medium">
                <li><a href="#" className="hover:text-cyan-400 transition-colors block py-1">Protection DNS</a></li>
                <li><a href="#" className="hover:text-cyan-400 transition-colors block py-1">Managed SOC/NOC</a></li>
                <li><a href="#" className="hover:text-cyan-400 transition-colors block py-1">Attack Surface Management</a></li>
                <li><a href="#" className="hover:text-cyan-400 transition-colors block py-1">Cloud Security</a></li>
                <li><a href="#" className="hover:text-cyan-400 transition-colors block py-1">Threat Intelligence</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-6 text-xs uppercase tracking-widest text-cyan-500">Entreprise</h4>
              <ul className="space-y-4 text-sm font-medium">
                <li><a href="#" className="hover:text-cyan-400 transition-colors block py-1">À Propos</a></li>
                <li><a href="#" className="hover:text-cyan-400 transition-colors block py-1">Carrières <span className="ml-2 px-1.5 py-0.5 text-[10px] bg-cyan-900 text-cyan-300 rounded-full border border-cyan-700">Recrutement</span></a></li>
                <li><a href="#" className="hover:text-cyan-400 transition-colors block py-1">Conformité</a></li>
                <li><a href="#" className="hover:text-cyan-400 transition-colors block py-1">Partenaires</a></li>
                <li><a href="#" className="hover:text-cyan-400 transition-colors block py-1">Presse & Media</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-6 text-xs uppercase tracking-widest text-cyan-500">Contact</h4>
              <ul className="space-y-4 text-sm">
                <li className="flex items-start gap-3 group">
                  <MapPin className="w-5 h-5 text-slate-500 group-hover:text-cyan-400 transition-colors mt-0.5" />
                  <span className="group-hover:text-slate-200 transition-colors">12 Avenue de la République,<br />Dakar, Sénégal</span>
                </li>
                <li className="flex items-center gap-3 group">
                  <Phone className="w-5 h-5 text-slate-500 group-hover:text-cyan-400 transition-colors" />
                  <a href="tel:+221330000000" className="group-hover:text-white transition-colors font-medium">+221 33 800 00 00</a>
                </li>
                <li className="flex items-center gap-3 group">
                  <Mail className="w-5 h-5 text-slate-500 group-hover:text-cyan-400 transition-colors" />
                  <a href="mailto:contact@noflay.sn" className="group-hover:text-white transition-colors font-medium">contact@noflay.sn</a>
                </li>
              </ul>

              <div className="mt-8 flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-400 hover:bg-cyan-600 hover:text-white hover:border-cyan-500 transition-all"><Twitter className="w-4 h-4" /></a>
                <a href="#" className="w-10 h-10 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-400 hover:bg-blue-700 hover:text-white hover:border-blue-600 transition-all"><Linkedin className="w-4 h-4" /></a>
                <a href="#" className="w-10 h-10 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-400 hover:bg-blue-600 hover:text-white hover:border-blue-500 transition-all"><Facebook className="w-4 h-4" /></a>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-slate-500">
            <p>&copy; {new Date().getFullYear()} NOFLAY Networks SAS. Tous droits réservés.</p>
            <div className="flex gap-8 mt-4 md:mt-0">
              <a href="#" className="hover:text-white transition-colors">Politique de confidentialité</a>
              <a href="#" className="hover:text-white transition-colors">Conditions d'utilisation (CGU)</a>
              <a href="#" className="hover:text-white transition-colors">SLA & Support</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;