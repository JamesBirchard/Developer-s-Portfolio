export const PROFILE = {
  name: 'James Lamosao',
  firstName: 'James',
  initials: 'JL',
  title: 'Frontend & AI-Assisted Web Developer',
  availability: 'Available for remote & freelance projects',
  location: 'General Santos City, PH',
  timezone: 'GMT+8 · Flexible Hours',
  focus: 'React & Modern Web Apps',
  headline: 'I build fast, responsive web applications that look sharp and work hard.',
  intro:
    'I combine clean React architecture with AI-assisted development workflows to deliver polished, mobile-friendly storefronts, landing pages, and interactive web apps.',
  cardPhilosophy:
    'I care about clear hierarchy, dependable functionality, and maintainable code—turning rough ideas into deployed sites without unnecessary complexity.',
  heroStack: [
    'HTML5',
    'CSS3',
    'JavaScript',
    'React',
    'Git & GitHub',
    'AI-Assisted Dev',
  ],
};

export const HIGHLIGHTS = [
  {
    id: 'builds',
    label: 'Featured Builds',
    value: '2 Live + 1 Concept',
    detail: 'Deployed production storefronts & apps',
  },
  {
    id: 'focus',
    label: 'Core Focus',
    value: 'React & UI/UX',
    detail: 'Responsive, component-driven interfaces',
  },
  {
    id: 'availability',
    label: 'Availability',
    value: 'Open to Remote',
    detail: 'International clients & freelance gigs',
  },
];

export const ABOUT_COPY = {
  eyebrow: '01 / About Me',
  statement:
    'Focused on building clean, functional interfaces that solve real problems.',
  paragraphs: [
    'I am a third-year electrical engineering student and freelance web developer who enjoys translating ideas into crisp, responsive web applications. My work centers on clear layout structure, thoughtful typography, and smooth user interactions across desktop and mobile screens.',
    'Rather than getting bogged down in boilerplate, I lean into structured AI-assisted development—planning component architecture carefully, reviewing and refining generated code, and testing every interactive flow so the final site is clean, reliable, and easy to maintain.',
  ],
  pillars: [
    {
      title: 'User-First Interfaces',
      description:
        'Clear navigation, strong visual hierarchy, and mobile-first layouts built for real users.',
    },
    {
      title: 'AI-Assisted Velocity',
      description:
        'Structured planning and modern AI tooling to move from concept to working prototype quickly.',
    },
    {
      title: 'Maintainable Code',
      description:
        'Modular React components, centralized CSS tokens, and clean Git workflows.',
    },
  ],
};

export const PROJECT_CATEGORIES = [
  'All',
  'E-Commerce',
  'Hospitality',
  'Web App',
];

export const PROJECTS = [
  {
    id: 'kora-roasters',
    title: 'Kora Roasters',
    category: 'E-Commerce',
    accent: 'cobalt',
    featured: true,
    shortDescription:
      'A minimalist specialty coffee storefront featuring inline grind and weight customization, dynamic pricing, and a persistent variant-aware shopping cart.',
    image:
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=85',
    imageAlt: 'Kora Roasters specialty coffee storefront preview',
    tech: ['React', 'Vite', 'Context API', 'useReducer', 'CSS Variables'],
    highlights: [
      'Inline grind & weight variant pricing',
      'Composite-key cart deduplication',
      'Persistent localStorage bag sync',
    ],
    liveUrl: 'https://kora-roasters-nu.vercel.app/',
    githubUrl: 'https://github.com/JamesBirchard/Kora-Roasters',
    caseStudy: {
      overview:
        'Kora Roasters was designed and built as a production-ready specialty coffee e-commerce experience. The goal was to make configuring coffee variants effortless without sending users to separate product pages.',
      challenge:
        'Many simple demo carts treat two bags of the same coffee as identical items—even when one is Whole Bean / 250g and the other is Espresso / 500g.',
      solution:
        'Implemented a composite key (productId|grind|weight) inside a centralized CartContext backed by useReducer and synced automatically to localStorage, paired with a slide-out cart drawer and live free-shipping progress bar.',
      features: [
        'Synchronized category filtering across the collections strip and shop grid',
        'Product-specific default grind and weight presets with instant price updates',
        'Accessible slide-out cart drawer with Escape key, backdrop click, and scroll locking',
        'Client-side newsletter form validation with inline success and error states',
      ],
    },
  },
  {
    id: 'saffron-and-stone',
    title: 'Saffron & Stone',
    category: 'Hospitality',
    accent: 'orange',
    featured: false,
    shortDescription:
      'An editorial restaurant website combining warm hospitality storytelling, structured menu displays, and a working EmailJS-powered reservation form.',
    image:
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=85',
    imageAlt: 'Saffron & Stone restaurant editorial website preview',
    tech: ['React', 'Vite', 'EmailJS', 'Responsive CSS'],
    highlights: [
      'Editorial hospitality layout',
      'EmailJS reservation form integration',
      'Mobile-friendly menu presentation',
    ],
    liveUrl: 'https://saffron-stone-restaurant-two.vercel.app/',
    githubUrl: 'https://github.com/JamesBirchard/Saffron-Stone-Restaurant',
    caseStudy: {
      overview:
        'Saffron & Stone showcases how a local dining brand can present its atmosphere, menu, and booking experience online with warmth and clarity.',
      challenge:
        'Small restaurants often need reliable table inquiries without paying for heavy backend servers or complex booking dashboards.',
      solution:
        'Built a clean, fast-loading React site with a front-end reservation form connected directly to EmailJS for instant inquiry delivery and clear user feedback.',
      features: [
        'Full-bleed editorial hero and warm dining color system',
        'Organized menu categories tailored for fast mobile scanning',
        'Interactive reservation request form with validation and submission feedback',
        'Responsive navigation and smooth section scrolling',
      ],
    },
  },
  {
    id: 'service-booking-concept',
    title: 'Local Service Landing Page (Concept)',
    category: 'Web App',
    accent: 'lavender',
    featured: false,
    shortDescription:
      'Placeholder slot for your next polished project—such as a local service booking site, interactive quote calculator, or SaaS landing page.',
    image:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=85',
    imageAlt: 'Modern web application layout concept preview',
    tech: ['React', 'JavaScript', 'CSS Grid', 'Responsive UI'],
    highlights: [
      'Ready to swap with your next build',
      'Conversion-focused section structure',
      'Clean component reusability',
    ],
    liveUrl: '#',
    githubUrl: '#',
    caseStudy: {
      overview:
        'This card is intentionally set up as a realistic placeholder so you can drop in your third live build (e.g., an updated local service site or interactive tool) simply by updating src/data/portfolioData.js.',
      challenge:
        'Adding new projects to a hardcoded layout often requires duplicating markup and tweaking grid alignments.',
      solution:
        'Because the ProjectsSection reads directly from this array, swapping in a real URL, title, and screenshot updates both the card and its Case Study modal automatically.',
      features: [
        'Data-driven card and modal rendering',
        'Automatic category filtering support',
        'Browser-frame screenshot container enforcing a consistent 16:10 ratio',
      ],
    },
  },
];

export const SKILL_CATEGORIES = [
  {
    id: 'core',
    accent: 'cobalt',
    title: 'Frontend Core',
    description: 'Clean structure, modern styling, and reliable browser logic.',
    items: [
      'Semantic HTML5',
      'CSS3 (Grid & Flexbox)',
      'CSS Custom Properties',
      'Modern JavaScript (ES6+)',
    ],
  },
  {
    id: 'frameworks',
    accent: 'orange',
    title: 'Frameworks & UI',
    description: 'Component-driven interfaces built to adapt cleanly to any screen.',
    items: [
      'React (Hooks & Functional Components)',
      'Context API & useReducer',
      'Vite Build Tooling',
      'Mobile-First Responsive Design',
    ],
  },
  {
    id: 'workflow',
    accent: 'lavender',
    title: 'Workflow & AI-Assisted Dev',
    description: 'Turning clear requirements into tested interfaces efficiently.',
    items: [
      'AI-Assisted Development',
      'Prompt-to-Architecture Planning',
      'Rapid Prototyping & Iteration',
      'Debugging & Code Refinement',
    ],
  },
  {
    id: 'tools',
    accent: 'cobalt',
    title: 'Tools & Deployment',
    description: 'Shipping clean builds with dependable version control.',
    items: [
      'Git & GitHub',
      'Vercel Deployment',
      'VS Code Workflow',
      'Accessibility & Performance Basics',
    ],
  },
];

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Understanding Requirements',
    description:
      'Clarifying the site goals, target audience, essential features, and content before writing code.',
  },
  {
    number: '02',
    title: 'Planning & Architecture',
    description:
      'Mapping out page sections, reusable components, data structures, and a cohesive visual system.',
  },
  {
    number: '03',
    title: 'UI/UX Implementation',
    description:
      'Building responsive layouts, typography hierarchy, and clean visual contrast across desktop and mobile.',
  },
  {
    number: '04',
    title: 'Development & Integration',
    description:
      'Wiring up state management, interactive controls, forms, and persistent client-side storage.',
  },
  {
    number: '05',
    title: 'Testing & Refinement',
    description:
      'Checking edge cases, mobile breakpoints, keyboard accessibility, and smooth hover/modal states.',
  },
  {
    number: '06',
    title: 'Deployment',
    description:
      'Running production builds, organizing the GitHub repository, and launching cleanly on Vercel.',
  },
];

export const CONTACT_INFO = {
  eyebrow: '05 / Contact',
  headline: "Let's build something together.",
  subtext:
    'Have a project in mind, need a clean landing page, or looking for a remote frontend collaborator? Send a message or reach out directly.',
  email: 'jameslamosao1@gmail.com',
  githubUrl: 'https://github.com/JamesBirchard',
  linkedinUrl: 'https://linkedin.com/in/YOUR_USERNAME',
};