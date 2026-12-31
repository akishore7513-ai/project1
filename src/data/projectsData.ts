export interface ProjectGallerySlide {
  id: string;
  label: string;
  caption: string;
  /** Leave empty to display a designed procedural visual frame until real images are uploaded */
  imageUrl?: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  name: string;
  fullTitle: string;
  category: string;
  status: 'Concept / In Progress' | 'Active Portfolio' | 'In Development';
  accent: 'gold' | 'cyan';
  description: string;
  longDescription: string;
  challenge: string;
  solution: string;
  technologies: string[];
  /** Optional real image URL in public/images/ (e.g., './images/fitbuddy-cover.webp') */
  thumbnailUrl?: string;
  /** Only populate with real, live URLs — buttons are hidden automatically when empty */
  liveDemoUrl?: string;
  githubUrl?: string;
  gallery: ProjectGallerySlide[];
}

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'fitbuddy',
    index: '01',
    name: 'FITBUDDY',
    fullTitle: 'FitBuddy – AI Fitness Plan Generator Using Gemini Models',
    category: 'AI / Web Development',
    status: 'In Development',
    accent: 'gold',
    description:
      'An AI-powered fitness plan generation project designed to generate personalized fitness suggestions using Gemini models.',
    longDescription:
      'FitBuddy explores how modern generative AI models can simplify personal fitness planning. By taking user goals, preferences, and routine constraints, the project aims to organize structured workout and wellness suggestions inside a clean web interface.',
    challenge:
      'Generic workout charts rarely account for individual schedules, beginner comfort levels, or realistic progression, making them hard to follow consistently.',
    solution:
      'Designing a prompt-structured workflow powered by Gemini models that turns simple user inputs into readable, goal-focused fitness plans with clear day-by-day formatting.',
    technologies: ['Gemini Models', 'Artificial Intelligence', 'Web Development', 'JavaScript', 'UI Design'],
    gallery: [
      {
        id: 'fb-1',
        label: 'System Concept',
        caption: 'Input flow & goal profiling placeholder — replace with real UI screenshot.',
      },
      {
        id: 'fb-2',
        label: 'AI Plan Output',
        caption: 'Gemini-generated structured plan preview placeholder.',
      },
      {
        id: 'fb-3',
        label: 'Responsive View',
        caption: 'Mobile-friendly routine layout placeholder.',
      },
    ],
  },
  {
    id: 'comic-craft',
    index: '02',
    name: 'COMIC CRAFT',
    fullTitle: 'AI Comic Story Creator Using Gemini Models',
    category: 'Artificial Intelligence / Creative Development',
    status: 'In Development',
    accent: 'cyan',
    description:
      'An AI-based creative project designed to generate comic stories and creative content using Gemini models.',
    longDescription:
      'Comic Craft brings storytelling and AI together. The project explores generating character ideas, panel-by-panel scripts, dialogue, and scene concepts with Gemini models to help creators prototype comic narratives faster.',
    challenge:
      'Going from a rough story idea to structured comic panels with consistent pacing, tone, and dialogue can be time-consuming during early creative drafts.',
    solution:
      'Structuring Gemini prompts around story arcs, panel descriptions, and character cues so creators can iterate rapidly on scripts and visual direction.',
    technologies: ['Gemini Models', 'Creative AI', 'Storyboarding', 'Prompt Design', 'Web Interface'],
    gallery: [
      {
        id: 'cc-1',
        label: 'Story Ideation',
        caption: 'Theme & character prompt builder placeholder — replace with real screenshot.',
      },
      {
        id: 'cc-2',
        label: 'Panel Breakdown',
        caption: 'Scene-by-scene comic script output placeholder.',
      },
      {
        id: 'cc-3',
        label: 'Creative Export',
        caption: 'Formatted narrative card preview placeholder.',
      },
    ],
  },
  {
    id: 'kishore-ai',
    index: '03',
    name: 'KISHORE AI',
    fullTitle: 'KISHORE AI – Personal AI Assistant',
    category: 'Python / Artificial Intelligence',
    status: 'Concept / In Progress',
    accent: 'gold',
    description:
      'A personal AI assistant project concept with voice interaction, text chat and Tamil and English language support.',
    longDescription:
      'KISHORE AI is a personal assistant concept exploring natural, bilingual interaction. Built with a focus on Python and AI experimentation, the goal is to support both voice and text interaction across Tamil and English.',
    challenge:
      'Many beginner assistant prototypes only handle rigid English text commands, overlooking bilingual comfort and natural everyday phrasing.',
    solution:
      'Structuring a modular assistant architecture centered on Python that separates input handling (voice/text), bilingual Tamil & English understanding, and response generation.',
    technologies: ['Python', 'Artificial Intelligence', 'Voice Interaction', 'Text Chat', 'Tamil & English'],
    gallery: [
      {
        id: 'ka-1',
        label: 'Assistant Architecture',
        caption: 'Voice & text bilingual interaction diagram placeholder.',
      },
      {
        id: 'ka-2',
        label: 'Tamil & English Flow',
        caption: 'Multilingual conversation concept placeholder.',
      },
      {
        id: 'ka-3',
        label: 'Python Core',
        caption: 'Modular command & AI workflow placeholder.',
      },
    ],
  },
  {
    id: 'ak-design-studio',
    index: '04',
    name: 'AK DESIGN STUDIO',
    fullTitle: 'Creative Design Portfolio',
    category: 'Graphic Design',
    status: 'Active Portfolio',
    accent: 'cyan',
    description:
      'A collection of gaming posters, cinematic edits, promotional graphics and creative digital designs.',
    longDescription:
      'AK Design Studio is A. Kishore’s creative brand showcasing gaming posters, promotional campaigns, social media creatives, and cinematic photo manipulations built with bold lighting, depth, and typography.',
    challenge:
      'Capturing attention in fast-scrolling social feeds requires strong visual hierarchy, cohesive color grading, and memorable composition.',
    solution:
      'Combining dramatic dark-theme contrast, metallic accents, layered depth, and clean editorial typography across every poster and visual edit.',
    technologies: ['Graphic Design', 'Gaming Posters', 'Photo Editing', 'Typography', 'Color Grading'],
    gallery: [
      {
        id: 'ak-1',
        label: 'Gaming Posters',
        caption: 'Replace with real poster exports in public/images/.',
      },
      {
        id: 'ak-2',
        label: 'Promotional Graphics',
        caption: 'Replace with business & event creative designs.',
      },
      {
        id: 'ak-3',
        label: 'Cinematic Edits',
        caption: 'Replace with before/after photo & profile edits.',
      },
    ],
  },
];
