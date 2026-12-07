import heroDesktopImg from '../assets/hero-desktop.png';
import heroMobileImg from '../assets/hero-mobile.png';
import logoImg from '../assets/logo.png';
import logoLightImg from '../assets/logo-light.png';

export const siteConfig = {
  businessName: 'MAMI Career Consultant',
  brandName: 'MAMI',
  subtitle: 'Career Consultant & Physio Care',
  owner: 'Dr. Ramyakrishna',

  // India Contact (+91 9154605599)
  phoneIndia: '+91 9154605599',
  phoneIndiaHref: 'tel:+919154605599',
  whatsappIndiaNumber: '919154605599',
  whatsappIndiaDisplay: '+91 9154605599',

  // UAE / Dubai Contact (+971 569069289)
  phoneUAE: '+971 569069289',
  phoneUAEHref: 'tel:+971569069289',
  whatsappUAENumber: '971569069289',
  whatsappUAEDisplay: '+971 569069289',

  // Primary Default Contact (India)
  phone: '+91 9154605599',
  phoneHref: 'tel:+919154605599',
  whatsappNumber: '919154605599',
  whatsappDisplay: '+91 9154605599',

  // Secondary UAE Contact
  phoneSecondary: '+971 569069289',
  phoneSecondaryHref: 'tel:+971569069289',
  whatsappSecondaryNumber: '971569069289',
  whatsappSecondaryDisplay: '+971 569069289',

  email: 'info@mami.in',
  emailDisplay: 'info@mami.in',
  emailNote: 'Official Enquiries',
  address: 'Rajiv Swagruha Township, Bandlaguda, Nagole, Hyderabad, India.',
  addressUAE: 'Dubai Healthcare City / Al Garhoud, Dubai, UAE.',
  tagline: 'Clear Guidance • Proper Documentation • Global Career Support.',
  defaultWhatsAppMessage:
    'Hello MAMI Career Consultant, I would like to know more about your international healthcare career services.',
  logo: logoImg,
  logoLight: logoLightImg,
  socialLinks: [
    { name: 'Facebook', href: '#facebook', platform: 'facebook' },
    { name: 'LinkedIn', href: '#linkedin', platform: 'linkedin' },
    { name: 'YouTube', href: '#youtube', platform: 'youtube' },
  ],
  heroImages: {
    desktopPrimary: heroDesktopImg,
    mobilePrimary: heroMobileImg,
  },
  heroSlides: [
    {
      id: 'mami-introduction',
      badge: 'MAMI Consultancy • Healthcare Careers & Medical Business',
      headingStart: 'Your Trusted Partner in ',
      headingHighlight: 'Healthcare Careers ',
      headingEnd: '& Medical Business Opportunities',
      tagline: 'Healthcare Careers • Hospital Setup • Medical Investment • Partnerships',
      description:
        'We connect healthcare professionals, hospitals, medical entrepreneurs, and investors through professional consultancy and strategic support.',
      primaryCta: { label: 'Explore Our Services', to: '/services' },
      secondaryCta: { label: 'Explore Business Opportunities', to: '/#explore-opportunities' },
      usePrimaryBackdrop: true,
    },
    {
      id: 'active-dubai-jobs',
      badge: 'DUBAI HOME CARE – CURRENT JOB OPENINGS',
      headingStart: 'DUBAI HOME CARE – ',
      headingHighlight: 'CURRENT JOB OPENINGS',
      headingEnd: '',
      tagline: 'MAMI Consultancy – Dubai Home Care',
      description:
        'Exciting Dubai Home Care healthcare opportunities are open now. Explore active vacancies and submit your application online.',
      primaryCta: { label: 'Apply Now', to: '/career' },
      secondaryCta: { label: 'Book Consultation', action: 'counselling' },
      usePrimaryBackdrop: false,
      slideKey: 'dubai-jobs',
    },
    {
      id: 'hospital-business-opportunities',
      badge: 'Hospital & Medical Business Opportunities',
      headingStart: 'Build, Invest & ',
      headingHighlight: 'Grow in Healthcare',
      headingEnd: '',
      tagline: 'Hospital & Clinic Setup • Medical Investors • Strategic Partners',
      description:
        'Planning to establish a hospital or clinic? Looking for medical investors or strategic partners? MAMI helps connect the right people and opportunities.',
      primaryCta: { label: 'Explore Hospital Setup', to: '/hospital-clinic-setup' },
      secondaryCta: { label: 'Investment Opportunities', to: '/healthcare-investment' },
      usePrimaryBackdrop: false,
      slideKey: 'business',
    },
  ],
  whyChoose: [
    'Expert Guidance & Support',
    'Transparent Processes',
    'Global Career Opportunities',
    'Dedicated Team',
    'Proper Documentation',
    'Professional Training',
    'Career-Focused Assistance',
    'Your Success, Our Mission',
  ],
};

export function getWhatsAppUrl(customMessage, destination = 'india') {
  const msg = encodeURIComponent(customMessage || siteConfig.defaultWhatsAppMessage);
  const number =
    destination === 'uae'
      ? siteConfig.whatsappUAENumber
      : siteConfig.whatsappIndiaNumber;
  return `https://wa.me/${number}?text=${msg}`;
}

export function getWhatsAppIndiaUrl(customMessage) {
  return getWhatsAppUrl(customMessage, 'india');
}

export function getWhatsAppUAEUrl(customMessage) {
  return getWhatsAppUrl(customMessage, 'uae');
}

// Attach helpers to siteConfig object for maximum safety
siteConfig.getWhatsAppUrl = getWhatsAppUrl;
siteConfig.getWhatsAppIndiaUrl = getWhatsAppIndiaUrl;
siteConfig.getWhatsAppUAEUrl = getWhatsAppUAEUrl;


