export const siteConfig = {
  name: 'Anuj',
  role: 'Full Stack Developer',
  email: 'anujbishnoi93061@gmail.com',
  phone: '+91 9306196929',
  whatsappNumber: '919306196929',
  qualification: 'B.Com • MBA Final Year',
  experience: '2 Years Experience',
  location: 'Sirsa, Haryana, India',
  // Resume is live at /public/resume-anuj-bishnoi.pdf — View/Download buttons
  // now appear automatically in the navbar and About section. Set this back
  // to null any time to revert to the "Resume Coming Soon" placeholder.
  resumeUrl: '/resume-anuj-bishnoi.pdf',
  links: {
    github: 'https://github.com/Anujbishnoi2900',
    linkedin: 'https://www.linkedin.com/in/anuj-bishnoi-a42826317',
    whatsapp: 'https://wa.me/919306196929?text=Hi%20Anuj%2C%20I%20visited%20your%20portfolio%20and%20want%20to%20discuss%20a%20project.',
    email: 'mailto:anujbishnoi93061@gmail.com',
  },
  stack: [
    'React.js',
    'Node.js',
    'Express.js',
    'MySQL',
    'MongoDB',
    'React Router',
    'Vite',
    'Tailwind CSS',
    'Bootstrap',
    'EJS',
    'REST APIs',
    'Git & GitHub',
  ],
  highlights: [
    { label: 'Build Focus', value: 'Premium web apps' },
    { label: 'Preferred Stack', value: 'React + Node + MySQL' },
    { label: 'Contact', value: 'WhatsApp & Email' },
  ],
  // Work experience — pulled directly from resume
  experienceHistory: [
    {
      role: 'Full Stack Developer',
      company: 'Joxtel Tech Solution',
      period: '2025 — Present',
      location: 'Remote',
      points: [
        'Developed full-stack web applications using React.js, Node.js, Express.js, and MySQL.',
        'Built responsive UIs, integrated REST APIs, and optimized application performance.',
        'Contributed to the live Removalistnearme.au project using Git/GitHub.',
      ],
    },
  ],
  education: [
    {
      degree: 'Master of Business Administration (MBA)',
      school: 'Indira Gandhi National Open University (IGNOU)',
      period: '2024 — Present',
      note: 'Final Year',
    },
    {
      degree: 'Bachelor of Commerce (B.Com)',
      school: 'Chaudhary Devi Lal University, Sirsa, Haryana',
      period: '2021 — 2024',
    },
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
        'Node.js, Express.js, authentication & authorization flows, business logic, CRUD modules, and REST APIs.',
    },
    {
      number: '03',
      title: 'Database-Driven Applications',
      description:
        'MySQL and MongoDB-driven apps with structured schema design, optimized queries, and clean data modeling.',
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
      category: 'Human Resource Management System',
      summary:
        'Built a full-stack HRMS using React.js, Node.js, Express.js, and MySQL. Developed REST APIs and optimized MySQL for structured employee, attendance, and leave data.',
      meta: 'Node.js, Express.js, EJS, and MySQL power the backend, with a focus on clean REST API design and query optimization.',
      stack: ['Node.js', 'Express.js', 'EJS', 'MySQL'],
      accent: 'from-cyan-400/25 via-violet-500/20 to-fuchsia-500/25',
      links: {
        live: null,
        github: 'https://github.com/Anujbishnoi2900/employee-management-system',
        caseStudy: null,
        video: null,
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
        'Built a bulk messaging platform using React.js, Node.js, Express.js, and MySQL. Developed REST APIs and real-time campaign management features for broadcast messaging.',
      meta: 'React.js on the frontend with a Node.js + Express.js + MySQL backend, built for managing templates, batches, and live campaigns.',
      stack: ['React.js', 'Node.js', 'Express.js', 'MySQL'],
      accent: 'from-emerald-400/25 via-sky-500/20 to-indigo-500/25',
      links: {
        live: null,
        github: 'https://github.com/Anujbishnoi2900/whatsapp-broadcast',
        caseStudy: null,
        video: null,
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
        'Developed the frontend of a live removal services platform serving real customers — currently live in production for the Australian market.',
      meta: 'Built with React.js, Tailwind CSS, and REST APIs — focused on responsive UI, performance, and shipping production-ready features on an ongoing basis.',
      stack: ['React.js', 'Tailwind CSS', 'REST APIs'],
      accent: 'from-red-500/25 via-blue-600/20 to-indigo-500/25',
      role: 'Frontend Developer',
      links: {
        live: 'https://removalistnearme.au',
        github: null,
        caseStudy: null,
        video: null,
      },
      contributions: [
        'Built responsive UI and integrated REST APIs for production use',
        'Improved UI/UX and fixed bugs on an ongoing basis',
        'Shipped production-ready features for a live, real-customer platform',
        'Optimized performance across pages for a smoother user experience',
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
    { value: '2yr', label: 'Full Stack XP' },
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
};
