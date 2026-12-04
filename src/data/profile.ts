// All site content lives here. Edit this file to update the portfolio.
export const base = process.env.NEXT_PUBLIC_BASE_PATH || '';

export const profile = {
  name: 'Rupali Jat',
  title: 'Developer & AI Enthusiast',
  location: 'Indore, Madhya Pradesh, India',
  email: 'jatrupali4@gmail.com',
  github: 'https://github.com/rupali140',
  linkedin: 'https://www.linkedin.com/in/rupali-jat-846b0b247',
  resume: `${base}/Rupali_Jat_Resume.pdf`,
};

export const nav = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export type Project = {
  id: string; title: string; kind: string; description: string;
  features: string[]; stack: string[]; images: { src: string; alt: string }[];
  github: string; live: string; note?: string;
};

const img = (f: string) => `${base}/projects/${f}.webp`;

export const projects: Project[] = [
  {
    id: 'prep', title: 'AI Prep Bot', kind: 'Interview practice platform',
    description: 'A Flask web app that helps freshers practise for technical interviews, one question at a time, with feedback on every answer.',
    features: ['Sign up and log in with hashed passwords', 'Role-based interviews and timed MCQ practice', 'AI feedback when an API key is set, rule-based fallback otherwise', 'Private session history and progress per user'],
    stack: ['Python', 'Flask', 'SQLite', 'HTML', 'CSS'],
    images: [{ src: img('prep-1'), alt: 'AI Prep Bot landing page' }, { src: img('prep-2'), alt: 'AI Prep Bot timed Python quiz' }],
    github: 'https://github.com/rupali140/ai-interview-v2', live: 'https://ai-interview-v2.onrender.com',
  },
  {
    id: 'ledger', title: 'Expense Tracker', kind: 'The Ledger',
    description: 'A personal expense tracker styled like an accounting ledger book, built without a framework, backend or build step.',
    features: ['Income and expense entries with category and date', 'Running balance, like a chequebook register', 'Category-wise breakdown chart', 'Entries saved in the browser with localStorage'],
    stack: ['HTML', 'CSS', 'JavaScript', 'Chart.js'],
    images: [{ src: img('ledger-1'), alt: 'The Ledger showing totals, chart and entries (demo data)' }],
    github: 'https://github.com/rupali140/expense-tracker', live: 'https://rupali140.github.io/expense-tracker/',
    note: 'Screenshot uses demo entries.',
  },
  {
    id: 'sales', title: 'Sales AI Analytics', kind: 'Analytics dashboard',
    description: 'A dashboard that turns monthly sales data into KPIs, charts, written insights and a next-period revenue estimate.',
    features: ['CSV upload with validation', 'Revenue, profit and order charts with month filters', 'Linear-regression revenue estimate', 'Rule-based sales insights'],
    stack: ['Python', 'Streamlit', 'FastAPI', 'Pandas', 'NumPy', 'Plotly', 'SQLite'],
    images: [{ src: img('sales-1'), alt: 'Sales dashboard KPIs and insights' }, { src: img('sales-2'), alt: 'Sales dashboard revenue prediction and chart' }],
    github: 'https://github.com/rupali140/sales-ai-analytics', live: 'https://sales-ai-dashboard-4rdp.onrender.com',
  },
  {
    id: 'catering', title: 'Sanwriya Catering', kind: 'Business website',
    description: 'A website for a pure-vegetarian catering business, with a thali that fills up as you scroll and a menu visitors can build from.',
    features: ['Scroll-driven thali animation', '100-dish menu with a custom menu builder', 'Sample packages and gallery', 'Quote request form'],
    stack: ['HTML', 'CSS', 'JavaScript'],
    images: [{ src: img('catering-1'), alt: 'Sanwriya Catering mobile screens' }, { src: img('catering-2'), alt: 'Sanwriya Catering thali animation on mobile' }],
    github: 'https://github.com/rupali140/sanwriya-catering', live: 'https://rupali140.github.io/sanwriya-catering/',
  },
];

export const skillGroups = [
  { name: 'Languages', skills: ['Python', 'Java', 'JavaScript', 'C', 'C++', 'SQL'] },
  { name: 'Web', skills: ['HTML', 'CSS', 'Flask'] },
  { name: 'Data', skills: ['Pandas', 'Streamlit', 'MySQL', 'SQLite'] },
  { name: 'Tools', skills: ['Git', 'GitHub', 'Render'] },
];
export const coreSubjects = ['DBMS', 'Object-Oriented Programming', 'Operating Systems', 'Computer Networks'];

export const education = [
  { period: '2025 — June 2027 (expected)', degree: 'Master of Computer Applications', short: 'MCA', school: 'Acropolis Institute of Technology and Research, Indore', affiliation: 'RGPV', facts: [['1st semester CGPA', '8.20'], ['2nd semester CGPA', '7.92'], ['Class rank, 1st semester', '2nd']] },
  { period: '2022 — 2025', degree: 'Bachelor of Computer Applications', short: 'BCA', school: 'SCMIPS, Indore', affiliation: 'DAVV', facts: [['CGPA', '6.8']] },
];
