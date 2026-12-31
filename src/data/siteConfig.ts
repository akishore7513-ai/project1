export interface SiteConfig {
  ownerName: string;
  brandName: string;
  tagline: string;
  heroGreeting: string;
  heroRoles: string[];
  heroDescription: string;
  aboutHeading: string;
  aboutParagraphs: string[];
  careerObjective: string;
  education: {
    degree: string;
    shortDegree: string;
    institution: string;
    status: string;
    yearLabel: string;
    relevantSubjects: string[];
    learningGoals: string[];
    achievementsPlaceholder: string[];
  };
  interests: string[];
  profileImageUrl: string; // Empty string displays a designed portrait placeholder
  showreelVideoUrl: string; // Empty string displays a designed widescreen placeholder
  showreelPosterUrl: string;
  resumePdfUrl: string; // Set to './resume/A_Kishore_Resume.pdf' after uploading PDF
  formEndpoint: string; // Set your Formspree / Web3Forms endpoint here
  locationLabel: string;
  availabilityLabel: string;
}

export const SITE_CONFIG: SiteConfig = {
  ownerName: 'A. KISHORE',
  brandName: 'AK DESIGN STUDIO',
  tagline: 'CREATIVITY | DEVELOPMENT | TECHNOLOGY | AI',
  heroGreeting: "HELLO, I'M",
  heroRoles: [
    'CREATIVE DESIGNER',
    'ASPIRING FULL STACK DEVELOPER',
    'AI ENTHUSIAST',
  ],
  heroDescription:
    'I am a passionate BCA student exploring web development, graphic design, artificial intelligence and modern technologies. I enjoy transforming creative ideas into meaningful digital experiences.',
  aboutHeading: 'BEHIND THE DIGITAL CREATION',
  aboutParagraphs: [
    'Hello! I am A. Kishore, pursuing Bachelor of Computer Applications at Lakshmi Bangaru Arts & Science College.',
    'I am interested in technology, creativity, web development, artificial intelligence and digital design.',
    'My goal is to become a Full Stack Developer and build useful digital products while continuously improving my technical and creative abilities.',
  ],
  careerObjective:
    'To become a skilled Full Stack Developer, develop innovative digital products, explore artificial intelligence and create professional digital experiences combining creativity and technology.',
  education: {
    degree: 'Bachelor of Computer Applications (BCA)',
    shortDegree: 'BCA (Undergraduate)',
    institution: 'Lakshmi Bangaru Arts & Science College',
    status: 'Undergraduate Student',
    yearLabel: 'Current — Add graduation year when ready',
    relevantSubjects: [
      'Programming Fundamentals & Python',
      'Web Technologies (HTML, CSS, JavaScript)',
      'Database Management Concepts',
      'Data Structures & Problem Solving',
      'Software Engineering Basics',
      'Computer Applications & Digital Logic',
    ],
    learningGoals: [
      'Full Stack Web Development (Frontend + Backend + Databases)',
      'Modern TypeScript & React Architecture',
      'Applied AI & Gemini Model Workflows',
      'Machine Learning Foundations',
      'Production UI/UX & Motion Engineering',
    ],
    achievementsPlaceholder: [
      'Editable placeholder — Add academic milestones, certifications, or hackathon highlights here.',
      'Editable placeholder — Add college project recognitions or workshops attended here.',
    ],
  },
  interests: [
    'Full Stack Development',
    'Graphic & Poster Design',
    'Artificial Intelligence',
    'Creative Technology',
    'Cinematic Visual Editing',
    'Digital Product Design',
  ],
  // Replace with './images/profile.webp' when your real portrait is added to public/images/
  profileImageUrl: '',
  // Replace with './videos/showreel.mp4' when your showreel video is added to public/videos/
  showreelVideoUrl: '',
  showreelPosterUrl: '',
  // Replace with './resume/A_Kishore_Resume.pdf' after placing your real PDF in public/resume/
  resumePdfUrl: '',
  // Replace with your real Formspree endpoint (e.g. 'https://formspree.io/f/yourFormId')
  // Never store private API keys in frontend source code.
  formEndpoint: '',
  locationLabel: 'Tamil Nadu, India',
  availabilityLabel: 'Open to Internships, Collaborations & Freelance Design',
};

export interface JourneyMilestone {
  id: string;
  phase: string;
  category: 'Learning' | 'Personal Project' | 'Creative Practice';
  title: string;
  description: string;
  tags: string[];
}

export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    id: 'python-programming',
    phase: 'Foundation',
    category: 'Learning',
    title: 'Python Programming',
    description:
      'Building programming fundamentals in Python including scripting, problem solving, logic design, and exploring AI assistant concepts.',
    tags: ['Python', 'Problem Solving', 'Core Logic'],
  },
  {
    id: 'web-dev-practice',
    phase: 'Practice',
    category: 'Learning',
    title: 'Web Development Practice',
    description:
      'Hands-on practice with semantic HTML5, modern CSS3, responsive layouts, and interactive JavaScript interfaces.',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design'],
  },
  {
    id: 'fullstack-learning',
    phase: 'Ongoing',
    category: 'Learning',
    title: 'Full Stack Development Learning',
    description:
      'Progressively expanding from frontend UI architecture toward backend APIs, databases, and complete web applications.',
    tags: ['Frontend', 'Backend (Learning)', 'Full Stack (Learning)'],
  },
  {
    id: 'ai-exploration',
    phase: 'Exploration',
    category: 'Learning',
    title: 'AI Exploration',
    description:
      'Experimenting with generative AI tools and Gemini models to build creative workflows, assistants, and intelligent web concepts.',
    tags: ['Gemini Models', 'Prompt Design', 'AI Workflows'],
  },
  {
    id: 'ml-exploration',
    phase: 'Exploration',
    category: 'Learning',
    title: 'Machine Learning Exploration',
    description:
      'Exploring introductory machine learning concepts and how intelligent systems integrate with everyday software products.',
    tags: ['Machine Learning', 'AI Foundations'],
  },
  {
    id: 'graphic-design-projects',
    phase: 'Creative Work',
    category: 'Creative Practice',
    title: 'Graphic Design Projects',
    description:
      'Creating gaming posters, promotional visuals, social media creatives, and cinematic photo edits under AK Design Studio.',
    tags: ['Gaming Posters', 'Branding', 'Photo & Video Editing'],
  },
  {
    id: 'personal-projects',
    phase: 'Building',
    category: 'Personal Project',
    title: 'Personal Project Development',
    description:
      'Developing independent portfolio concepts including FitBuddy, Comic Craft, and KISHORE AI to combine creativity with code.',
    tags: ['FitBuddy', 'Comic Craft', 'KISHORE AI'],
  },
];

export interface ManifestoChapter {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  durationLabel: string;
  statement: string;
  accent: 'gold' | 'cyan';
}

export const MANIFESTO_CHAPTERS: ManifestoChapter[] = [
  {
    id: 'creativity',
    index: '01',
    title: 'Design With Emotion',
    subtitle: 'Visual Direction & Identity',
    durationLabel: '00:00 — 00:20',
    statement:
      'Every pixel, light sweep, and typographic proportion should communicate clarity, character, and intent before a single word is read.',
    accent: 'gold',
  },
  {
    id: 'engineering',
    index: '02',
    title: 'Build With Discipline',
    subtitle: 'Clean Frontend & Systems',
    durationLabel: '00:20 — 00:40',
    statement:
      'Modern web engineering brings concepts to life — combining modular architecture, responsive craft, and smooth interaction.',
    accent: 'cyan',
  },
  {
    id: 'intelligence',
    index: '03',
    title: 'Amplify With AI',
    subtitle: 'Next-Gen Creative Workflows',
    durationLabel: '00:40 — 01:00',
    statement:
      'Artificial intelligence expands what a solo creator can prototype — turning ambitious ideas into functional, human-centered experiences.',
    accent: 'gold',
  },
];
