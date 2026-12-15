export type DisciplineCategory =
  | 'Geospatial & AI'
  | 'Blockchain & Web3'
  | 'Spatial & 3D AI'
  | 'Full-Stack & Cloud'
  | 'Brand & UI/UX';

export type VisualWorldKind =
  | 'suparco-geo'
  | 'chaintrace-web3'
  | 'reliefchain-aid'
  | 'neuroguide-xr'
  | 'bipop-bio'
  | 'archigen-cad';

export interface ProjectMetric {
  value: string;
  label: string;
  context?: string;
}

export interface ProjectScreenshot {
  src: string;
  caption: string;
  kind: 'product' | 'dashboard' | 'architecture';
}

export interface ArchitectureStage {
  stage: string;
  title: string;
  detail: string;
  badge: string;
}

export interface FlagshipSystem {
  slug: string;
  index: string;
  title: string;
  subtitle: string;
  category: DisciplineCategory;
  year: string;
  context: string;
  role: string;
  status: string;
  accent: string;
  visualKind: VisualWorldKind;
  summary: string;
  heroStatement: string;
  problem: string;
  solution: string;
  challenges: string[];
  results: ProjectMetric[];
  techStack: string[];
  architecture: ArchitectureStage[];
  screenshots: ProjectScreenshot[];
  githubUrl?: string;
  liveUrl?: string;
}

export interface ArchiveWork {
  id: string;
  title: string;
  year: string;
  category: DisciplineCategory;
  context: string;
  summary: string;
  outcome: string;
  stack: string[];
  image: string;
}

export interface GraphicPlate {
  id: string;
  title: string;
  category: 'Logo Identity' | 'Campaign & Print' | 'UI/UX System';
  description: string;
  src: string;
  tools: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  location: string;
  period: string;
  badge: string;
  summary: string;
  highlights: string[];
}

export interface CapabilityPillar {
  code: string;
  title: string;
  thesis: string;
  skills: string[];
}
