export type SkillCategory = 'All' | 'Programming' | 'Web Development' | 'Tools' | 'Creative';

export type SkillLevel = 'Practicing' | 'Learning' | 'Creative Focus';

export interface SkillItem {
  id: string;
  name: string;
  category: Exclude<SkillCategory, 'All'>;
  level: SkillLevel;
  description: string;
  iconKey:
    | 'python'
    | 'javascript'
    | 'html'
    | 'css'
    | 'frontend'
    | 'backend'
    | 'responsive'
    | 'fullstack'
    | 'vscode'
    | 'eclipse'
    | 'git'
    | 'github'
    | 'graphic'
    | 'poster'
    | 'photo'
    | 'video'
    | 'ai';
  /** Optional editable proficiency value (leave undefined to avoid inventing numbers) */
  optionalProficiency?: number;
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  'All',
  'Programming',
  'Web Development',
  'Tools',
  'Creative',
];

export const SKILLS_DATA: SkillItem[] = [
  // Programming
  {
    id: 'python',
    name: 'Python',
    category: 'Programming',
    level: 'Practicing',
    description: 'Core programming logic, scripting, automation fundamentals, and AI assistant experimentation.',
    iconKey: 'python',
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'Programming',
    level: 'Practicing',
    description: 'Interactive web behavior, DOM manipulation, modern ES syntax, and frontend application logic.',
    iconKey: 'javascript',
  },
  {
    id: 'html5',
    name: 'HTML5',
    category: 'Programming',
    level: 'Practicing',
    description: 'Semantic document structure, accessible markup, forms, and SEO-friendly web layouts.',
    iconKey: 'html',
  },
  {
    id: 'css3',
    name: 'CSS3',
    category: 'Programming',
    level: 'Practicing',
    description: 'Modern styling with Flexbox, Grid, responsive breakpoints, transitions, and glassmorphism aesthetics.',
    iconKey: 'css',
  },

  // Web Development
  {
    id: 'frontend-dev',
    name: 'Frontend Development',
    category: 'Web Development',
    level: 'Practicing',
    description: 'Designing clean, interactive user interfaces with attention to typography, spacing, and motion.',
    iconKey: 'frontend',
  },
  {
    id: 'backend-dev',
    name: 'Backend Development',
    category: 'Web Development',
    level: 'Learning',
    description: 'Currently learning server fundamentals, API workflows, and database integration concepts.',
    iconKey: 'backend',
  },
  {
    id: 'responsive-design',
    name: 'Responsive Web Design',
    category: 'Web Development',
    level: 'Practicing',
    description: 'Adapting layouts cleanly across Android, iPhone, tablet, laptop, and widescreen desktop displays.',
    iconKey: 'responsive',
  },
  {
    id: 'fullstack-dev',
    name: 'Full Stack Development',
    category: 'Web Development',
    level: 'Learning',
    description: 'Active career path connecting frontend craft, backend systems, and modern deployment workflows.',
    iconKey: 'fullstack',
  },

  // Tools
  {
    id: 'vscode',
    name: 'Visual Studio Code',
    category: 'Tools',
    level: 'Practicing',
    description: 'Primary code editor for web projects, Python scripts, debugging, and daily development.',
    iconKey: 'vscode',
  },
  {
    id: 'eclipse',
    name: 'Eclipse IDE',
    category: 'Tools',
    level: 'Practicing',
    description: 'Used for coursework, structured programming practice, and academic project environments.',
    iconKey: 'eclipse',
  },
  {
    id: 'git',
    name: 'Git',
    category: 'Tools',
    level: 'Learning',
    description: 'Version control workflows for tracking project changes, commits, and collaborative habits.',
    iconKey: 'git',
  },
  {
    id: 'github',
    name: 'GitHub',
    category: 'Tools',
    level: 'Learning',
    description: 'Repository hosting, project presentation, and static deployment via GitHub Pages.',
    iconKey: 'github',
  },

  // Creative
  {
    id: 'graphic-design',
    name: 'Graphic Design',
    category: 'Creative',
    level: 'Creative Focus',
    description: 'Crafting visual compositions, promotional layouts, social creatives, and digital brand graphics.',
    iconKey: 'graphic',
  },
  {
    id: 'gaming-posters',
    name: 'Gaming Poster Design',
    category: 'Creative',
    level: 'Creative Focus',
    description: 'High-impact cinematic posters featuring dramatic lighting, depth, typography, and color grading.',
    iconKey: 'poster',
  },
  {
    id: 'photo-editing',
    name: 'Photo Editing',
    category: 'Creative',
    level: 'Creative Focus',
    description: 'Cinematic retouching, profile picture enhancements, color grading, and creative compositing.',
    iconKey: 'photo',
  },
  {
    id: 'video-editing',
    name: 'Video Editing',
    category: 'Creative',
    level: 'Creative Focus',
    description: 'Paced cuts, visual transitions, titles, and sound-synced creative video edits.',
    iconKey: 'video',
  },
  {
    id: 'ai-content',
    name: 'AI Content Creation',
    category: 'Creative',
    level: 'Creative Focus',
    description: 'Exploring generative AI image, video, and concept workflows to accelerate creative production.',
    iconKey: 'ai',
  },
];
