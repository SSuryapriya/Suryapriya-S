/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Skill {
  name: string;
  category: 'Languages' | 'Databases' | 'Analysis' | 'Visualization' | 'ML & AI' | 'Tools' | 'Python Libraries';
  level: number; // 0 to 100 for visual bars
  description: string;
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: 'Machine Learning' | 'Web Development' | 'Data Visualization';
  description: string;
  bullets: string[];
  techStack: string[];
  metrics?: { label: string; value: string }[];
}

export interface Certificate {
  name: string;
  issuer: string;
  date: string;
  description: string;
}

export interface TimelineEvent {
  year: string;
  title: string;
  subtitle: string;
  description: string;
  type: 'education' | 'experience' | 'milestone';
}
