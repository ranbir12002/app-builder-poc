export interface StoreConfig {
  name: string;
  description: string;
  tagline: string;
  primaryColor: string;
  accentColor: string;
  logoInitial: string;
  logoUrl?: string;
  categories: string[];
  deviceColor: 'black' | 'silver' | 'gold' | 'midnight';
  theme: 'modern' | 'vibrant' | 'nature' | 'classic';
}

export type DemoFlowStep = 'intro' | 'step-name' | 'step-desc' | 'building' | 'preview';

export interface AIResponse {
  tagline: string;
  short_description: string;
  suggested_primary_color: string;
  suggested_accent_color: string;
  product_categories: string[];
}