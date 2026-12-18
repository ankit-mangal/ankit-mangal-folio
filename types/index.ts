export interface Profile {
  name: string;
  role: string;
  headline: string;
  intro: string;
  /** ISO date of first full-time role; drives the years-of-experience figure. */
  careerStart: string;
  availability: string;
  location: string;
  address: { locality: string; region: string; country: string };
  timezone: string;
  responseTime: string;
  email: string;
  github: string;
  linkedin: string;
  resumeUrl: string;
}

export interface CaseStudy {
  slug: string;
  title: string;
  client: string;
  summary: string;
  role: string;
  outcomes: { value: string; label: string }[];
  stack: string[];
  url?: string;
}

export interface Service {
  title: string;
  description: string;
}

export interface Role {
  company: string;
  companyUrl?: string;
  position: string;
  start: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
}

export interface SideProject {
  name: string;
  description: string;
  stack: string[];
  url: string;
}

export interface ToolkitGroup {
  label: string;
  items: string[];
}

export interface Education {
  degree: string;
  institution: string;
  period: string;
  certifications: string[];
}