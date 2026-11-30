export const PROFILE = {
  name: 'Dixit Pipaliya',
  initials: 'DP',
  role: 'Full-Stack & Mobile App Developer',
  tagline:
    'Building production-grade cross-platform mobile apps and scalable web backends with Flutter, Next.js, NestJS, Prisma, PostgreSQL, and React Native.',
  location: 'Ahmedabad / Rajkot, Gujarat, India',
  phone: '+91 9016549694',
  phoneHref: 'tel:+919016549694',
  email: 'pipaliyadikshit@gmail.com',
  emailHref: 'mailto:pipaliyadikshit@gmail.com',
  github: 'https://github.com/PIPALIYA-DIXIT',
  githubHandle: 'PIPALIYA-DIXIT',
  summary:
    'Computer Engineering graduate from GEC Rajkot (2026) focused on shipping real-world digital products. Currently building full-stack mobile and web platforms at Berivox using Flutter, Next.js, NestJS, Prisma, and PostgreSQL, with prior experience in React Native and ERPNext/Frappe integrations.',
  highlights: [
    { label: 'Shipped Apps', value: '3+' },
    { label: 'Current Studio', value: 'Berivox' },
    { label: 'Core Stack', value: 'Flutter · Next.js · NestJS' },
    { label: 'BE CGPA (GEC Rajkot)', value: '7.85' },
  ],
};

export const EXPERIENCES = [
  {
    id: 'berivox',
    role: 'Full-Stack & Mobile App Developer',
    company: 'Berivox',
    companyUrl: 'https://berivox.com/',
    location: 'Ahmedabad, India',
    period: 'Sep 7, 2026 – Present',
    badge: 'Current Role',
    description:
      'Engineering end-to-end mobile applications and scalable web platforms at an AI-native engineering studio.',
    highlights: [
      'Built and shipped NumVault (math puzzle & brain-teaser mobile game), ConnectGarage (local garage & spare-parts marketplace), and SplitNest (group expense splitting & bill management) — all production apps.',
      'Architected cross-platform mobile experiences in Flutter paired with Next.js web interfaces and NestJS backend services.',
      'Designed relational schemas, migrations, and high-performance queries using Prisma ORM and PostgreSQL.',
      'Delivered multi-language support, OAuth/social authentication, leaderboards, and direct UPI payment workflows.',
    ],
    tech: ['Flutter', 'Next.js', 'NestJS', 'Prisma', 'PostgreSQL', 'REST APIs'],
  },
  {
    id: 'sigzen',
    role: 'React Native Developer Intern',
    company: 'Sigzen Technology',
    companyUrl: null,
    location: 'Ahmedabad, India',
    period: '6 Months',
    badge: 'Internship',
    description:
      'Contributed to cross-platform mobile applications and business automation integrations.',
    highlights: [
      'Developed and maintained cross-platform mobile features using React Native and modern state management.',
      'Collaborated with the engineering team on API integrations, performance tuning, and mobile app deployment workflows.',
      'Integrated ERPNext/Frappe as the backend for lead and data management, building REST API connectors and record automation.',
    ],
    tech: ['React Native', 'Redux', 'REST APIs', 'ERPNext / Frappe', 'SQLite', 'Firebase'],
  },
];

export const PROJECTS = [
  {
    id: 'numvault',
    title: 'NumVault',
    subtitle: 'Math Puzzle & Brain-Teaser Mobile Game',
    category: 'featured',
    categoryLabel: 'Published on Google Play',
    company: 'Berivox',
    description:
      'A cross-platform puzzle game featuring Daily Heist challenges, progressive difficulty tiers from warm-up sums to expert Crossmath, instant guest play, optional Google/Facebook sync, global/country/friend leaderboards, and localization across 12 languages.',
    tech: ['Flutter', 'Next.js', 'NestJS', 'Prisma', 'PostgreSQL'],
    liveUrl: 'https://play.google.com/store/apps/details?id=com.berivox.numvault&hl=en_IN',
    liveLabel: 'Google Play Store',
    accent: 'emerald',
    featured: true,
  },
  {
    id: 'connect-garage',
    title: 'ConnectGarage',
    subtitle: 'Local Garages & Spare Parts Marketplace',
    category: 'featured',
    categoryLabel: 'Published on Google Play',
    company: 'Berivox',
    description:
      'A localized mobility platform connecting car and bike owners with nearby garages and spare parts vendors. Features zero-commission digital storefronts for mechanics, service booking and parts ordering flows, and direct UPI payments.',
    tech: ['Flutter', 'Next.js', 'NestJS', 'Prisma', 'PostgreSQL', 'UPI Payments'],
    liveUrl: 'https://play.google.com/store/apps/details?id=com.berivox.connectgarage.app&hl=en_IN',
    liveLabel: 'Google Play Store',
    accent: 'cyan',
    featured: true,
  },
  {
    id: 'splitnest',
    title: 'SplitNest',
    subtitle: 'Group Expense Splitting & Bill Management App',
    category: 'featured',
    categoryLabel: 'Mobile App',
    company: 'Berivox',
    description:
      'A smart expense-splitting app that lets users create groups, split bills fairly among members, set payment reminders, and attach bill receipts for transparency. Supports multiple split modes, real-time balance tracking, and push notification reminders for pending dues.',
    tech: ['Flutter', 'Next.js', 'NestJS', 'Prisma', 'PostgreSQL'],
    liveUrl: null,
    liveLabel: null,
    accent: 'violet',
    featured: true,
  },
  {
    id: 'vc-app',
    title: 'VC App',
    subtitle: 'AI Business Card Scanner & Lead Manager',
    category: 'mobile',
    categoryLabel: 'Mobile App',
    company: 'Academic / Internship',
    description:
      'Offline-first business card scanner and CRM lead management app. Extracts contact details via Google ML Kit OCR, stores records locally in SQLite, synchronizes with ERPNext/Frappe via REST APIs when online, and uses Firebase for auth and real-time push notifications.',
    tech: ['React Native', 'Google ML Kit OCR', 'SQLite', 'Firebase', 'ERPNext / Frappe', 'REST API'],
    liveUrl: null,
    liveLabel: null,
    accent: 'violet',
    featured: false,
  },
  {
    id: 'ecommerce-app',
    title: 'E-Commerce Shopping App',
    subtitle: 'Cross-Platform Mobile Retail UI',
    category: 'mobile',
    categoryLabel: 'Mobile App',
    company: 'Personal Project',
    description:
      'Responsive shopping app built with reusable React Native components and Redux Toolkit state management. Implements product discovery, detailed item views, cart management, and Firebase Authentication sign-in/sign-up prototypes.',
    tech: ['React Native', 'Redux Toolkit', 'Firebase Auth', 'Mobile UI'],
    liveUrl: null,
    liveLabel: null,
    accent: 'amber',
    featured: false,
  },
  {
    id: 'food-adda',
    title: 'FOOD-ADDA',
    subtitle: 'Live Restaurant & Food Delivery Web App',
    category: 'web',
    categoryLabel: 'Web App',
    company: 'Personal Project',
    description:
      'Responsive online food delivery web application built with React.js. Fetches live restaurant listings via Swiggy API with CORS handling and delivers smooth perceived performance using shimmer skeleton loading states.',
    tech: ['React.js', 'JavaScript', 'HTML5', 'CSS3', 'Swiggy Live API', 'Shimmer UI'],
    liveUrl: null,
    liveLabel: null,
    accent: 'rose',
    featured: false,
  },
];

export const SKILL_GROUPS = [
  {
    title: 'Mobile Development',
    skills: ['Flutter', 'React Native', 'Dart', 'Google ML Kit OCR', 'Offline-First (SQLite)'],
  },
  {
    title: 'Frontend & Web',
    skills: ['Next.js', 'React.js', 'Redux Toolkit', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS'],
  },
  {
    title: 'Backend & APIs',
    skills: ['NestJS', 'Node.js', 'Express.js', 'REST APIs', 'ERPNext / Frappe'],
  },
  {
    title: 'Databases & Cloud',
    skills: ['PostgreSQL', 'Prisma ORM', 'MongoDB', 'MySQL', 'SQLite', 'Firebase (Auth, Firestore, FCM)'],
  },
  {
    title: 'Languages & Tools',
    skills: ['JavaScript', 'Dart', 'Python', 'Java', 'Git', 'GitHub', 'VS Code'],
  },
];

export const AI_TOOLS = [
  {
    name: 'ChatGPT',
    description: 'AI-powered conversational assistant for brainstorming, debugging, and rapid prototyping.',
    color: 'emerald',
  },
  {
    name: 'Cursor AI',
    description: 'AI-first code editor for intelligent autocomplete, refactoring, and codebase-aware assistance.',
    color: 'cyan',
  },
  {
    name: 'Claude AI',
    description: 'Advanced reasoning AI for complex code review, architecture planning, and technical writing.',
    color: 'violet',
  },
  {
    name: 'Stitch AI',
    description: 'AI design-to-code platform for generating production-ready UI from wireframes and design specs.',
    color: 'rose',
  },
  {
    name: 'Gemini AI',
    description: 'Google\'s multimodal AI for code generation, analysis, and cross-platform development workflows.',
    color: 'amber',
  },
  {
    name: 'Antigravity',
    description: 'Agentic AI assistant for full-stack development, project scaffolding, and end-to-end engineering.',
    color: 'teal',
  },
];

export const EDUCATION = [
  {
    degree: 'Bachelor of Engineering (BE) — Computer Engineering',
    institution: 'Government Engineering College, Rajkot',
    period: '2022 – 2026',
    score: 'CGPA: 7.85',
  },
  {
    degree: 'Higher Secondary Certificate (HSC)',
    institution: 'Shree Taxshila Vidyalaya, Junagadh',
    period: '2022',
    score: '70.5%',
  },
  {
    degree: 'Secondary School Certificate (SSC)',
    institution: 'Gandhi Vidhya Mandir, Chhodavadi',
    period: '2020',
    score: '70.5%',
  },
];
