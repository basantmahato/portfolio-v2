// Single source of truth for all portfolio content.
import {
  FaReact, FaJs, FaHtml5, FaCss3Alt, FaGithub, FaGitAlt, FaNodeJs, FaLinkedin, FaInstagram,
} from 'react-icons/fa';
import { RiTailwindCssFill } from 'react-icons/ri';
import {
  SiExpress, SiMongodb, SiBootstrap, SiVite, SiVercel, SiNestjs, SiNextdotjs,
  SiPostgresql, SiDocker, SiExpo, SiSentry,
} from 'react-icons/si';
import { TbServerBolt } from 'react-icons/tb';

export const profile = {
  name: 'Basant Kumar Mahato',
  firstName: 'Basant',
  role: 'Full Stack Developer',
  roles: ['Developer', 'Builder', 'Designer', 'Coder'],
  location: 'Jharkhand, India',
  timezone: 'Asia/Kolkata',
  email: 'basantkumar72580@gmail.com',
  site: 'https://www.basantmahato.in',
  resume: '/ResumeBasantKumarMahato.pdf',
  available: true,
  tagline:
    'I build scalable web apps, RESTful APIs and cross-platform mobile apps, from the database schema all the way to deployment.',
  bio: 'With 1+ years of hands-on experience, I specialise in the MERN stack along with Next.js, NestJS, PostgreSQL and React Native. I build end-to-end products, from database design to Dockerised deployments on the cloud, and I love turning complex problems into fast, friendly software that people actually enjoy using.',
  socials: [
    { label: 'GitHub', href: 'https://github.com/basantmahato', icon: FaGithub },
    { label: 'LinkedIn', href: 'https://linkedin.com/in/basantmahato', icon: FaLinkedin },
    { label: 'Instagram', href: 'https://instagram.com/basant_mahat0', icon: FaInstagram },
  ],
};

export const stats = [
  { value: 5, suffix: '+', label: 'Projects shipped' },
  { value: 1, suffix: '+', label: 'Years building' },
  { value: 1, suffix: ' day', label: 'Avg. bug-fix time' },
];

export const process = [
  { step: '01', title: 'Listen', text: 'Understand the people, the problem and what success looks like before a single line of code.', tag: 'Discovery' },
  { step: '02', title: 'Plan', text: 'Model the data, sketch the API contracts and pick the right tools: Next.js, NestJS, Mongo or Postgres.', tag: 'Architecture' },
  { step: '03', title: 'Build', text: 'Ship clean, typed, tested features for web and mobile (React Native + Expo) in small, reviewable steps.', tag: 'Full stack' },
  { step: '04', title: 'Ship', text: 'Containerise with Docker, deploy to a VPS with Dockploy or to Vercel, with zero-drama releases.', tag: 'DevOps' },
  { step: '05', title: 'Monitor', text: 'Watch errors and performance with Sentry, fix fast (usually within a day), then iterate.', tag: 'Reliability' },
];

export const experience = [
  {
    role: 'Full Stack Developer',
    company: 'Anantron International Pvt. Ltd.',
    location: 'On-site',
    duration: 'Feb 2026 — Present',
    current: true,
    description:
      'Building and maintaining scalable web and mobile applications, developing APIs, and improving performance while ensuring a smooth user experience and monitoring.',
    highlights: [
      'Developed full-stack applications using Next.js and NestJS',
      'Built cross-platform mobile apps with React Native and Expo',
      'Implemented Docker containerization with Dockploy for VPS deployment',
      'Integrated Sentry for error monitoring and performance tracking',
    ],
    stack: ['Next.js', 'NestJS', 'React Native', 'Docker', 'Sentry'],
  },
  {
    role: 'MERN Stack Developer Intern',
    company: 'Techcoder Software (OPC) Pvt. Ltd.',
    location: 'On-site',
    duration: 'Sep 2025 — Nov 2025',
    description:
      'Developed SnapNews, a full-stack real-time content aggregation and publishing platform with a clear separation between Publishers and News Readers.',
    highlights: [
      'Built a complete MERN stack application with MongoDB, Express, React and Node.js',
      'Implemented RESTful APIs tested with Postman',
      'Designed database schemas using Mongoose ODM',
      'Created role-based access for Publishers and News Readers',
    ],
    stack: ['MongoDB', 'Express', 'React', 'Node.js'],
  },
  {
    role: 'Data Analyst Intern',
    company: 'Adityapur Auto Cluster',
    location: 'Jamshedpur (On-site)',
    duration: 'Jun 2025 — Aug 2025',
    description:
      'Performed data preprocessing, exploratory data analysis and visualisation using Python, cleaning and analysing real-world datasets including a comprehensive movie dataset.',
    highlights: [
      'Used NumPy, Pandas, Matplotlib and Seaborn for data manipulation and visualisation',
      'Cleaned data: missing values, duplicates and transformations',
      'Built plots and charts to analyse patterns, distributions and correlations',
      'Ran EDA to extract key insights and present data-driven conclusions',
    ],
    stack: ['Python', 'Pandas', 'NumPy', 'Seaborn'],
  },
];

export const projects = [
  {
    title: 'PyLearn.app',
    year: '2026',
    blurb:
      'An interactive Python learning platform with structured tutorials, code challenges and hands-on practice, from the basics to advanced topics, on web and mobile.',
    tech: ['Next.js', 'React Native', 'Express'],
    categories: ['Next.js', 'Mobile', 'Backend'],
    live: 'https://pylearn.app/',
    repo: 'https://github.com/basantmahato/',
    image: '/projects/pylearn.webp',
    color: '#ff5a1f',
  },
  {
    title: 'SnapNews',
    year: '2025',
    blurb:
      'A real-time news platform with separate Publisher and Reader experiences, role-based authentication and a REST API on the MERN stack.',
    tech: ['MongoDB', 'Express', 'React', 'Node.js'],
    categories: ['React', 'Backend'],
    live: 'https://snap-news-app.vercel.app/',
    repo: 'https://github.com/basantmahato/',
    image: '/projects/snapnews.webp',
    color: '#2f6bff',
  },
  {
    title: 'Dental Clinic',
    year: '2025',
    blurb:
      'A responsive single-page site for a dental spa, focused on performance, accessibility and a calm, modern visual design.',
    tech: ['React', 'CSS3'],
    categories: ['React'],
    live: 'https://dentalspa-five.vercel.app/',
    repo: 'https://github.com/basantmahato/',
    image: '/projects/dental-clinic.webp',
    color: '#13a37f',
  },
  {
    title: 'TwoLeaf Services',
    year: '2024',
    blurb:
      'A React services website for a digital marketing agency, with bold sections, smooth interactions and a clear conversion flow.',
    tech: ['React', 'CSS3'],
    categories: ['React'],
    live: 'https://www.twoleafservices.com/',
    repo: 'https://github.com/basantmahato/',
    image: '/projects/twoleaf.webp',
    color: '#9b5cff',
  },
];

export const projectFilters = ['All', 'React', 'Next.js', 'Mobile', 'Backend'];

export const skills = [
  {
    title: 'Frontend',
    items: [
      { name: 'JavaScript', icon: FaJs },
      { name: 'React', icon: FaReact },
      { name: 'Next.js', icon: SiNextdotjs },
      { name: 'React Native', icon: FaReact },
      { name: 'Expo', icon: SiExpo },
      { name: 'Tailwind', icon: RiTailwindCssFill },
      { name: 'HTML5', icon: FaHtml5 },
      { name: 'CSS3', icon: FaCss3Alt },
      { name: 'Bootstrap', icon: SiBootstrap },
    ],
  },
  {
    title: 'Backend & Data',
    items: [
      { name: 'Node.js', icon: FaNodeJs },
      { name: 'Express', icon: SiExpress },
      { name: 'NestJS', icon: SiNestjs },
      { name: 'MongoDB', icon: SiMongodb },
      { name: 'PostgreSQL', icon: SiPostgresql },
    ],
  },
  {
    title: 'Tools & Deploy',
    items: [
      { name: 'Git', icon: FaGitAlt },
      { name: 'GitHub', icon: FaGithub },
      { name: 'Docker', icon: SiDocker },
      { name: 'Dockploy', icon: TbServerBolt },
      { name: 'Vercel', icon: SiVercel },
      { name: 'Vite', icon: SiVite },
      { name: 'Sentry', icon: SiSentry },
    ],
  },
];

export const marquee = [
  'React', 'Next.js', 'NestJS', 'Node.js', 'React Native', 'MongoDB', 'PostgreSQL',
  'Docker', 'Express', 'Tailwind', 'Expo', 'Sentry', 'Vercel',
];
