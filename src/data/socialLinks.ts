export interface SocialLinksConfig {
  email: string;
  whatsappNumber: string; // Digits with country code for wa.me
  whatsappDisplay: string;
  instagram: string;
  linkedin: string; // Empty placeholder until actual profile URL is added
  github: string; // Empty placeholder until actual profile URL is added
}

export const SOCIAL_LINKS: SocialLinksConfig = {
  email: 'a.kishore7513@gmail.com',
  whatsappNumber: '918148060421',
  whatsappDisplay: '+91 8148060421',
  instagram: 'https://www.instagram.com/akdesignstudio/',
  // Placeholder — add actual LinkedIn profile URL later
  linkedin: '',
  // Placeholder — add actual GitHub profile URL later
  github: '',
};

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${SOCIAL_LINKS.whatsappNumber}?text=${encoded}`;
}
