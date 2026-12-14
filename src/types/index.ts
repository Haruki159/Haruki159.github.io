export type Level = 'confident' | 'learning';
export type ProjectStatus = 'live' | 'coming-soon';

export interface Skill {
  name: string;
  level: Level;
}

export interface Project {
  title: string;
  desc: string;
  stack: string[];
  link: string;        // временно '#', пока не будут добавлены реальные ссылки
  image: string;
  status: ProjectStatus;
}
