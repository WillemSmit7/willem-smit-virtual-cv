import {
  ContactInformation,
  Education,
  Experience,
  NavigationItem,
  Project,
  SkillGroup,
} from '../models/portfolio.models';

export const NAVIGATION_ITEMS: readonly NavigationItem[] = [
  { label: 'About', sectionId: 'about' },
  { label: 'Experience', sectionId: 'experience' },
  { label: 'Work', sectionId: 'projects' },
  { label: 'Skills', sectionId: 'skills' },
  { label: 'Education', sectionId: 'education' },
  { label: 'Contact', sectionId: 'contact' },
];

export const EXPERIENCE: Experience = {
  role: 'Software Developer',
  company: 'IOIO',
  dates: 'January 2025 — Present',
  meta: ['Permanent', 'Hybrid', 'Team of approximately six'],
  summary:
    'Building and maintaining cloud-based fintech applications in collaboration with developers, product owners and administrators.',
  responsibilities: [
    'Develop and maintain Angular and TypeScript interfaces, Node.js and Express services, and REST API integrations.',
    'Contribute across Firebase, Firestore, Cloud Functions, Cloud Run and broader Google Cloud functionality.',
    'Work with authentication, access control, application security and data-driven reporting with BigQuery.',
    'Build scheduled processes and cloud automation, and diagnose development and production issues.',
    'Take ownership of technical work from investigation through implementation, testing and delivery.',
    'Collaborate in a Scrum and Agile environment using Git and GitHub for version control.',
  ],
};

export const PROJECTS: readonly Project[] = [
  {
    index: '01',
    title: 'KYC Platform',
    type: 'Professional project — private repository',
    description:
      'Contributed to a fintech Know Your Customer system supporting identity verification and customer onboarding workflows. Worked on application functionality, backend integration, cloud services, data handling and production support.',
    technologies: ['Angular', 'TypeScript', 'Node.js', 'Express', 'Firebase', 'Firestore', 'Google Cloud', 'REST APIs'],
  },
  {
    index: '02',
    title: 'Analytics & BigQuery',
    type: 'Professional project — private repository',
    description:
      'Contributed to analytics and reporting functionality using BigQuery and Google Cloud services, including backend processing and the delivery of useful information to operational users and administrators.',
    technologies: ['BigQuery', 'Google Cloud', 'Node.js', 'TypeScript', 'Cloud Run', 'Cloud Functions', 'Scheduled processing'],
  },
  {
    index: '03',
    title: 'Cloud & Platform Engineering',
    type: 'Professional project — private repository',
    description:
      'Selected platform work spanning serverless services, scheduled cloud processes, security controls, infrastructure as code and methodical production troubleshooting.',
    technologies: ['Cloud Run', 'Cloud Functions', 'Cloud Tasks', 'Cloud Scheduler', 'Secret Manager', 'App Check', 'Terraform'],
  },
  {
    index: '04',
    title: 'Mitserie Development',
    type: 'Personal experiment — active development',
    description:
      'An experimental personal project for exploring modern Angular development, AI-assisted workflows, agentic coding tools and new frontend approaches. The project is intentionally evolving and is not presented as complete.',
    technologies: ['Angular 21', 'TypeScript', 'SCSS', 'RxJS', 'Vitest'],
    link: 'https://github.com/DieWillemSmit/mitserie-development',
    linkLabel: 'Explore repository',
  },
];

export const SKILL_GROUPS: readonly SkillGroup[] = [
  {
    title: 'Languages & frontend',
    icon: '01',
    skills: ['TypeScript', 'JavaScript', 'HTML', 'CSS', 'SCSS', 'Angular', 'Angular Material', 'RxJS'],
  },
  {
    title: 'Backend & APIs',
    icon: '02',
    skills: ['Node.js', 'Express', 'REST API development', 'Authentication & authorisation'],
  },
  {
    title: 'Cloud & data',
    icon: '03',
    skills: [
      'Google Cloud Platform',
      'Firebase',
      'Firestore',
      'Cloud Functions',
      'Cloud Run',
      'BigQuery',
      'Cloud Tasks',
      'Cloud Scheduler',
      'Secret Manager',
      'Firebase Authentication',
      'Identity Platform',
      'Firebase App Check',
    ],
  },
  {
    title: 'Infrastructure & tools',
    icon: '04',
    skills: ['Terraform', 'Git', 'GitHub', 'Linux', 'Ubuntu', 'VS Code', 'NotebookLM'],
  },
  {
    title: 'Ways of working',
    icon: '05',
    skills: ['Scrum', 'Agile development', 'Problem-solving', 'Analytical thinking', 'Taking ownership', 'Independent learning', 'Team collaboration'],
  },
];

export const EDUCATION: readonly Education[] = [
  {
    institution: 'North-West University',
    qualification: 'Bachelor of Science in Information Technology',
    dates: '2024 — Expected 2027',
    status: 'Third-year student',
    details: [
      'Current overall academic average: 75.93%.',
      'Studied full-time in 2024; continuing through distance learning from 2025 while employed full-time.',
      'Recipient of an IOIO bursary awarded for strong academic performance.',
      'Maintaining a 75.93% overall academic average while working full-time.',
    ],
  },
  {
    institution: 'Merensky High School',
    qualification: 'National Senior Certificate',
    dates: 'Completed 2023',
    details: [
      'Mathematics · Physical Sciences · Information Technology',
      'Engineering Graphics and Design · Afrikaans Home Language',
      'English First Additional Language · Life Orientation',
    ],
  },
];

export const CONTACT: ContactInformation = {
  name: 'Willem Smit',
  location: 'Tzaneen, Limpopo, South Africa',
  email: 'willem77@icloud.com',
  phoneDisplay: '+27 83 305 3717',
  phoneHref: 'tel:+27833053717',
  github: 'https://github.com/DieWillemSmit',
  linkedIn: 'https://www.linkedin.com/in/willem-smit-475980361/',
  facts: ['Open to relocation', 'Code 14 driver’s licence', 'Own transport', 'Afrikaans & English — fluent'],
};
