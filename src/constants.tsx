
import React from 'react';
import { NavItem, MetricData } from './types';
import { Shield, Globe, Activity, Server, Lock, Zap, Search, LayoutGrid, FileCheck, LifeBuoy, Phone, Globe2, Mail, Cloud, BookOpen, UserCheck, Database, Rocket, Heart, Briefcase, Target } from 'lucide-react';

export const APP_NAME = "NoFLaY Networks";

// URLs simulées pour la redirection
export const EXTERNAL_LINKS = {
  LOGIN: 'https://portal.noflay.sn/login',
  REGISTER: 'https://portal.noflay.sn/register',
  SUPPORT: 'https://support.noflay.sn',
  STATUS: 'https://status.noflay.sn'
};

export const NAV_ITEMS: NavItem[] = [
  { 
    label: 'Produits',
    children: [
      { 
        label: 'Domaines .sn', 
        href: '#hero', // Reste en haut pour la recherche
        description: "Enregistrement et gestion accréditée.",
        icon: <Globe2 className="w-5 h-5" />
      },
      { 
        label: 'xDNS Resolver', 
        href: '#xdns',
        description: "DNS Anycast ultra-rapide et sécurisé.",
        icon: <Server className="w-5 h-5" />
      },
      { 
        label: 'Certificats SSL', 
        href: '#solutions',
        description: "Chiffrement et validation d'identité.",
        icon: <Lock className="w-5 h-5" />
      },
      { 
        label: 'WAF & Anti-Bot', 
        href: '#solutions',
        description: "Protection des applications web.",
        icon: <Shield className="w-5 h-5" />
      },
      { 
        label: 'Email Security', 
        href: '#solutions',
        description: "Filtrage anti-phishing et spam.",
        icon: <Mail className="w-5 h-5" />
      },
    ]
  },
  { 
    label: 'Solutions',
    children: [
      { 
        label: 'Protection DDoS', 
        href: '#solutions',
        description: "Mitigation des attaques volumétriques.",
        icon: <Shield className="w-5 h-5" />
      },
      { 
        label: 'SOC / NOC', 
        href: '#soc', 
        description: "Surveillance et intervention 24/7.",
        icon: <LayoutGrid className="w-5 h-5" />
      },
      { 
        label: 'Surface d\'Attaque', 
        href: '#asm',
        description: "Cartographie des vulnérabilités exposées.",
        icon: <Search className="w-5 h-5" />
      },
      { 
        label: 'Cloud Security', 
        href: '#solutions',
        description: "Sécurisation hybride et multi-cloud.",
        icon: <Cloud className="w-5 h-5" />
      },
      { 
        label: 'Conformité', 
        href: '#contact',
        description: "ISO 27001, PCI-DSS et RGPD.",
        icon: <FileCheck className="w-5 h-5" />
      },
    ]
  },
  { 
    label: 'Services',
    children: [
      { 
        label: 'Audit de Sécurité', 
        href: '#watchpro',
        description: "Pentests et tests d'intrusion.",
        icon: <Database className="w-5 h-5" />
      },
      { 
        label: 'Réponse Incidents', 
        href: '#watchpro',
        description: "Equipe d'intervention rapide (CSIRT).",
        icon: <Zap className="w-5 h-5" />
      },
      { 
        label: 'Formation', 
        href: '#contact',
        description: "Sensibilisation cyber pour équipes.",
        icon: <BookOpen className="w-5 h-5" />
      },
      { 
        label: 'vCISO', 
        href: '#contact',
        description: "Direction sécurité externalisée.",
        icon: <UserCheck className="w-5 h-5" />
      },
    ]
  },
  { 
    label: 'À Propos',
    href: '#about'
  },
  { 
    label: 'Support', 
    href: '#contact'
  },
];

export const MOCK_TRAFFIC_DATA: MetricData[] = [
  { name: '00:00', traffic: 4000, threats: 240 },
  { name: '04:00', traffic: 3000, threats: 139 },
  { name: '08:00', traffic: 9000, threats: 980 },
  { name: '12:00', traffic: 12000, threats: 390 },
  { name: '16:00', traffic: 14000, threats: 480 },
  { name: '20:00', traffic: 10000, threats: 300 },
  { name: '23:59', traffic: 6000, threats: 200 },
];

export const ASM_FEATURES = [
  {
    title: "Découverte Continue",
    description: "Scan automatisé 24/7 pour identifier les actifs fantômes (Shadow IT).",
    icon: <Globe className="w-8 h-8 text-cyan-600" />
  },
  {
    title: "Analyse de Vulnérabilité",
    description: "Détection proactive des CVEs avant qu'elles ne soient exploitées.",
    icon: <Shield className="w-8 h-8 text-blue-600" />
  },
  {
    title: "Score de Risque Dynamique",
    description: "Priorisation des menaces basée sur le contexte métier réel.",
    icon: <Activity className="w-8 h-8 text-indigo-600" />
  }
];
