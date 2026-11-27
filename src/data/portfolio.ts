import type {
  AboutContent,
  ContactInfo,
  HeroContent,
  NavLink,
  SiteConfig,
  SkillsContent,
  SocialLink,
} from '@/types'

export const siteConfig: SiteConfig = {
  fullName: 'Bangarigari Balaji',
  shortName: 'Balaji',
  initials: 'BB',
}

export const navLinks: NavLink[] = [
  { id: 'about', label: 'About', href: '#about' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'education', label: 'Education', href: '#education' },
  { id: 'contact', label: 'Contact', href: '#contact' },
]

/** Every section id on the page, used by the scroll-spy. */
export const sectionIds: readonly string[] = [
  'home',
  ...navLinks.map((link) => link.id),
]

/** Edit the intro text below to match your own words. */
export const heroContent: HeroContent = {
  badge: 'ECE Student',
  firstName: 'Bangarigari',
  lastName: 'Balaji',
  role: 'Electronics & Communication Engineering',
  tagline: 'Connecting Signals. Creating Solutions.',
  intro:
    'An Electronics and Communication Engineering student exploring how circuits, signals and communication systems come together to solve real-world problems.',
  keywords: ['Electronics', 'Communication', 'Signals'],
  primaryCta: { label: 'View Projects', href: '#projects' },
  secondaryCta: { label: 'Get in Touch', href: '#contact' },
}

/* ------------------------------------------------------------------ */
/*  Phase 2: verified personal details                                 */
/* ------------------------------------------------------------------ */

export const contactInfo: ContactInfo = {
  email: 'balajibangaragari@gmail.com',
  location: 'Tirupati, Andhra Pradesh, India',
}

export const socialLinks: readonly SocialLink[] = [
  {
    id: 'email',
    label: 'Email',
    href: 'mailto:balajibangaragari@gmail.com',
    display: 'balajibangaragari@gmail.com',
  },
  {
    id: 'github',
    label: 'GitHub',
    href: 'https://github.com/balajibangarigari',
    display: 'github.com/bangarigari',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/balaji-bangarigari-21873941b',
    display: 'linkedin.com/in/balaji-bangarigari-21873941b',
  },
]

export const aboutContent: AboutContent = {
  eyebrow: '01 / About',
  title: 'About Me',
  profileRole: 'Electronics & Communication Engineering Student',
  status: 'B.Tech in progress',
  profile: [
    { label: 'Degree', value: 'B.Tech, ECE' },
    { label: 'University', value: 'Mohan Babu University' },
    { label: 'Batch', value: '2024 – 2028' },
    { label: 'Location', value: 'Tirupati, Andhra Pradesh, India' },
    { label: 'Languages', value: 'English, Telugu' },
  ],
  paragraphs: [
    'I am an Electronics and Communication Engineering student at Mohan Babu University, Tirupati, pursuing my B.Tech from 2024 to 2028.',
    'My academic work spans analog and wireless communication, signal processing and digital electronics. I have applied these ideas in a MATLAB study of distance-based propagation models and in an embedded systems report on an automatic railway gate control system using the LPC1768.',
    'Alongside my degree, I have broadened my skills through courses in IoT, machine learning, generative AI and cybersecurity fundamentals, and I completed the L&T EduTech VLSI and Embedded System Design Engineer career pathway.',
  ],
  focusAreas: [
    'Analog Communication',
    'Wireless Communication',
    'Signal Processing',
    'Digital Electronics',
    'Embedded Systems',
    'IoT',
  ],
  stats: [
    { id: 'cgpa', label: 'B.Tech CGPA', value: 8.78, decimals: 2, suffix: '/10' },
    // Keep in sync with the certifications list added in a later stage.
    { id: 'certifications', label: 'Certifications', value: 13 },
    { id: 'projects', label: 'Featured Projects', value: 2 },
    { id: 'languages', label: 'Languages', value: 2 },
  ],
}

export const skillsContent: SkillsContent = {
  eyebrow: '02 / Skills',
  title: 'Technical Skills',
  description:
    'The core engineering domains, programming languages, tools and emerging technologies I work with.',
  categories: [
    {
      id: 'core-ece',
      title: 'Core ECE',
      icon: 'radio',
      featured: true,
      items: [
        'Analog Communication',
        'Wireless Communication',
        'Signal Processing',
        'Digital Electronics',
      ],
    },
    {
      id: 'programming',
      title: 'Programming',
      icon: 'code',
      items: ['C', 'Python'],
    },
    {
      id: 'tools',
      title: 'Tools',
      icon: 'wrench',
      items: ['MATLAB', 'Git', 'GitHub'],
    },
    {
      id: 'emerging',
      title: 'Emerging Technologies',
      icon: 'sparkles',
      items: ['ML Fundamentals', 'Generative AI', 'Cybersecurity Fundamentals'],
    },
  ],
}