import type { ReactNode, FC, SVGProps } from 'react';

export interface Skill {
  name: string;
  // FIX: Changed from ReactNode to a functional component type to avoid JSX in .ts files.
  icon: FC<SVGProps<SVGSVGElement>>;
}

export interface SkillCategory {
  title: string;
  skills: Skill[];
}

export interface Project {
  title: string;
  description: string;
  imageUrl: string;
  tags: string[];
  githubUrl?: string;
}

export interface TimelineEvent {
  title: string;
  institution: string;
  period: string;
  description: string;
  grade?: string;
}

export interface Certification {
  name: string;
  issuer: string;
  period: string;
  skills: string[];
}

export interface Achievement {
  icon: string;
  title: string;
  issuer: string;
  postUrl?: string;
  postContent?: string[];
}