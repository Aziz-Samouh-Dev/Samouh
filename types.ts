
export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  description?: string;
  type: 'work' | 'education';
}

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  technologies: string[];
  image?: string;
  gallery?: string[];
  link?: string;
  repoLink?: string;
  challenges?: string;
  solution?: string;
  features?: string[];
}

export interface SkillCategory {
  name: string;
  skills: string[];
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  readTime: string;
  category: string;
  image: string;
  author: string;
  authorImage: string;
}