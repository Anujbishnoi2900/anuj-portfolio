export const siteConfig = {
  name: 'Anuj',
  role: 'Full Stack Developer',
  email: 'anujbeniwal96929@gmail.com',
  phone: '+91 9306196929',
  whatsappNumber: '919306196929',
  qualification: 'B.Com • MBA Final Year',
  experience: '1 Year Experience',
  location: 'India',
  // Resume is live at /public/resume-anuj-bishnoi.pdf — View/Download buttons
  // now appear automatically in the navbar and About section. Set this back
  // to null any time to revert to the "Resume Coming Soon" placeholder.
  resumeUrl: 'https://anujdev.site/resume-anuj-bishnoi.pdf' as string | null,
  links: {
    github: 'https://github.com/Anujbishnoi2900',
    linkedin: 'https://www.linkedin.com/in/anuj-bishnoi-a42826317',
    whatsapp: 'https://wa.me/919306196929?text=Hi%20Anuj%2C%20I%20visited%20your%20portfolio%20and%20want%20to%20discuss%20a%20project.',
    email: 'mailto:anujbeniwal96929@gmail.com',
  },
  stack: [
    'React.js',
    'Node.js',
    'Express.js',
    'MySQL',
    'Docker',
    'Kubernetes',
    'CI/CD',
    'WebSocket',
    'Redis',
    'REST APIs',
    'EJS',
    'MongoDB',
  ],
  highlights: [
    { label: 'Build Focus', value: 'Premium web apps' },
    { label: 'Preferred Stack', value: 'React + Node + MySQL' },
    { label: 'Contact', value: 'WhatsApp & Email' },
  ],
  services: [
    {
      number: '01',
      title: 'Premium Frontend Interfaces',
      description:
        'Clean landing pages, admin dashboards, and responsive UI with smooth interactions and stronger visual polish.',
    },
    {
      number: '02',
      title: 'Backend & API Development',
      description:
        'Node.js, Express.js, authentication flows, business logic, CRUD modules, REST APIs, WebSockets, and background workers.',
    },
    {
      number: '03',
      title: 'Realtime & Data Layer',
      description:
        'MySQL-driven apps with Redis caching, WebSocket flows, structured database design, and queue or worker handling.',
    },
    {
      number: '04',
      title: 'Deployment & Project Delivery',
      description:
        'From local development to polished deployment — I focus on making the product usable, scalable, and client-ready.',
    },
  ],
  projects: [
    {
      title: 'HRMS Pro',
      category: 'Enterprise HRMS Platform',
      summary:
        'Production-grade HR management system with separate Admin Panel and Employee Portal. Covers attendance tracking, leave management, holiday calendar, payroll flows, leave approvals, overtime, and role-based dashboards — all in one system.',
      meta: 'Built on Node.js with MySQL for structured data, Redis for caching, WebSocket for real-time updates, and background Worker processes for heavy operations.',
      stack: ['Node.js', 'Express', 'MySQL', 'Redis', 'WebSocket', 'Worker'],
      accent: 'from-cyan-400/25 via-violet-500/20 to-fuchsia-500/25',
      links: {
        live: null as string | null,
        github: null as string | null,
        caseStudy: null as string | null,
        video: null as string | null,
      },
      images: [
        '/images/projects/hrms-login.png',
        '/images/projects/hrms-employees.png',
        '/images/projects/hrms-attendance.png',
        '/images/projects/hrms-leaves.png',
        '/images/projects/hrms-holidays.png',
        '/images/projects/hrms-employee-dashboard.png',
        '/images/projects/hrms-employee-leaves.png',
      ],
    },
    {
      title: 'WhatsApp Broadcast Pro',
      category: 'Bulk Messaging Dashboard',
      summary:
        'Full-featured WhatsApp broadcast platform for managing students, batches, message templates, and broadcast campaigns. Supports real-time connection status, message queue, delivery tracking, and full message history logs.',
      meta: 'Built with React and Node.js using MySQL for structured student, batch, and template data. Includes WebSocket for live WhatsApp connection state and worker-based message queuing.',
      stack: ['React', 'Node.js', 'MySQL', 'WebSocket', 'Worker', 'Template Engine'],
      accent: 'from-emerald-400/25 via-sky-500/20 to-indigo-500/25',
      links: {
        live: null as string | null,
        github: null as string | null,
        caseStudy: null as string | null,
        video: null as string | null,
      },
      images: [
        '/images/projects/broadcast-dashboard.png',
        '/images/projects/broadcast-students.png',
        '/images/projects/broadcast-batches.png',
        '/images/projects/broadcast-templates.png',
        '/images/projects/broadcast-create.png',
        '/images/projects/broadcast-history.png',
        '/images/projects/broadcast-whatsapp.png',
      ],
    },
    {
      title: 'Removalist Near Me',
      category: 'Moving & Relocation Platform',
      summary:
        'Frontend redesign and development of a professional moving services platform serving the Australian market. The platform connects users with verified removalists, enables quote requests, and provides a business dashboard for service providers to manage jobs, quotes, and customers.',
      meta: 'Built with React.js and Next.js — focused on responsive UI, component architecture, performance optimisation, and converting Figma designs into production-ready interfaces. Delivered measurable improvements in page load speed and user engagement.',
      stack: ['React.js', 'Next.js', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'Responsive Design', 'Git & GitHub'],
      accent: 'from-red-500/25 via-blue-600/20 to-indigo-500/25',
      role: 'Frontend Developer',
      links: {
        live: null as string | null,
        github: null as string | null,
        caseStudy: null as string | null,
        video: null as string | null,
      },
      contributions: [
        'Redesigned the complete frontend UI for a modern, professional look across all pages',
        'Built fully responsive layouts optimised for desktop, tablet, and mobile',
        'Developed reusable React component library for scalable, maintainable code',
        'Implemented the business dashboard UI with job tracking, quotes, and customer views',
        'Optimised page performance using Next.js SSR, lazy loading, and image optimisation',
        'Improved visual hierarchy, typography, and spacing for better readability and conversion',
        'Built service showcase sections, contact forms, and conversion-focused CTA areas',
        'Ensured cross-browser compatibility and WCAG accessibility standards',
      ],
      impact: [
        { value: '40%', label: 'Faster Page Load' },
        { value: '500+', label: 'Verified Movers' },
        { value: '5K+', label: 'Moves Tracked' },
        { value: '4.9★', label: 'Avg Rating' },
      ],
      images: [
        '/images/projects/removalist-home.png',
        '/images/projects/removalist-login.png',
        '/images/projects/removalist-dashboard.png',
      ],
    },
  ],
  metrics: [
    { value: '3+', label: 'Projects Delivered' },
    { value: '10+', label: 'Technologies' },
    { value: '100%', label: 'Responsive Design' },
    { value: '1yr', label: 'Full Stack XP' },
  ],
  workProcess: [
    {
      icon: 'Search',
      title: 'Understand the Problem First',
      description:
        'Every project starts with scoping the real requirement — not just the UI, but the data, the edge cases, and how the system needs to scale.',
    },
    {
      icon: 'Layers',
      title: 'Frontend Polish, Backend Substance',
      description:
        'I focus on projects that need both clean frontend polish and solid backend structure — not just a surface-level UI.',
    },
    {
      icon: 'LayoutDashboard',
      title: 'Dashboards & Business Systems',
      description:
        'Most of my work is in dashboards, management systems, and business tools where performance and clarity both matter.',
    },
    {
      icon: 'ShieldCheck',
      title: 'Honest, Real Project Work',
      description:
        'Real project screenshots and real contact details — no filler content, no fake-looking portfolio padding.',
    },
  ],
} as const;
