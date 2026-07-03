export interface SafetyTip {
  id: string;
  title: string;
  description: string;
  tips: string[];
}

export interface Helpline {
  id: string;
  name: string;
  number: string;
  description: string;
  category: 'national' | 'intl' | 'cyber' | 'mental';
  country?: string;
}

export interface LegalRight {
  id: string;
  title: string;
  actName?: string;
  description: string;
  keyPoints: string[];
}

export interface SelfDefenseTechnique {
  id: string;
  title: string;
  description: string;
  steps: string[];
  visualTip: string;
}

export interface MythFact {
  id: string;
  myth: string;
  fact: string;
  explanation: string;
}

export interface StatisticItem {
  id: string;
  label: string;
  value: number;
  suffix: string;
  citation: string;
  description: string;
}

export interface ResourceItem {
  id: string;
  title: string;
  type: 'book' | 'article' | 'app' | 'organization' | 'video';
  authorOrProvider: string;
  link: string;
  description: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}
