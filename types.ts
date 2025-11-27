export enum Screen {
  WELCOME = 'WELCOME',
  PROFILE = 'PROFILE',
  ABOUT = 'ABOUT'
}

export interface Education {
  degree: string;
  institution: string;
  year: string;
  icon?: string;
}

export interface Skill {
  name: string;
  level?: string;
}

export interface SocialLink {
  platform: 'LinkedIn' | 'GitHub' | 'Twitter';
  url: string;
}

export interface UserProfile {
  name: string;
  profession: string;
  bio: string;
  email: string;
  phone: string;
  location: string;
  avatarUrl: string;
  socials: SocialLink[];
  education: Education[];
  skills: Skill[];
  hobbies: string[];
}