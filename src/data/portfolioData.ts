export type AppId = 'about' | 'projects' | 'skills' | 'contact' | 'resume' | 'chrome';

export interface TimelineEntry {
  id: string;
  period: string;
  role: string;
  organization: string;
  description: string;
  highlights: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  summary: string;
  techStack: string[];
  liveUrl: string;
  githubUrl: string;
  accentLabel: string;
  featured?: boolean;
}

export interface SkillItem {
  name: string;
  level: string;
  note?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  skills: SkillItem[];
}

export interface BrowserBookmark {
  id: string;
  title: string;
  url: string;
  description: string;
  category: 'Profile' | 'Project';
  projectId?: string;
}

export const portfolioData = {

  profile: {
    name: 'spidey',
    fullName: 'Satabish Gampala', // TODO: Add full name
    role: 'Full-Stack & Next.js Developer',
    tagline: 'First-year CS Student @ NIAT • Building with Next.js, TypeScript & GSAP',
    location: 'India', // TODO: Update city/country
    availability: 'Open to Internships & Collaborations',
    email: 'satabishgampala@gmail.com', // TODO: Replace with your real email address
    resumePath: '/resume.pdf', // Place your resume PDF in public/resume.pdf
    bio: "I'm Satabish, an aspiring techie and third-year student @ NIAT. I love building, breaking, and learning everything tech. Currently diving into Next.js and React with a focus on TypeScript and JavaScript. I've got a strong base in HTML, CSS, JavaScript, Python, and TypeScript, helping me bridge development and operations. Whether it's frontend, scripting, or full websites — I love solving problems and learning by doing.",
  },

  // TODO: Replace with your actual social profile URLs
  socials: {
    github: 'https://github.com/satabish',
    linkedin: 'https://www.linkedin.com/in/satabish',
    x: 'https://x.com/satabish',
    leetcodeUrl: 'https://leetcode.com/u/satabish/',
  },

  // Stats displayed in the About window
  achievements: [
    { count: 4, label: 'Certificates' },
    { count: 5, label: 'Real-world projects completed' },
    { count: 10, label: 'Attended Podcasts hosted by NxtWave' },
    { count: 4, label: 'Workshops' },
  ],

  // Skill bars in the About window
  aboutSkillBars: [
    { name: 'HTML & CSS', className: 'grow-it-1' },
    { name: 'JavaScript', className: 'grow-it-2' },
    { name: 'Reactjs & Next.js', className: 'grow-it-3' },
    { name: 'TypeScript', className: 'grow-it-4' },
    { name: 'Python', className: 'grow-it-5' },
  ],

  // TODO: Update with your education and experience entries
  timeline: [
    {
      id: 'niat',
      period: '2024 — Present',
      role: 'B.Tech / Computer Science Student',
      organization: 'NIAT (NxtWave Institute of Advanced Technologies)',
      description:
        'Focused on full-stack web engineering, data structures, Python scripting, and real-world product development.',
      highlights: ['Next.js & TypeScript', 'Database Design', 'Tech Workshops & Podcasts'],
    },
    {
      id: 'projects-lab',
      period: '2024 — Present',
      role: 'Independent Frontend & UI Builder',
      organization: 'Personal Lab & Open Source',
      description:
        'Designing interactive web experiences with React, Tailwind CSS, and GSAP animations.',
      highlights: ['OS-inspired Portfolio', 'Responsive UI Systems', 'REST API Integrations'],
    },
  ] satisfies TimelineEntry[],

  // TODO: Replace placeholders with your actual projects, GitHub links, and live demos
  projects: [
    {
      id: 'win11-portfolio',
      title: 'Windows 11 Crimson Desktop Portfolio',
      category: 'Interactive Web OS',
      summary:
        'An interactive Windows 11-inspired developer desktop built with Next.js App Router, draggable multi-window management, live taskbar search, and dark-crimson glassmorphism.',
      techStack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'GSAP'],
      liveUrl: 'https://example.com/win11-portfolio',
      githubUrl: 'https://github.com/satabish/win11-portfolio',
      accentLabel: 'OS UI • Featured',
      featured: true,
    },
    {
      id: 'Go-wild',
      title: 'Adventure and Travel',
      category: 'Full-Stack Productivity',
      summary:
        'A travelling website where an user can book hotels and adventure packages in predifined destinations.',
      techStack: ['NextJs', 'TypeScript', 'Tailwind CSS', 'MongoDB', 'Node Js'],
      liveUrl: 'https://go-wild-phi.vercel.app/',
      githubUrl: 'https://github.com/spidey-ES/Go-wild',
      accentLabel: 'Web App',
      featured: true,
    },
    {
      id: 'pyautomate-cli',
      title: 'Movie Monk',
      category: 'Movie Booking App',
      summary:
        'A user can book movie tickets online with interactive seat selection and online payment .',
      techStack: ['Next.js', 'TypeScript', 'MySQL', 'Tailwind CSS'],
      liveUrl: 'in progress',
      githubUrl: 'https://github.com/spidey-ES/Movie-Monk',
      accentLabel: 'Web App',
    },
    {
      id: 'querycraft-studio',
      title: 'QueryCraft SQL Visualizer',
      category: 'Developer Tooling',
      summary:
        'Interactive schema explorer and query snippet library for practicing joins, aggregations, and relational database modeling.',
      techStack: ['Next.js', 'TypeScript', 'MySQL', 'Tailwind CSS'],
      liveUrl: 'https://example.com/querycraft',
      githubUrl: 'https://github.com/satabish/querycraft-studio',
      accentLabel: 'Data & SQL',
    },
  ] satisfies ProjectItem[],

  // TODO: Customize your categorized skills matrix
  skillCategories: [
    {
      id: 'languages',
      title: 'Languages',
      subtitle: 'Core programming & scripting foundations',
      skills: [
        { name: 'TypeScript', level: 'Proficient', note: 'Strict typing & Next.js apps' },
        { name: 'JavaScript (ES6+)', level: 'Proficient', note: 'Async flows & DOM APIs' },
        { name: 'Python', level: 'Intermediate', note: 'Scripting & problem solving' },
        { name: 'HTML5 & CSS3', level: 'Proficient', note: 'Semantic layout & animations' },
      ],
    },
    {
      id: 'frontend',
      title: 'Frontend',
      subtitle: 'Component architecture & motion UI',
      skills: [
        { name: 'Next.js (App Router)', level: 'Active Focus', note: 'SSR, metadata & routing' },
        { name: 'React 19', level: 'Proficient', note: 'Hooks, state & modular UI' },
        { name: 'Tailwind CSS v4', level: 'Proficient', note: 'Design systems & responsive UI' },
      ],
    },
    {
      id: 'backend',
      title: 'Backend & Databases',
      subtitle: 'Data modeling & API integration',
      skills: [
        { name: 'Node.js', level: 'Intermediate', note: 'Tooling & API routes' },
        { name: 'REST APIs', level: 'Intermediate', note: 'Fetch, JSON & validation' },
        { name: 'MongoDB', level: 'Familiar', note: 'Local prototyping' },
      ],
    },
    {
      id: 'tools',
      title: 'Data Structures & Algorithms',
      subtitle: 'Problem solving, CS fundamentals & dev tools',
      skills: [
        { name: 'Git & GitHub', level: 'Proficient', note: 'Branching & collaboration' },
        { name: 'VS Code & DevTools', level: 'Proficient', note: 'Profiling & debugging' },
        { name: 'Data Structures', level: 'Learning', note: 'Arrays, maps & recursion' },
        { name: 'Linux / CLI', level: 'Intermediate', note: 'Shell & automation' },
      ],
    },
  ] satisfies SkillCategory[],

  // Bookmarks shown in the OS Chrome browser window
  bookmarks: [
    {
      id: 'bm-portfolio',
      title: 'Win11 Portfolio Showcase',
      url: 'https://portfolio.satabish.dev',
      description: 'Interactive Batman Crimson Windows 11 developer desktop built with Next.js.',
      category: 'Project',
      projectId: 'win11-portfolio',
    },
    {
      id: 'bm-devpulse',
      title: 'DevPulse Sprint Board',
      url: 'https://devpulse.satabish.dev',
      description: 'Kanban sprint planner with keyboard navigation and MySQL persistence.',
      category: 'Project',
      projectId: 'devpulse-tracker',
    },
    {
      id: 'bm-github',
      title: 'GitHub Profile',
      url: 'https://github.com/satabish',
      description: 'Repositories, commits, and open-source experiments.',
      category: 'Profile',
    },
    {
      id: 'bm-linkedin',
      title: 'LinkedIn Profile',
      url: 'https://www.linkedin.com/in/satabish',
      description: 'Education, certifications, and developer network.',
      category: 'Profile',
    },
    {
      id: 'bm-leetcode',
      title: 'LeetCode ↗',
      url: 'https://leetcode.com/u/satabish/',
      description: 'Data structures, algorithms, and daily problem-solving profile on LeetCode.',
      category: 'Profile',
    },
  ] satisfies BrowserBookmark[],
};
