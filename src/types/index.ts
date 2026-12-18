export interface NavLink {
  label: string;
  href: string;
}

export type TabId = 'skills' | 'experience' | 'education';

export interface TabDefinition {
  id: TabId;
  label: string;
}

export interface SkillItem {
  title: string;
  description: string;
}

export interface WorkExperienceItem {
  period: string;
  role: string;
  description: string;
}

export interface EducationItem {
  period: string;
  institution: string;
  program: string;
  cgpa?: string;
}

export interface ServiceItem {
  icon: string;
  title: string;
  description: string;
}

export interface ProjectItem {
  image: string;
  title: string;
  description: string;
  link: string;
}

export interface SocialLink {
  icon: string;
  href: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

export interface ProjectDetail extends ProjectItem {
  id: string;
  longDescription: string;
  techStack: string[];
}