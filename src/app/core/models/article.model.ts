export type Category = 'AI' | 'Security' | 'Data' | 'AI Tools' | 'News';

export interface Author {
  slug: string;
  name: string;
  role: string;
  bio: string;
}

export interface Article {
  slug: string;
  title: string;
  dek: string;
  category: Category;
  author: Author;
  date: string;       // ISO date
  readMins: number;
  figure: string;      // placeholder label, e.g. "FIG. 01"
  body: string[];      // paragraphs
  pullQuote?: string;
  featured?: boolean;
}

export const CATEGORIES: { key: Category; slug: string; label: string; description: string }[] = [
  { key: 'AI', slug: 'artificial-intelligence', label: 'Artificial Intelligence', description: 'Models, agents, and the systems built around them.' },
  { key: 'Security', slug: 'cyber-security', label: 'Cyber Security', description: 'Threats, defenses, and the architecture in between.' },
  { key: 'Data', slug: 'data-science', label: 'Data Science', description: 'Pipelines, modeling, and the discipline of clean data.' },
  { key: 'AI Tools', slug: 'ai-tools', label: 'AI Tools', description: "Hands-on comparisons of what's actually worth using." },
  { key: 'News', slug: 'news', label: 'News', description: 'Short dispatches on what moved this week.' },
];
