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
      id: 'consultancy-overview',
      badge: 'Healthcare Careers • Training • Job Assistance • Consultancy',
      headingStart: 'Your ',
      headingHighlight: 'Global Healthcare ',
      headingEnd: 'Career Partner',
      tagline: 'Career Guidance • Training & Exam Prep • Job Assistance • Dubai Home Care',
      description:
        'Explore international healthcare career opportunities, structured exam training, active Dubai vacancies, and strategic business collaboration.',
      primaryCta: { label: 'Explore Our Services', to: '/services' },
      secondaryCta: { label: 'Explore Collaboration', to: '/contact#collaborate' },
      usePrimaryBackdrop: true,
    },
    {
      id: 'active-dubai-jobs',
      badge: 'Current Active Job Vacancies • Dubai, UAE',
      headingStart: 'MAMI Consultancy – ',
      headingHighlight: 'Dubai Home Care ',
      headingEnd: 'Openings',
      tagline: 'Active Dubai Healthcare Recruitment • Direct Employment Opportunities',
      description:
        'Exciting Dubai Home Care healthcare opportunities are open now. Apply online with your CV and connect directly with our recruitment team.',
      primaryCta: { label: 'Apply Now', to: '/career' },
      secondaryCta: { label: 'Book Consultation', action: 'counselling' },
      usePrimaryBackdrop: false,
      slideKey: 'dubai-jobs',
    },
    {
      id: 'exam-training',
      badge: 'Expert-Led Online Coaching',
      headingStart: 'Focused ',
      headingHighlight: 'Exam Training ',
      headingEnd: '& Mock Tests',
      tagline: 'Live Online Sessions • Practice Exams • Interview Coaching',
      description:
        'Prepare confidently for DHA, DOH, MOH, and GCC Prometric assessments with guided mock exams and structured career support.',
      primaryCta: { label: 'Explore Training', to: '/services/training' },
      secondaryCta: { label: 'Book Consultation', action: 'counselling' },
      usePrimaryBackdrop: false,
      slideKey: 'training',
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


