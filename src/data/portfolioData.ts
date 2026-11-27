export type ProjectCategory = 'all' | 'web' | 'studies';

export interface PortfolioProject {
  id: string;
  repoName: string;
  title: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  year: string;
  summary: string;
  architectureNote: string;
  techStack: string[];
  githubUrl: string;
  liveDemoUrl?: string;
  featured: boolean;
  files: string[];
  highlights: string[];
  mockupType: 'blooddms' | 'weather' | 'wvsu' | 'anthology' | 'personal' | 'mountains';
}

export interface SkillGroup {
  id: string;
  index: string;
  title: string;
  description: string;
  items: {
    name: string;
    context: string;
  }[];
}

export interface CapstoneMilestone {
  index: string;
  title: string;
  courseContext: string;
  description: string;
  deliverables: string[];
  repoUrl: string;
}

export const PROFILE = {
  name: 'Hearty Esteva',
  handle: 'hearty28',
  role: 'Web Developer & CIT 240 Open Source Student',
  institution: 'West Visayas State University',
  location: 'Iloilo, Philippines',
  email: 'heartesteva28@gmail.com',
  githubUrl: 'https://github.com/hearty28',
  avatarUrl: '/assets/aistudio/70f5bd38-e081-48ce-8f17-f403d40d22ed_c7a090da.jfif',
  headline: 'Building clear, resilient web systems from semantic markup to dynamic web apps.',
  bio: 'I am an information technology student and developer at West Visayas State University focused on open source web architecture, accessible HTML5 interfaces, and practical database-driven applications.',
  careerGoal:
    'Focused on shipping reliable web software, maintaining clean public repositories, and contributing thoughtful frontend engineering to civic and community platforms.',
};

export const HERO_METRICS = [
  { label: 'Public Repositories', value: '9', detail: 'Active on github.com/hearty28' },
  { label: 'Core Stack', value: '5', detail: 'HTML5, CSS3, JS, PHP, MySQL' },
  { label: 'Featured Capstone', value: 'blooddms', detail: 'Blood Donor Management System' },
  { label: 'Course Track', value: 'CIT 240', detail: 'Open Source Programming' },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'languages',
    index: '01',
    title: 'Core Languages',
    description: 'Semantic document structure, server-side scripting, and interactive client logic.',
    items: [
      { name: 'HTML5', context: 'Semantic landmarks & accessibility' },
      { name: 'CSS3', context: 'Flexbox, Grid & responsive media queries' },
      { name: 'PHP', context: 'Server-side auth & request workflows' },
      { name: 'JavaScript', context: 'DOM state & async client interactions' },
    ],
  },
  {
    id: 'frontend',
    index: '02',
    title: 'Interface & Layout',
    description: 'Responsive multi-page layouts engineered for desktop, tablet, and mobile viewports.',
    items: [
      { name: 'Responsive Grid', context: 'Adaptive breakpoints without overflow' },
      { name: 'Bootstrap', context: 'Rapid layout scaffolding & components' },
      { name: 'Design Systems', context: 'Consistent spacing & typographic scale' },
      { name: 'UI Architecture', context: 'Admin dashboards & multi-view portals' },
    ],
  },
  {
    id: 'backend',
    index: '03',
    title: 'Data & Server Workflows',
    description: 'Relational data modeling and structured state transitions for civic applications.',
    items: [
      { name: 'MySQL', context: 'Donor records, inventory & blood requests' },
      { name: 'Session Auth', context: 'Role-gated administrative routes' },
      { name: 'Form Validation', context: 'Sanitized submission & error handling' },
      { name: 'REST Endpoints', context: 'Public API integration & JSON feeds' },
    ],
  },
  {
    id: 'opensource',
    index: '04',
    title: 'Open Source & Tooling',
    description: 'Version control discipline, clean repository documentation, and public deployment.',
    items: [
      { name: 'Git & GitHub', context: 'Structured commits & branch history' },
      { name: 'GitHub Pages', context: 'Static site hosting & root publishing' },
      { name: 'Documentation', context: 'Setup guides & project READMEs' },
      { name: 'Linux & CLI', context: 'Local development & environment tooling' },
    ],
  },
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'blooddms',
    repoName: 'blooddms',
    title: 'Blood Donor Management System',
    category: 'web',
    categoryLabel: 'Capstone Web App',
    year: '2025',
    summary:
      'A civic health web application designed to coordinate blood donation requests, verify accepted donations, and monitor stock availability through an administrative dashboard.',
    architectureNote:
      'Built around modular PHP handlers (auth_functions.php, admin_dashboard.php, blood_stocks_request.php) paired with dedicated CSS stylesheets and client-side JavaScript validation.',
    techStack: ['PHP', 'MySQL', 'CSS3', 'JavaScript'],
    githubUrl: 'https://github.com/hearty28/blooddms',
    featured: true,
    files: [
      'admin_dashboard.php',
      'auth_functions.php',
      'blood_request.php',
      'blood_requests.php',
      'blood_stocks_request.php',
      'accepted_donations.php',
      'admin-dashboard.css',
    ],
    highlights: [
      'Role-authenticated administrative portal for approving donor submissions',
      'Live blood stock request tracking and accepted donation ledger',
      'Modular PHP separation between authentication, request queues, and views',
    ],
    mockupType: 'blooddms',
  },
  {
    id: 'weather-forecast',
    repoName: 'weather-forecast',
    title: 'Weather Forecast App',
    category: 'web',
    categoryLabel: 'Responsive Web UI',
    year: '2024',
    summary:
      'A deployed meteorological dashboard presenting daily forecast conditions, 28° temperature snapshots, and clean responsive cards.',
    architectureNote:
      'Pairs semantic HTML5 markup with custom CSS3 layout rules and Bootstrap grid utilities, deployed live on Netlify.',
    techStack: ['HTML5', 'CSS3', 'Bootstrap'],
    githubUrl: 'https://github.com/hearty28/weather-forecast',
    liveDemoUrl: 'https://forecasting21.netlify.app/',
    featured: true,
    files: ['index.html', 'style.css', 'bootstrap/', 'img/'],
    highlights: [
      'Structured multi-card forecast overview with crisp visual hierarchy',
      'Responsive grid adaptation across desktop and handheld screens',
      'Deployed live via Netlify at forecasting21.netlify.app',
    ],
    mockupType: 'weather',
  },
  {
    id: 'final-proj',
    repoName: 'final-proj',
    title: 'Portfolio & Contact Anthology',
    category: 'web',
    categoryLabel: 'Multi-Page Web Site',
    year: '2024',
    summary:
      'A five-page static web portfolio connecting biography, coursework activities, family stories, and a dedicated contact directory through unified navigation.',
    architectureNote:
      'Demonstrates shared CSS architecture across linked HTML5 documents (index, about, activity, family, contact), deployed live on Netlify.',
    techStack: ['HTML5', 'CSS3', 'Bootstrap'],
    githubUrl: 'https://github.com/hearty28/final-proj',
    liveDemoUrl: 'https://heart-final-project.netlify.app/contact',
    featured: true,
    files: ['index.html', 'about.html', 'activity.html', 'family.html', 'contact.html', 'style.css'],
    highlights: [
      'Shared navigation and footer architecture across five linked HTML pages',
      'Dedicated contact and biography views with structured media assets',
      'Deployed live via Netlify at heart-final-project.netlify.app',
    ],
    mockupType: 'anthology',
  },
  {
    id: 'mountains',
    repoName: 'MOUNTAIN',
    title: 'Wanderlust — Mountain Showcase',
    category: 'studies',
    categoryLabel: 'CSS & Editorial Layout',
    year: '2024',
    summary:
      'A scenic alpine showcase exploring bold hero typography, atmospheric mountain framing, and custom CSS composition.',
    architectureNote:
      'Explores positioning, contrast balance, and viewport scaling using semantic HTML and custom stylesheets, hosted live on Netlify.',
    techStack: ['HTML5', 'CSS3'],
    githubUrl: 'https://github.com/hearty28/MOUNTAIN',
    liveDemoUrl: 'https://hearrrttt.netlify.app/',
    featured: true,
    files: ['index.html', 'style.css'],
    highlights: [
      'Expressive alpine hero composition with clean typographic hierarchy',
      'Contrast-checked overlay styling across scenic visual frames',
      'Deployed live via Netlify at hearrrttt.netlify.app',
    ],
    mockupType: 'mountains',
  },
  {
    id: 'wvsu',
    repoName: 'wvsu',
    title: 'WVSU Campus Showcase',
    category: 'web',
    categoryLabel: 'Institutional Web',
    year: '2024',
    summary:
      'An institutional web landing experience crafted for West Visayas State University, organizing academic highlights, campus identity, and navigation into an accessible layout.',
    architectureNote:
      'Combines clean semantic sections with Bootstrap responsive primitives and bespoke CSS styling for university branding.',
    techStack: ['HTML5', 'CSS3', 'Bootstrap'],
    githubUrl: 'https://github.com/hearty28/wvsu',
    featured: false,
    files: ['index.html', 'style.css', 'bootstrap/'],
    highlights: [
      'Accessible landmark structure built for clear campus information discovery',
      'Consistent typography and spacing aligned with institutional identity',
      'Lightweight asset structure ready for static deployment',
    ],
    mockupType: 'wvsu',
  },
  {
    id: 'hearty-s-website',
    repoName: 'hearty-s-website',
    title: 'Personal Journal & Culinary Edition',
    category: 'studies',
    categoryLabel: 'Frontend Foundations',
    year: '2024',
    summary:
      'An early handcrafted multi-page personal website exploring pure HTML5 and CSS3 page composition across dedicated pages for personal story, food, and family.',
    architectureNote:
      'Written without heavy framework overhead to build fluency in CSS cascade, box model spacing, and multi-file hyperlinking.',
    techStack: ['HTML5', 'CSS3'],
    githubUrl: 'https://github.com/hearty28/hearty-s-website',
    featured: false,
    files: ['index.html', 'about.html', 'food.html', 'family.html', 'contact.html', 'style.css'],
    highlights: [
      'Pure HTML5 and CSS3 implementation without external UI libraries',
      'Custom thematic pages including a dedicated culinary showcase',
      'Consistent layout framing shared through a single root stylesheet',
    ],
    mockupType: 'personal',
  },
];

export const CAPSTONE_SHOWCASE: CapstoneMilestone[] = [
  {
    index: '01',
    title: 'CIT 240 Open Source Portfolio Standard',
    courseContext: 'CIT 240 · Open Source Programming',
    description:
      'Engineered with semantic HTML5 landmarks, responsive Grid and Flexbox layouts, accessible keyboard navigation, and client-side filtering and theme controls.',
    deliverables: [
      'Semantic <header>, <nav>, <main>, <section>, <article>, and <footer> structure',
      'Mobile-first breakpoints with accessible drawer menu and smooth scrolling',
      'Live Light/Dark theme persistence and interactive category filtering',
    ],
    repoUrl: 'https://github.com/hearty28',
  },
  {
    index: '02',
    title: 'BloodDMS — Healthcare Web Workflow',
    courseContext: 'Capstone Deliverable · PHP & MySQL',
    description:
      'Designed to streamline how blood banks and administrators review donor eligibility, manage blood stock requests, and log accepted donations securely.',
    deliverables: [
      'Dedicated auth_functions.php layer for session verification',
      'Administrative dashboard tracking pending requests and stock levels',
      'Custom module stylesheets separating dashboard and request forms',
    ],
    repoUrl: 'https://github.com/hearty28/blooddms',
  },
  {
    index: '03',
    title: 'Public GitHub Repository Stewardship',
    courseContext: 'Version Control · Open Documentation',
    description:
      'Nine public repositories documenting steady progression from pure CSS visual studies and multi-page HTML sites to database-backed PHP applications.',
    deliverables: [
      'Clean repository naming and organized asset directories',
      'Iterative commit workflow and GitHub profile configuration',
      'Zero-dependency static builds ready for GitHub Pages deployment',
    ],
    repoUrl: 'https://github.com/hearty28?tab=repositories',
  },
];
