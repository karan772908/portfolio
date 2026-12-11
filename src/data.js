// ============================================================
//  EDIT THIS FILE to update your portfolio content.
//  Everything on the site is generated from the data below.
// ============================================================

export const profile = {
  name: 'Karan Kumar',
  initials: 'KK',
  roles: [
    'Full Stack Developer',
    'MERN Stack Engineer',
    'AI Automation Engineer',
    'Problem Solver',
  ],
  location: 'Bengaluru, India',
  email: 'karan048kumar@gmail.com',
  phone: '+91-9470992537',
  summary:
    'Full Stack Developer working across the MERN stack. I build AI-driven platforms with Gemini AI, secure authentication and automated pipelines, and I care about fast frontends, clean APIs and well-indexed databases.',
  resume: '/Karan_Kumar_Resume.pdf',
  // TODO: replace the GitHub and LeetCode links with your real profile URLs
  socials: {
    linkedin: 'https://linkedin.com/in/karan0077/',
    github: 'https://github.com/',
    leetcode: 'https://leetcode.com/',
  },
};

export const stats = [
  { value: 200, suffix: '+', label: 'DSA problems solved' },
  { value: 1200, suffix: '+', label: 'Resumes processed / month' },
  { value: 45, suffix: '%', label: 'Query latency cut' },
  { value: 8.15, suffix: '', label: 'CGPA', decimals: 2 },
];

export const experience = [
  {
    role: 'AI Automation Engineer Intern',
    company: 'Novus Learning Pvt. Ltd (Deeksha Vedantu)',
    period: 'Sep 2026 – Present',
    current: true,
    points: [
      'Building full-stack EdTech products alongside AI automation workflows, including an Asset Management system and a Pedagogy platform.',
      'Shipping end-to-end features across frontend, backend and database layers.',
      'Automating repetitive academic and operational workflows with AI.',
    ],
    tags: ['MERN', 'AI Automation', 'EdTech'],
  },
  {
    role: 'Full Stack Developer Intern',
    company: 'Xylofy AI',
    period: 'Mar 2026 – Jul 2026',
    points: [
      'Delivered freelance client web projects end-to-end on the MERN stack, from requirements to deployment.',
      'Optimised component rendering and asset loading to improve page load and render speed.',
      'Built reusable React components and backend APIs that sped up delivery across client projects.',
      'Worked directly with clients to scope features, fix bugs and ship on tight timelines.',
    ],
    tags: ['React', 'Node.js', 'Performance', 'Client work'],
  },
];

export const projects = [
  {
    title: 'AI-Powered Interview Preparation Platform',
    category: 'AI',
    featured: true,
    description:
      'Full-stack platform that scores resumes with Gemini AI, matches them against job descriptions, surfaces skill gaps and generates tailored interview questions.',
    metrics: [
      { k: '1,200+', v: 'resumes / month' },
      { k: '92%', v: 'keyword-match accuracy' },
      { k: '<3s', v: 'question generation' },
      { k: '−45%', v: 'query latency' },
    ],
    highlights: [
      'Chained AI prompts map resumes to JDs across 15+ competency areas',
      'Token auth with role-based access across three user tiers',
      'Puppeteer PDF generation: formatting time from 20 min to under 2 min',
      'Normalised MongoDB schemas with compound indexes across six collections',
    ],
    stack: ['React.js', 'Node.js', 'MongoDB', 'Gemini AI', 'Puppeteer'],
    // TODO: add your live demo / GitHub URLs
    demo: '',
    code: '',
    note: 'Demo login: test@test.com / test',
  },
  {
    title: 'Job Portal Website',
    category: 'Full Stack',
    description:
      'Responsive job portal with real-time search and filters, plus secured APIs for postings, applications and employer profiles.',
    metrics: [
      { k: '1,000+', v: 'listings searchable' },
      { k: '<300ms', v: 'filter response' },
      { k: '300+', v: 'concurrent users' },
      { k: '−38%', v: 'initial load time' },
    ],
    highlights: [
      'Real-time search and filtering across listings',
      'Secured endpoints for postings, applications and employers',
      'React Hooks + memoisation cut re-renders by 50%',
    ],
    stack: ['React.js', 'Node.js', 'Express', 'MongoDB'],
    demo: '',
    code: '',
  },
  {
    title: 'EdTech Asset Management System',
    category: 'Full Stack',
    description:
      'Internal system at Novus Learning for tracking and managing institutional assets, built end-to-end across frontend, backend and database.',
    highlights: ['In progress at Novus Learning', 'End-to-end ownership'],
    stack: ['MERN', 'REST APIs', 'RBAC'],
    demo: '',
    code: '',
    wip: true,
  },
  {
    title: 'AI Pedagogy & Workflow Automation',
    category: 'AI',
    description:
      'Pedagogy platform with AI automations that remove repetitive academic and operational work for educators and staff.',
    highlights: ['In progress at Novus Learning', 'Prompt engineering + automation'],
    stack: ['Node.js', 'React', 'LLMs', 'Automation'],
    demo: '',
    code: '',
    wip: true,
  },
];

export const skills = [
  { group: 'Languages', items: ['JavaScript', 'Python', 'C++', 'C', 'SQL', 'TypeScript (learning)'] },
  { group: 'Frontend', items: ['React.js', 'Redux', 'HTML5', 'CSS3', 'Tailwind CSS', 'Bootstrap', 'Responsive Design'] },
  { group: 'Backend', items: ['Node.js', 'Express.js', 'REST APIs', 'GraphQL (familiar)', 'OAuth', 'Token Auth', 'RBAC'] },
  { group: 'Data', items: ['MongoDB', 'MySQL', 'Firebase', 'Schema Indexing', 'Query Optimisation'] },
  { group: 'AI & Automation', items: ['Gemini AI', 'Prompt Engineering', 'Puppeteer', 'AI Workflows'] },
  { group: 'Tools', items: ['Git', 'GitHub', 'Docker', 'AWS (basics)', 'Postman', 'VS Code', 'Figma', 'CI/CD'] },
];

export const education = {
  degree: 'B.E., Information Science and Engineering',
  school: 'Sir M Visvesvaraya Institute of Technology, Bangalore',
  period: 'Dec 2022 – 2026',
  score: 'CGPA 8.15 / 10',
};

export const certifications = [
  { name: 'Full Stack Web Development', by: 'IntrnForte', year: '2024' },
  { name: 'Software Engineering Virtual Experience', by: 'Accenture Forage', year: '2025' },
];

export const achievements = [
  'Solved 200+ coding problems on LeetCode and GFG.',
  'Managed a theatre club budget of over ₹50,000, handling sponsorships and cutting event costs.',
  'Led student teams for cultural events; part of a theatre production that placed 2nd at an inter-college competition.',
];
