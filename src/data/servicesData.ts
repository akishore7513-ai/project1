export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  description: string;
  features: string[];
  accent: 'gold' | 'cyan';
  iconKey: 'palette' | 'code' | 'film' | 'sparkles';
  enquiryMessage: string;
}

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'graphic-design',
    number: '01',
    title: 'Graphic Design',
    shortTitle: 'GRAPHIC DESIGN',
    description:
      'Striking visual communication crafted for gamers, creators, and growing brands that want to stand out.',
    features: [
      'Gaming Posters',
      'Promotional Posters',
      'Business Posters',
      'Social Media Creatives',
    ],
    accent: 'gold',
    iconKey: 'palette',
    enquiryMessage:
      'Hi Kishore (AK Design Studio), I would like to enquire about your Graphic Design service (posters / social media creatives).',
  },
  {
    id: 'web-development',
    number: '02',
    title: 'Web Development',
    shortTitle: 'WEB DEVELOPMENT',
    description:
      'Modern, responsive websites built with clean structure, smooth motion, and an emphasis on visual polish.',
    features: [
      'Personal Portfolio Websites',
      'Business Websites',
      'Landing Pages',
      'Responsive Websites',
    ],
    accent: 'cyan',
    iconKey: 'code',
    enquiryMessage:
      'Hi Kishore (AK Design Studio), I would like to enquire about your Web Development service (portfolio / business website / landing page).',
  },
  {
    id: 'creative-editing',
    number: '03',
    title: 'Creative Editing',
    shortTitle: 'CREATIVE EDITING',
    description:
      'Atmosphere-driven photo and video editing tailored for social presence, portraits, and visual storytelling.',
    features: [
      'Cinematic Photo Editing',
      'Profile Picture Editing',
      'Social Media Designs',
      'Video Editing',
    ],
    accent: 'gold',
    iconKey: 'film',
    enquiryMessage:
      'Hi Kishore (AK Design Studio), I would like to enquire about your Creative Editing service (photo / profile / video editing).',
  },
  {
    id: 'ai-creative-solutions',
    number: '04',
    title: 'AI Creative Solutions',
    shortTitle: 'AI CREATIVE SOLUTIONS',
    description:
      'Forward-looking creative workflows powered by generative AI to accelerate ideation, visuals, and content.',
    features: [
      'AI Image Creation',
      'AI Video Creation',
      'AI Content Generation',
      'Creative AI Workflows',
    ],
    accent: 'cyan',
    iconKey: 'sparkles',
    enquiryMessage:
      'Hi Kishore (AK Design Studio), I would like to enquire about your AI Creative Solutions service.',
  },
];
