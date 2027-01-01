export interface SocialLinksConfig {
  email: string;
  phoneNumber: string;
  phoneDisplay: string;
  whatsappNumber: string; // Digits with country code for wa.me
  whatsappDisplay: string;
  instagram: string;
  linkedin: string;
  github: string;
}

export const SOCIAL_LINKS: SocialLinksConfig = {
  email: 'a.kishore7513@gmail.com',
  phoneNumber: '918148060421',
  phoneDisplay: '+91 8148060421',
  whatsappNumber: '918148060421',
  whatsappDisplay: '+91 8148060421',
  instagram: 'https://www.instagram.com/akdesignstudio/',
  linkedin: 'https://www.linkedin.com/in/kishore-a-227250457',
  github: 'https://github.com/akishore7513-ai',
};

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${SOCIAL_LINKS.whatsappNumber}?text=${encoded}`;
}
