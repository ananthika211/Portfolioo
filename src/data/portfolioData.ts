export interface SkillItem {
  id: string;
  name: string;
  category: 'Programming' | 'Technical' | 'AI Tools' | 'Creative Tools' | 'Other';
  levelNote: string;
  description: string;
  iconKey:
    | 'c'
    | 'python'
    | 'java'
    | 'matlab'
    | 'aistudio'
    | 'claude'
    | 'firefly'
    | 'canva'
    | 'lightroom'
    | 'prompt'
    | 'vibe'
    | 'video';
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: 'AI & Transit' | 'Conversational AI' | 'Language AI';
  summary: string;
  problemStatement: string;
  solution: string;
  features: string[];
  technologies: string[];
  githubUrl: string;
  featured?: boolean;
}

export interface ExperienceItem {
  id: string;
  role: string;
  category: string;
  summary: string;
  highlights: string[];
}

export interface JourneyMilestone {
  id: string;
  stage: 'Academic' | 'Certifications' | 'Projects' | 'Internship' | 'Hackathons';
  title: string;
  subtitle: string;
  summary: string;
  details: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  provider: string;
  domain: string;
  focusPoints: string[];
}

export interface AchievementItem {
  id: string;
  title: string;
  distinction?: string;
  context: string;
  category: 'Hackathon Finalist' | 'Hackathons' | 'Technical Challenges';
  summary: string;
}

export const PERSONAL_INFO = {
  name: 'Ananthika V R',
  role: 'B.Tech Information Technology Student',
  year: 'Second Year',
  cgpa: '8.9',
  college: 'KPR Institute of Engineering and Technology',
  location: 'Coimbatore, Tamil Nadu',
  email: 'ananthika212@gmail.com',
  linkedin: 'https://linkedin.com/in/ananthika-v-r-25811b361',
  github: 'https://github.com/ananthika211',
  heroHeading: "Hi, I'm Ananthika V R",
  tagline: 'Turning Ideas Into Intelligent Digital Experiences.',
  portraitImage: `${import.meta.env.BASE_URL}assets/aistudio/WhatsApp_Image_2026-12-11_at_7.15.37_AM_246f10ec.jpeg`,
  resumePdfUrl: `${import.meta.env.BASE_URL}Ananthika_VR_Resume.pdf`,
};

export const ANIMATED_ROLES: string[] = [
  'AI Enthusiast',
  'Developer',
  'Technology Explorer',
  'Creative Thinker',
];

export const INTEREST_AREAS = [
  {
    id: 'ai',
    title: 'Artificial Intelligence',
    detail: 'Designing practical AI-driven applications, conversational interfaces, and predictive intelligence.',
  },
  {
    id: 'cybersecurity',
    title: 'Cybersecurity',
    detail: 'Exploring network defense, cloud security fundamentals, and next-generation firewall architectures.',
  },
  {
    id: 'emerging-tech',
    title: 'Emerging Technologies',
    detail: 'Experimenting with modern AI workflows, prompt engineering, and rapid prototyping platforms.',
  },
  {
    id: 'web-dev',
    title: 'Web Development',
    detail: 'Crafting responsive, accessible digital interfaces with clean engineering and fluid visual design.',
  },
  {
    id: 'video-editing',
    title: 'Video Editing',
    detail: 'Blending visual storytelling, rhythm, and post-production polish using modern creative tools.',
  },
];

export const SKILL_CATEGORIES = [
  'All',
  'Programming',
  'AI Tools',
  'Creative Tools',
  'Technical',
  'Other',
] as const;

export type SkillCategoryFilter = (typeof SKILL_CATEGORIES)[number];

export const SKILLS: SkillItem[] = [
  {
    id: 'c-lang',
    name: 'C',
    category: 'Programming',
    levelNote: 'Core Foundations',
    description: 'Structured problem solving, memory concepts, and algorithmic fundamentals.',
    iconKey: 'c',
  },
  {
    id: 'python',
    name: 'Python',
    category: 'Programming',
    levelNote: 'AI & Scripting',
    description: 'Building AI applications, automation scripts, and data analysis workflows.',
    iconKey: 'python',
  },
  {
    id: 'java',
    name: 'Java',
    category: 'Programming',
    levelNote: 'Learning',
    description: 'Expanding object-oriented programming and backend software engineering foundations.',
    iconKey: 'java',
  },
  {
    id: 'matlab',
    name: 'MATLAB',
    category: 'Technical',
    levelNote: 'Analytical Computing',
    description: 'Statistical analysis, numerical modeling, and technical computation.',
    iconKey: 'matlab',
  },
  {
    id: 'google-ai-studio',
    name: 'Google AI Studio',
    category: 'AI Tools',
    levelNote: 'Rapid AI Prototyping',
    description: 'Designing prompts, testing model workflows, and building AI-powered prototypes.',
    iconKey: 'aistudio',
  },
  {
    id: 'claude-cowork',
    name: 'Claude Cowork',
    category: 'AI Tools',
    levelNote: 'Collaborative AI',
    description: 'Accelerating technical exploration, ideation, and structured problem solving.',
    iconKey: 'claude',
  },
  {
    id: 'adobe-firefly',
    name: 'Adobe Firefly',
    category: 'AI Tools',
    levelNote: 'Generative Visuals',
    description: 'Creating visual concepts and generative media assets for digital projects.',
    iconKey: 'firefly',
  },
  {
    id: 'canva',
    name: 'Canva',
    category: 'Creative Tools',
    levelNote: 'Visual Design',
    description: 'Designing clean presentations, hackathon decks, and digital visual layouts.',
    iconKey: 'canva',
  },
  {
    id: 'lightroom',
    name: 'Lightroom',
    category: 'Creative Tools',
    levelNote: 'Color & Visuals',
    description: 'Color grading, tonal refinement, and visual asset enhancement.',
    iconKey: 'lightroom',
  },
  {
    id: 'prompt-engineering',
    name: 'Prompt Engineering',
    category: 'Other',
    levelNote: 'AI Interaction',
    description: 'Crafting structured, reliable prompts for accurate reasoning and generative outputs.',
    iconKey: 'prompt',
  },
  {
    id: 'vibe-coding',
    name: 'Vibe Coding',
    category: 'Other',
    levelNote: 'AI-Assisted Building',
    description: 'Iterating rapidly from idea to interactive digital product with AI-native workflows.',
    iconKey: 'vibe',
  },
  {
    id: 'video-editing',
    name: 'Video Editing',
    category: 'Other',
    levelNote: 'Visual Storytelling',
    description: 'Pacing, sequencing, and editing engaging digital video narratives.',
    iconKey: 'video',
  },
];

export const PROJECT_CATEGORIES = [
  'All',
  'AI & Transit',
  'Conversational AI',
  'Language AI',
] as const;

export type ProjectCategoryFilter = (typeof PROJECT_CATEGORIES)[number];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'routeiq',
    title: 'RouteIQ',
    subtitle: 'AI-Powered Public Transport Crowd Intelligence',
    category: 'AI & Transit',
    summary:
      'An intelligent public transit decision support concept designed to predict passenger congestion, compare transit routes, and recommend balanced alternatives for smoother urban commuting.',
    problemStatement:
      'Public transit commuters frequently encounter unpredictable overcrowding during peak hours without clear visibility into crowd levels or less congested alternative routes.',
    solution:
      'RouteIQ analyzes historical passenger patterns to forecast crowd intensity, identify peak congestion windows, compare routes side-by-side, and optimize passenger distribution through smart alternative recommendations.',
    features: [
      'Crowd prediction across transit corridors',
      'Side-by-side route comparison',
      'Alternative route recommendations during congestion',
      'Historical passenger data analysis',
      'Peak-hour identification',
      'Passenger distribution optimization',
    ],
    technologies: ['Python', 'AI Analytics', 'Crowd Forecasting', 'Route Optimization'],
    githubUrl: 'https://github.com/ananthika211',
    featured: true,
  },
  {
    id: 'faq-chatbot',
    title: 'FAQ Chatbot',
    subtitle: 'AI-Powered Instant Response Assistant',
    category: 'Conversational AI',
    summary:
      'A conversational FAQ assistant built during my Artificial Intelligence Internship to interpret user questions and deliver accurate, instant responses.',
    problemStatement:
      'Visitors and users searching through static FAQ lists often struggle to quickly locate specific answers tailored to how they phrase their questions.',
    solution:
      'Built an AI-powered conversational assistant that maps natural user queries to relevant answers immediately, streamlining information access.',
    features: [
      'AI-powered instant responses to user queries',
      'Structured intent understanding and answer retrieval',
      'Clean, responsive conversational flow',
    ],
    technologies: ['Python', 'Natural Language Processing', 'AI Integration'],
    githubUrl: 'https://github.com/ananthika211',
  },
  {
    id: 'language-translation-tool',
    title: 'Language Translation Tool',
    subtitle: 'Multilingual Text Translation System',
    category: 'Language AI',
    summary:
      'A practical multilingual translation application developed during my Artificial Intelligence Internship to translate text cleanly across multiple languages.',
    problemStatement:
      'Communicating and reading content across diverse regional and global languages introduces friction when users lack fast, clean multilingual conversion tools.',
    solution:
      'Created a focused translation application enabling smooth multilingual text translation with straightforward input/output handling.',
    features: [
      'Multilingual text translation across language pairs',
      'Accessible interface for quick text conversion',
      'Built for fast, reliable everyday translation workflows',
    ],
    technologies: ['Python', 'Multilingual AI', 'Text Processing'],
    githubUrl: 'https://github.com/ananthika211',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'ai-intern',
    role: 'Artificial Intelligence Intern',
    category: 'Internship Experience',
    summary:
      'Gained hands-on experience designing and building practical AI-driven tools with a focus on natural language interaction and multilingual utility.',
    highlights: [
      'Developed an FAQ chatbot capable of delivering instant AI-powered responses.',
      'Built a multilingual language translation tool for seamless cross-language text conversion.',
      'Worked on AI-powered applications from concept prototyping through functional implementation.',
    ],
  },
];

export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    id: 'journey-academic',
    stage: 'Academic',
    title: 'B.Tech in Information Technology',
    subtitle: 'KPR Institute of Engineering and Technology · Second Year · 8.9 CGPA',
    summary:
      'Building a strong engineering foundation in programming, data structures, networking, and emerging digital technologies in Coimbatore, Tamil Nadu.',
    details: [
      'Current academic standing: 8.9 CGPA',
      'Core focus: Artificial Intelligence, Cybersecurity, Web Development, and Emerging Technologies',
      'Hands-on learning across C, Python, Java (Learning), and MATLAB',
    ],
  },
  {
    id: 'journey-certifications',
    stage: 'Certifications',
    title: 'Networking, Cybersecurity & Technical Computing',
    subtitle: 'Cisco · Fortinet NSE 1 & NSE 2 · MATLAB',
    summary:
      'Completed industry-aligned introductory certifications across network simulation, cloud & cyber defense, firewalls, and statistical analysis.',
    details: [
      'Getting Started with Cisco Packet Tracer',
      'Cyber Security and Cloud Fundamentals (NSE 1)',
      'Introduction to Next Generation Firewall (NSE 2)',
      'Statistics Onramp (MATLAB)',
    ],
  },
  {
    id: 'journey-internship',
    stage: 'Internship',
    title: 'Artificial Intelligence Intern',
    subtitle: 'Applied Conversational & Multilingual AI',
    summary:
      'Translated AI concepts into functional applications designed for instant question answering and cross-language communication.',
    details: [
      'Developed an FAQ chatbot with AI-powered instant responses',
      'Built a multilingual language translation tool',
      'Worked on AI-powered applications end to end',
    ],
  },
  {
    id: 'journey-projects',
    stage: 'Projects',
    title: 'AI & Public Transit Intelligence Projects',
    subtitle: 'RouteIQ · FAQ Chatbot · Language Translation Tool',
    summary:
      'Designed and implemented focused solutions solving crowd prediction in urban public transport and language/information accessibility.',
    details: [
      'RouteIQ – AI-Powered Public Transport Crowd Intelligence',
      'FAQ Chatbot – AI-powered instant responses',
      'Language Translation Tool – Multilingual text translation',
    ],
  },
  {
    id: 'journey-hackathons',
    stage: 'Hackathons',
    title: 'Hackathons & Competitive Technical Events',
    subtitle: 'Multiple National & Institutional Challenges',
    summary:
      'Collaborated and competed in rapid ideation, AI prompting, web engineering, and cybersecurity Capture The Flag events.',
    details: [
      'HackACE 2026 – Finalist & HackNIMA 2026 – Finalist',
      'Adobe University Hackathon, Prompt-X, Capture The Flag',
      "Mind Forage'26 & Webvision",
    ],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'cisco-packet-tracer',
    title: 'Getting Started with Cisco Packet Tracer',
    provider: 'Cisco Networking Academy',
    domain: 'Networking Simulation',
    focusPoints: [
      'Virtual network topology modeling and device connectivity',
      'Packet flow visualization and foundational network troubleshooting',
    ],
  },
  {
    id: 'nse-1',
    title: 'Cyber Security and Cloud Fundamentals (NSE 1)',
    provider: 'Fortinet Training Institute',
    domain: 'Cybersecurity & Cloud',
    focusPoints: [
      'Modern threat landscape awareness and foundational cyber defense concepts',
      'Cloud security principles and shared responsibility fundamentals',
    ],
  },
  {
    id: 'nse-2',
    title: 'Introduction to Next Generation Firewall (NSE 2)',
    provider: 'Fortinet Training Institute',
    domain: 'Network Security',
    focusPoints: [
      'Evolution of firewall inspection beyond basic packet filtering',
      'Application-aware policy controls and enterprise perimeter defense',
    ],
  },
  {
    id: 'matlab-stats',
    title: 'Statistics Onramp',
    provider: 'MATLAB (MathWorks)',
    domain: 'Statistical Computing',
    focusPoints: [
      'Exploratory data analysis, distributions, and statistical computation in MATLAB',
      'Applying quantitative methods to real technical datasets',
    ],
  },
];

export const ACHIEVEMENT_CATEGORIES = [
  'All',
  'Hackathon Finalist',
  'Hackathons',
  'Technical Challenges',
] as const;

export type AchievementCategoryFilter = (typeof ACHIEVEMENT_CATEGORIES)[number];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'hackace-2026',
    title: 'HackACE 2026',
    distinction: 'Finalist',
    context: 'Competitive Hackathon',
    category: 'Hackathon Finalist',
    summary:
      'Advanced to the finalist stage at HackACE 2026, collaborating under tight timelines to pitch and build a working solution.',
  },
  {
    id: 'hacknima-2026',
    title: 'HackNIMA 2026',
    distinction: 'Finalist',
    context: 'Competitive Hackathon',
    category: 'Hackathon Finalist',
    summary:
      'Selected as a finalist at HackNIMA 2026 for designing an innovative, practical technology prototype.',
  },
  {
    id: 'adobe-hackathon',
    title: 'Adobe University Hackathon',
    context: 'University Innovation Challenge',
    category: 'Hackathons',
    summary:
      'Participated in the Adobe University Hackathon exploring creative digital problem-solving and modern user experiences.',
  },
  {
    id: 'prompt-x',
    title: 'Prompt-X',
    context: 'Prompt Engineering Event',
    category: 'Technical Challenges',
    summary:
      'Competed in structured AI prompt design, crafting clear, repeatable prompts for precise model reasoning.',
  },
  {
    id: 'ctf',
    title: 'Capture The Flag',
    context: 'Cybersecurity Challenge',
    category: 'Technical Challenges',
    summary:
      'Tackled practical cybersecurity puzzles and security analysis challenges in a Capture The Flag format.',
  },
  {
    id: 'mind-forage-26',
    title: "Mind Forage'26",
    context: 'Technical & Ideation Event',
    category: 'Technical Challenges',
    summary:
      "Participated in Mind Forage'26, applying analytical thinking and technical ideation to real-world prompts.",
  },
  {
    id: 'webvision',
    title: 'Webvision',
    context: 'Web Design & Development Event',
    category: 'Technical Challenges',
    summary:
      'Showcased responsive frontend design and clean user interface craft in the Webvision web event.',
  },
];
