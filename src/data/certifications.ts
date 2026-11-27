import type { CertificationsContent } from '@/types/credentials'

/**
 * All 13 certifications, in the order provided.
 * Titles and issuers are exactly as supplied. No dates or IDs are included.
 * The "platform" field is set only where the platform was stated.
 */
export const certificationsContent: CertificationsContent = {
  eyebrow: '05 / Certifications',
  title: 'Certifications',
  description:
    'Courses and certifications across IoT, embedded systems, machine learning, generative AI, cybersecurity and UX.',
  footnote: 'Platform is listed only where it applies.',
  categories: [
    { id: 'iot', label: 'IoT & Embedded', icon: 'cpu', color: '#22d3ee' },
    { id: 'ai', label: 'AI & ML', icon: 'brain', color: '#8b5cf6' },
    { id: 'security', label: 'Security', icon: 'shield', color: '#2f6bff' },
    { id: 'design', label: 'UX & Digital', icon: 'palette', color: '#38bdf8' },
  ],
  certifications: [
    {
      id: 'ibm-ml-intro',
      issuer: 'IBM',
      title: 'Machine Learning Introduction for Everyone',
      category: 'ai',
    },
    {
      id: 'ibm-genai-prompt',
      issuer: 'IBM',
      title: 'Generative AI: Prompt Engineering Basics',
      category: 'ai',
      platform: 'Coursera',
    },
    {
      id: 'duke-genai-intro',
      issuer: 'Duke University',
      title: 'Introduction to Generative AI',
      category: 'ai',
      platform: 'Coursera',
    },
    {
      id: 'uiuc-iot-communications',
      issuer: 'University of Illinois',
      title: 'IoT Communications',
      category: 'iot',
      platform: 'Coursera',
    },
    {
      id: 'uiuc-iot-networking',
      issuer: 'University of Illinois',
      title: 'IoT Networking',
      category: 'iot',
      platform: 'Coursera',
    },
    {
      id: 'cu-boulder-m2m-iot',
      issuer: 'University of Colorado Boulder',
      title: 'M2M & IoT Interface Design & Protocols for Embedded Systems',
      category: 'iot',
      platform: 'Coursera',
    },
    {
      id: 'cu-boulder-sensor-mfg',
      issuer: 'University of Colorado Boulder',
      title: 'Sensor Manufacturing and Process Control',
      category: 'iot',
    },
    {
      id: 'cu-system-hacking-patching',
      issuer: 'University of Colorado System',
      title: 'Hacking and Patching',
      category: 'security',
    },
    {
      id: 'uw-ml-classification-regression',
      issuer: 'University of Washington',
      title: 'ML Classification and Regression',
      category: 'ai',
    },
    {
      id: 'google-ux-foundations',
      issuer: 'Google',
      title: 'Foundations of UX Design',
      category: 'design',
    },
    {
      id: 'google-digital-marketing',
      issuer: 'Google',
      title: 'Foundations of Digital Marketing & E-commerce',
      category: 'design',
    },
    {
      id: 'ec-council-ethical-hacking',
      issuer: 'EC-Council',
      title: 'Ethical Hacking Essentials',
      category: 'security',
    },
    {
      id: '28dgtl-smart-iot',
      issuer: '28DGTL',
      title: 'Architecting Smart IoT Devices',
      category: 'iot',
    },
  ],
}