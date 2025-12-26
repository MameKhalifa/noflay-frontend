import { ReactNode } from 'react';

export interface NavItem {
  label: string;
  href?: string;
  description?: string; // Nouveau champ pour le sous-menu enrichi
  icon?: ReactNode;     // Nouveau champ pour l'icône du menu
  children?: NavItem[];
}

export interface Feature {
  title: string;
  description: string;
  icon: ReactNode;
}

export interface MetricData {
  name: string;
  traffic: number;
  threats: number;
}

export enum SecurityLevel {
  LOW = 'Low',
  MEDIUM = 'Medium',
  HIGH = 'High',
  CRITICAL = 'Critical'
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}