export const navItems = [
  { id: 'about', label: 'about' },
  { id: 'skills', label: 'skills' },
  { id: 'experience', label: 'experience' },
  { id: 'projects', label: 'projects' },
  { id: 'education', label: 'education' },
  { id: 'certifications', label: 'certifications' },
];

export const skillGroups = [
  { title: 'Front-End', scene: 'frontend', tags: ['HTML', 'CSS', 'JavaScript', 'React.js', 'Next.js'] },
  { title: 'Back-End & Databases', scene: 'backend', tags: ['Python', 'Java', 'PHP', 'SQL', 'Node.js', 'Java EE (JEE)', 'Django', '.NET Core', 'MySQL', 'PostgreSQL'] },
  { title: 'Mobile', scene: 'mobile', tags: ['Flutter', 'Android'] },
  { title: 'Tools, ERP & AI', scene: 'tools', tags: ['Git', 'Docker', 'Odoo', 'Machine Learning'] },
];

export const softSkills = ['Teamwork', 'Communication', 'Problem-Solving', 'Self-Learning'];

// `id` names the job's image in assets/renders/;
// `from` / `to` (inclusive months) place it on the timeline.
export const experience = [
  {
    id: 'tunsa',
    role: 'Full-Stack Developer — Internship',
    date: 'Jul 2026 – Aug 2026',
    from: '2026-07',
    to: '2026-08',
    org: 'Tunisian Space Association (TUNSA)',
    desc: 'Contributed to developing a platform that centralizes information and tools to enhance members’ participation in association activities.',
    tags: ['React', 'TailwindCSS', 'Django'],
  },
  {
    id: 'ubotica-platform',
    role: 'Full-Stack Developer — Internship',
    date: 'Jul 2025 – Jan 2026',
    from: '2025-07',
    to: '2026-01',
    org: 'Ubotica Technologies',
    desc: 'Designed and developed a modern data platform enabling real-time data tracking, automated reporting, smart notifications, interactive visualizations and detailed performance analytics.',
    tags: ['React', 'TailwindCSS', 'Python', 'PostgreSQL', 'Git'],
  },
  {
    id: 'silver-star',
    role: 'Full-Stack Developer — End-of-Studies Internship',
    date: 'Feb 2025 – May 2025',
    from: '2025-02',
    to: '2025-05',
    org: 'Sfax Silver Star',
    desc: 'Development of a web/mobile platform for after-sales service management.',
    tags: ['Flutter', 'NextJS', 'SpringBoot', 'PostgreSQL', 'Git'],
  },
  {
    id: 'vastsky',
    role: 'Front-end Developer — Internship',
    date: 'Jul 2024 – Aug 2024',
    from: '2024-07',
    to: '2024-08',
    org: 'Vastsky123',
    desc: 'Developed a dashboard interface for a marketing tool to manage users and track sales performance over time. Also worked on a commerce platform and designed an interface for an e-commerce website template.',
    tags: ['React', 'TailwindCSS', 'Git'],
  },
  {
    id: 'ubotica-storage',
    role: 'Front-end Developer — Internship',
    date: 'Jan 2024',
    from: '2024-01',
    to: '2024-01',
    org: 'Ubotica Technologies',
    desc: 'Developed a user interface for a Smart Storage System linked to a C++ REST API — starting from mockup, building the interface in ReactJS, then connecting it to the backend and hardware system.',
    tags: ['ReactJS', 'RestAPI', 'Docker', 'Git'],
  },
];

// Single source of truth for every project. Each `id` also names the
// project's image in assets/renders/.
//
// Each project also has its own page at /projects/<id>. Screenshots and a demo
// video are picked up from src/assets/projects/<id>/ (see projectMedia.js).
// Optional fields:
//   details    longer description for the project page (defaults to `desc`)
//   features   list of key features
//   demoVideo  YouTube link, if the demo isn't a local video file
//   demoStart  second at which the local demo video starts
//   device     'phone' lays out portrait phone screenshots and demo
//   liveUrl    link to the running site
//   codeUrl    link to the source code
export const projects = [
  {
    id: 'msdd',
    codeUrl: 'https://github.com/AfefGuesmi/msdd-arab-youth-space-hackathon',
    device: 'phone', // screenshots and demo are portrait phone captures
    title: 'MSDD – Marine Debris Detection App',
    desc: 'A Flutter mobile app that maps marine debris detected in satellite imagery. Groups detections into zones on an interactive map, each with a danger level, recommended action and image, and exports them as PDF reports.',
    tags: ['Flutter', 'Dart', 'SQLite', 'flutter_map', 'Docker'],
    features: [
      'Interactive map of marine debris detected in satellite imagery',
      'Detections grouped into zones',
      'Danger level, recommended action and image for each zone',
      'Export as PDF reports',
    ],
  },
  {
    id: 'medialib',
    codeUrl: 'https://github.com/Dorraguesmi/MediaLib',
    demoStart: 2, // skips the screen recorder at the start of the video
    title: 'MediaLib – Library Management Website',
    desc: 'A full-stack library app where members browse the catalog and borrow books, librarians manage books and loans, and admins manage users. Built as a REST API with a Blazor WebAssembly client, with JWT authentication, role-based access and 26 automated tests.',
    tags: ['.NET 10', 'ASP.NET Core Web API', 'Blazor', 'EF Core', 'SQLite', 'JWT', 'xUnit'],
    features: [
      'Members browse the catalog and borrow books',
      'Librarians manage books and loans',
      'Admins manage users',
      'REST API with a Blazor WebAssembly client',
      'JWT authentication and role-based access',
      '26 automated tests',
    ],
  },
  {
    id: 'eco-smart',
    codeUrl: 'https://github.com/Dorraguesmi/Eco-Smart',
    title: 'Eco-Smart Classifier – Waste Sorting Web App',
    desc: 'A full-stack machine learning app that identifies a waste item’s material and estimates its resale value from measurements or a description in French. Built with a reproducible DVC pipeline, a FastAPI REST API and a React client with a chat assistant, along with MLflow experiment tracking and 61 automated tests.',
    tags: ['Python', 'scikit-learn', 'NLP', 'FastAPI', 'React', 'MLflow', 'DVC', 'pytest'],
    features: [
      'Identifies a waste item’s material',
      'Estimates its resale value from measurements or a description in French',
      'Chat assistant in the React client',
      'Reproducible DVC pipeline',
      'FastAPI REST API',
      'MLflow experiment tracking',
      '61 automated tests',
    ],
  },
];

// Shown in their own section under the selected projects. Same fields as above.
export const universityProjects = [
  {
    id: 'studenthelp',
    title: 'StudentHelp Website',
    desc: 'Platform helping students find housing and internships, with advanced filtering.',
    tags: ['Django'],
    features: ['Housing listings', 'Internship opportunities', 'Advanced filtering'],
  },
  {
    id: 'patient-management',
    title: 'Hospital Patient Management',
    desc: 'Desktop app for tracking patient records, treatments and medication schedules.',
    tags: ['JavaFX', 'SQL'],
    features: ['Patient records', 'Treatment tracking', 'Medication schedules'],
  },
  {
    id: 'time-management',
    title: 'Time Management Website',
    desc: 'Dashboard for meetings and tasks, with scheduling logic that prevents overlaps.',
    tags: ['PHP', 'JavaScript', 'Bootstrap'],
    features: ['Dashboard for meetings and tasks', 'Scheduling logic that prevents overlaps'],
  },
];

export const allProjects = [...projects, ...universityProjects];

export const education = [
  {
    degree: 'Master’s Degree in Software Engineering',
    date: '2025 – 2027',
    org: 'Higher Institute of Technology Studies — Sfax',
    desc: 'Advanced study in software engineering with a focus on integrating Artificial Intelligence (AI) and Machine Learning (ML) into smart web and mobile applications.',
  },
  {
    degree: 'Bachelor’s Degree in Software Development',
    date: '2022 – 2025',
    org: 'Higher Institute of Technology Studies — Sfax',
    desc: 'Focused on full-stack engineering, mastering the development of web and mobile applications through various programming languages and modern architectural patterns.',
  },
];

export const certifications = [
  {
    title: 'Computer Vision for Earth Observation',
    date: 'Sep 2025',
    org: 'IADF School',
    desc: 'Participated in the IEEE GRSS IADF School on Computer Vision for Earth Observation (4th Edition), focused on satellite imagery analysis, remote sensing and AI techniques. Presented a research poster on marine debris detection in ocean water using computer vision, integrated with a mobile application for intelligent environmental monitoring and reporting.',
    badge: 'Awarded a travel grant in recognition of the quality and relevance of the presented work',
  },
  {
    title: 'Winter Satellite Workshop Program',
    date: 'Jan 2025',
    org: 'Aalto University',
    desc: 'Participated in the 7th Winter Satellite Workshop, an international event focused on satellite technologies, Earth observation and space-based innovation. Presented a research poster on marine debris detection in ocean water using AI and computer vision, with a mobile application for smarter environmental monitoring and reporting.',
  },
  {
    title: 'Climate Change AI: Summer School',
    date: 'Jul – Aug 2024',
    org: '',
    desc: 'Participated in the online Climate Change AI Summer School, an international program focused on applying artificial intelligence to climate action and environmental challenges through expert lectures, tutorials and collaborative learning.',
  },
];
