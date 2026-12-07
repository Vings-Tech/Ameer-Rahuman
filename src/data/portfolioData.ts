export type NavSectionId = 'home' | 'about' | 'experience' | 'contact';

export interface NavItem {
  id: NavSectionId;
  label: string;
}

export interface CompetencyItem {
  title: string;
  category: 'Business' | 'Digital' | 'Operations';
  accent: 'violet' | 'coral' | 'blue' | 'mint';
}

export interface StrengthItem {
  title: string;
  description: string;
  accent: 'violet' | 'coral' | 'blue' | 'amber';
}

export interface QualificationItem {
  label: string;
  value: string;
}

export interface ExperienceItem {
  id: string;
  organization: string;
  position: string;
  location?: string;
  duration?: string;
  website?: string;
  featured?: boolean;
  accent: 'coral' | 'blue';
  responsibilities: string[];
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

export const PORTFOLIO_PROFILE = {
  fullName: 'Ameer Rahuman',
  monogram: 'AM',
  greeting: "Hello, I'm",
  designation: 'Business Development & Sales Executive',
  supportingPillars: [
    'Business Communication',
    'Digital Management',
    'Business Operations',
    'Technology',
  ],
  heroHeadline: 'Connecting Business Opportunities with Digital Solutions.',
  heroDescription:
    'A motivated and adaptable professional with a Computer Science background and experience in digital management, website management, and social media operations. Passionate about business communication, customer engagement, and supporting business growth through digital solutions.',
  heroHighlights: [
    { label: 'Business Communication', accent: 'violet' as const },
    { label: 'Digital Management', accent: 'coral' as const },
    { label: 'Customer Engagement', accent: 'blue' as const },
  ],
  locationSummary: 'Um Um Al Quwain, UAE',
};

export const ABOUT_DATA = {
  heading: 'About Me',
  subheading: 'A Business-Focused Mindset with a Technology Background.',
  summary:
    "Motivated and adaptable professional with a Bachelor's degree in Computer Science and experience in digital management, website management, and social media operations. Skilled in business communication, problem-solving, digital business support, and customer engagement. Able to understand business requirements, support digital initiatives, and contribute to effective business operations. Seeking to build a career in business development and sales by applying strong communication, organizational, and relationship-building skills.",
  education: {
    institution: 'B.S. Abdur Rahman Crescent Institute of Science and Technology',
    degree: 'Bachelor of Technology',
    specialization: 'Computer Science (Internet of Things)',
    duration: '2021–2025',
    cgpa: '7.0',
    location: 'Chennai, Tamil Nadu, India',
  },
  qualifications: [
    {
      label: 'Current Location',
      value: 'Um Al Quwain, UAE',
    },
    {
      label: 'Visa Status',
      value: 'Valid UAE Residency Visa – Expires October 2027',
    },
    {
      label: 'Driving Licence',
      value: 'Valid UAE Driving Licence – Manual & Automatic',
    },
  ] satisfies QualificationItem[],
  competencies: [
    { title: 'Business Communication', category: 'Business', accent: 'violet' },
    { title: 'Customer Engagement', category: 'Business', accent: 'coral' },
    { title: 'Client Relationship Management', category: 'Business', accent: 'blue' },
    { title: 'Social Media Management', category: 'Digital', accent: 'coral' },
    { title: 'Digital Marketing Support', category: 'Digital', accent: 'violet' },
    { title: 'Website Management', category: 'Digital', accent: 'blue' },
    { title: 'Business Operations Support', category: 'Operations', accent: 'mint' },
    { title: 'Strategic Problem-Solving', category: 'Operations', accent: 'violet' },
    { title: 'Critical Thinking', category: 'Operations', accent: 'blue' },
    { title: 'Time Management', category: 'Operations', accent: 'mint' },
  ] satisfies CompetencyItem[],
  strengths: [
    {
      title: 'Communication',
      description: 'Business-focused communication and clear information sharing across teams and stakeholders.',
      accent: 'violet',
    },
    {
      title: 'Adaptability',
      description: 'Ability to work effectively across both digital operations and business-related responsibilities.',
      accent: 'coral',
    },
    {
      title: 'Problem-Solving',
      description: 'Analytical thinking and practical problem-solving grounded in technical training.',
      accent: 'blue',
    },
    {
      title: 'Digital Awareness',
      description: 'Practical understanding of websites, social media channels, and digital business operations.',
      accent: 'amber',
    },
  ] satisfies StrengthItem[],
};

export const EXPERIENCE_DATA = {
  heading: 'Professional Experience',
  subheading: 'Experience in Digital Management and Technology-Driven Operations.',
  items: [
    {
      id: 'el-roz',
      organization: 'EL-ROZ',
      position: 'Digital Manager | Social Media Management',
      website: 'https://theelroz.com',
      featured: true,
      accent: 'coral',
      responsibilities: [
        "Managed social media activities to maintain and strengthen the brand's digital presence.",
        'Handled website design and management to support online business operations.',
        'Supported digital marketing activities and online audience engagement.',
        'Contributed to sustainable packaging initiatives aligned with business objectives.',
      ],
    },
    {
      id: 'cmrl',
      organization: 'Chennai Metro Rail Limited (CMRL)',
      position: 'Intern – Automatic Fare Collection (AFC) Department',
      location: 'Chennai, India',
      duration: '30 Days',
      featured: false,
      accent: 'blue',
      responsibilities: [
        'Completed a 30-day professional internship in the Automatic Fare Collection (AFC) Department.',
        'Gained practical exposure to QR-based ticket scanning systems.',
        'Studied technology-enabled metro gate automation processes.',
        'Developed technical understanding, analytical thinking, and practical problem-solving skills.',
      ],
    },
  ] satisfies ExperienceItem[],
};

export const CONTACT_DATA = {
  heading: "Let's Connect",
  mainHeading: 'Have an Opportunity or Project in Mind?',
  supportingText:
    'Interested in connecting with professionals, exploring business opportunities, and contributing to digital and business initiatives. Feel free to get in touch.',
  phoneDisplay: '+971 56 785 8080',
  phoneHref: 'tel:+971567858080',
  whatsappHref: 'https://wa.me/971567858080',
  email: 'ameerrahuman8191@gmail.com',
  emailHref: 'mailto:ameerrahuman8191@gmail.com',
  location: 'Um Al Quwain, UAE',
};
