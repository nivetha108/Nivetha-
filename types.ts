
export interface Skill {
  name: string;
  category: 'Programming' | 'Database' | 'Web' | 'Tools' | 'Soft Skills';
  icon?: string;
}

export interface Education {
  degree: string;
  institution: string;
  location: string;
  period: string;
  score: string;
}

export interface Certification {
  title: string;
  provider: string;
}

export interface Achievement {
  title: string;
  description: string;
}

export interface Message {
  role: 'user' | 'assistant';
  content: string;
}
