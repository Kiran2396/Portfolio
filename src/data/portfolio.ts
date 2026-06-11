export interface Project {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  highlights: string[];
  githubUrl: string;
  caseStudy: {
    problem: string;
    solution: string;
    architecture: string[];
    features: string[];
    challenges: string;
    workflowSteps: { title: string; desc: string }[];
  };
}

export interface SkillCategory {
  category: string;
  skills: { name: string; level: number; description: string }[];
}

export interface Experience {
  role: string;
  company: string;
  location: string;
  period: string;
  highlights: string[];
  skillsUsed: string[];
}

export interface Education {
  institution: string;
  degree: string;
  specialization: string;
  score: string;
}

export interface Certification {
  title: string;
  issuer: string;
  verificationUrl: string;
  iconType: 'aws' | 'ibm' | 'oracle';
}

export const candidateInfo = {
  name: 'Kamandula Kiran Naga Hemanth Kumar',
  title: 'Full Stack Developer | Backend Engineer | Java Developer',
  phone: '+91 7036185654',
  email: 'kirankumarca966@gmail.com',
  github: 'https://github.com/Kiran2396',
  linkedin: 'https://linkedin.com/in/kiran-kumar',
  summary:
    'Full-Stack Developer experienced in building scalable web applications using React.js, TypeScript, Spring Boot, Node.js, and MySQL. Experienced in building RESTful APIs, JWT Authentication systems, database architecture, Docker deployment, and responsive frontend applications. Passionate about solving real-world problems through software engineering and building production-grade applications.',
};

export const skillCategories: SkillCategory[] = [
  {
    category: 'Frontend',
    skills: [
      { name: 'React.js', level: 88, description: 'Hooks, Context API, Virtual DOM optimization' },
      { name: 'TypeScript', level: 85, description: 'Type safety, Interfaces, Advanced types' },
      { name: 'Tailwind CSS', level: 90, description: 'Utility-first styling, Responsive designs' },
      { name: 'HTML5 & CSS3', level: 92, description: 'Flexbox, Grid layouts, Transitions & Keyframes' },
      { name: 'Axios', level: 85, description: 'HTTP client setup, Interceptors, API requests' },
    ],
  },
  {
    category: 'Backend',
    skills: [
      { name: 'Spring Boot', level: 90, description: 'REST APIs, Spring Security, Data JPA' },
      { name: 'Node.js', level: 80, description: 'Express backend architecture, Event loop' },
      { name: 'REST APIs', level: 95, description: 'API contract design, Payload optimization' },
      { name: 'JWT Authentication', level: 90, description: 'Token authentication, Secure sessions' },
      { name: 'Hibernate', level: 85, description: 'ORM, Entity mapping, Performance tuning' },
    ],
  },
  {
    category: 'Databases',
    skills: [
      { name: 'MySQL', level: 88, description: 'Relational design, Transaction management' },
      { name: 'PostgreSQL', level: 80, description: 'Complex analytics queries, Constraints' },
      { name: 'MongoDB', level: 78, description: 'NoSQL, Document design, Index optimization' },
    ],
  },
  {
    category: 'Cloud & DevOps',
    skills: [
      { name: 'Docker', level: 85, description: 'Containerization, Multi-stage builds, Docker Compose' },
      { name: 'AWS', level: 80, description: 'EC2, S3, IAM, Cloud Foundations' },
      { name: 'Jenkins', level: 75, description: 'CI/CD pipeline automation, automated testing' },
      { name: 'GitHub Actions', level: 78, description: 'Workflow automation, linting, test triggers' },
    ],
  },
  {
    category: 'Tools',
    skills: [
      { name: 'Git & GitHub', level: 88, description: 'Version control, branching, PR reviews, merge management' },
      { name: 'Postman', level: 90, description: 'API endpoint testing, collection runners, environment variables' },
      { name: 'IntelliJ IDEA', level: 85, description: 'IDE shortcuts, maven integrations, Java debugging' },
      { name: 'VS Code', level: 88, description: 'Extensions optimization, typescript tooling' },
    ],
  },
  {
    category: 'Core Concepts',
    skills: [
      { name: 'Data Structures', level: 88, description: 'Trees, Graphs, Arrays, Hash Tables, Sorting' },
      { name: 'Object-Oriented Programming', level: 92, description: 'Inheritance, Polymorphism, Encapsulation, Abstraction' },
      { name: 'DBMS', level: 85, description: 'Normalization, ACID properties, Transaction isolation' },
      { name: 'Operating Systems', level: 80, description: 'Process scheduling, Memory management, Threads' },
    ],
  },
];

export const projects: Project[] = [
  {
    id: 'pet-adoption-platform',
    title: 'Pet Adoption Platform',
    description: 'A production-grade full-stack platform designed to manage listings, simplify workflows, and facilitate pet adoptions.',
    techStack: ['React.js', 'TypeScript', 'Spring Boot', 'MySQL', 'JWT Authentication'],
    githubUrl: 'https://github.com/Kiran2396/Pet-AdoptionFinal',
    highlights: [
      'Built a complete Full-Stack pet adoption portal with intuitive client interfaces',
      'Developed and documented 10+ RESTful APIs with complex parameter handling',
      'Implemented robust JWT security logic protecting private routes',
      'Engineered normalized MySQL schema mapping pets, users, and adoptions',
      'Designed fully responsive UI styling matching modern web dashboards',
    ],
    caseStudy: {
      problem: 'Pet adoption workflows are historically paper-heavy and decentralized. Shelters face difficulty keeping inventory updated, and prospective owners encounter slow adoption approval cycles.',
      solution: 'Developed a unified portal where shelters can easily add pet profiles, edit status indicators, and approve inquiries in real-time, coupled with a seamless client interface where users browse by criteria.',
      architecture: [
        'Client: React.js SPA utilizing TypeScript for contract typing and Axios for communication.',
        'Security: Authentication filters intercepts requests, validating JWTs issued by the backend on login.',
        'Server: Spring Boot framework exposes REST APIs, handling data validation and business rules.',
        'Database: MySQL instances storing relational entities, optimized using indexes on pet status and category query parameters.',
      ],
      features: [
        'Secure dashboard logins for administrators and candidates.',
        'Dynamic pet listings with rich filters (type, age, breed).',
        'Online adoption application forms with immediate admin dashboard notifications.',
        'Image uploading and visual gallery presentation for pet descriptions.',
      ],
      challenges: 'Optimizing high-frequency pet catalog filters and maintaining database integrity during concurrent adoption requests.',
      workflowSteps: [
        { title: 'User Browsing & Auth', desc: 'User logs in securely via JWT. Browses real-time inventory.' },
        { title: 'Application Sent', desc: 'Triggers request payload containing shelter, pet, and user info to the backend.' },
        { title: 'JWT Authentication', desc: 'Spring Boot filter intercepts header, decodes JWT, and verifies claims.' },
        { title: 'Database Transaction', desc: 'Updates pet status to PENDING within a database transaction context, maintaining ACID compliance.' },
        { title: 'Admin Sync', desc: 'Admin panel updates automatically to notify the shelter team.' },
      ],
    },
  },
  {
    id: 'home-services-application',
    title: 'Home Services Booking Platform',
    description: 'An interactive service booking application that connects local independent service providers with homeowners.',
    techStack: ['React.js', 'Spring Boot', 'Node.js', 'MySQL', 'Hibernate', 'JDBC'],
    githubUrl: 'https://github.com/Kiran2396/HomeServicesApp',
    highlights: [
      'Developed a modern booking management system serving multiple user roles',
      'Connected React frontend with multi-tier Spring Boot and Node.js REST services',
      'Leveraged Hibernate ORM and native JDBC queries for high performance databases',
      'Created a sleek, glassmorphic layout ensuring seamless navigation',
    ],
    caseStudy: {
      problem: 'Locating trustworthy electricians, plumbers, or technicians involves scanning directories without context on availability or real-time rates.',
      solution: 'Created a service aggregator offering a review-driven platform with an instant scheduling system, active booking lists, and notifications.',
      architecture: [
        'Frontend: React.js using responsive Tailwind CSS layouts.',
        'API Gateway: Custom router handles service requests, load balancing towards Spring Boot processes.',
        'Data Access: Hibernate handles object lifecycle mapping; custom high-throughput dashboards fetch direct JDBC mappings.',
        'Database: MySQL housing schedules, reviews, and provider profile nodes.',
      ],
      features: [
        'Instant provider lookup using search algorithms.',
        'Integrated calendar scheduler blocking already-reserved timeslots.',
        'Dual portal views: Provider dashboard (jobs list) and Client dashboard (booking status).',
        'Ratings and review modules with dynamic rating computations.',
      ],
      challenges: 'Handling concurrent bookings on matching timeslots and syncing Spring Boot and Node.js backend processes.',
      workflowSteps: [
        { title: 'Search & Selection', desc: 'Client searches for available services in their region.' },
        { title: 'Availability Check', desc: 'Queries MySQL using indexed date fields to check provider availability.' },
        { title: 'Booking Dispatch', desc: 'Sends reservation payload to the API server.' },
        { title: 'Hibernate Mapping & Commit', desc: 'Hibernate maps objects, validates states, and commits a transaction.' },
        { title: 'Real-time Refresh', desc: 'Updates frontend view with confirmation and updates local schedule.' },
      ],
    },
  },
  {
    id: 'hospital-op-registration',
    title: 'Hospital OP Registration System',
    description: 'A high-performance desktop application designed to streamline patient registration and appointment queues.',
    techStack: ['Java Swing', 'JDBC', 'MySQL'],
    githubUrl: 'https://github.com/Kiran2396/Hospital-Management',
    highlights: [
      'Engineered desktop-based registration tool resolving outpatient waiting times',
      'Developed secure SQL database connection utilizing pure Java Database Connectivity (JDBC)',
      'Programmed patient registration workflows and queue scheduling logic',
    ],
    caseStudy: {
      problem: 'Outpatient departments experience heavy morning loads, causing staff bottlenecks when registering data into legacy systems.',
      solution: 'A native Java Swing desktop application offering keyboard-first fast entry fields, localized cache, and instant database writing via raw JDBC pipelines.',
      architecture: [
        'Desktop Client: Java Swing UI incorporating customized layouts and keyboard accelerators.',
        'Driver Layer: Java Database Connectivity (JDBC) linking runtime values to structural tables.',
        'Relational Schema: MySQL hosting index tables for patient history and OP queues.',
      ],
      features: [
        'Keyboard-driven data entry (tab index optimizations).',
        'Automatic token generation for patient queues.',
        'Real-time database search of returning patients.',
        'Detailed daily reports generation for hospital administration.',
      ],
      challenges: 'Minimizing application footprint on older hospital hardware and ensuring SQL injection prevention in raw JDBC statements.',
      workflowSteps: [
        { title: 'Staff Key-In', desc: 'Staff inputs patient name, symptoms, and age using keyboard shortcuts.' },
        { title: 'JDBC Query Validation', desc: 'Prepares SQL statement, preventing injection risks.' },
        { title: 'Queue Queueing Logic', desc: 'Fetches current max queue number, increments it, and assigns it to patient.' },
        { title: 'Transaction Commit', desc: 'Executes insert query, instantly updating the central outpatient list.' },
        { title: 'Token Printing UI', desc: 'Generates a clean visual token format suitable for quick receipt printing.' },
      ],
    },
  },
  {
    id: 'student-voice-assistant',
    title: 'Student Personal Voice Assistant',
    description: 'A Python-powered voice command tool that helps students automate desktop activities and voice-controlled commands.',
    techStack: ['Python', 'PyQt5', 'Speech Recognition', 'OS Library'],
    githubUrl: 'https://github.com/Kiran2396',
    highlights: [
      'Developed localized PyQt5 application executing custom verbal instructions',
      'Configured Google Speech APIs offline and online to capture spoken patterns',
      'Programmed automation scripting linking speech to operating system tasks',
    ],
    caseStudy: {
      problem: 'Students face screen fatigue and navigation clutter when frequently jumping between calendars, web links, folders, and notes during studying.',
      solution: 'A lightweight voice-controlled assistant running silently in the system tray, waking up via hotkeys, and launching custom workspace pipelines.',
      architecture: [
        'Desktop Framework: Python runtime styled using PyQt5 custom stylesheet selectors.',
        'Speech Pipeline: Pyttsx3 (text-to-speech) and SpeechRecognition package routing to system micro-drivers.',
        'Automation Engine: OS and subprocess script triggers executing local directory structures.',
      ],
      features: [
        'Voice commands for opening IDEs, browser tabs, and documents.',
        'Voice-to-text notes saving text straight to markdown formats.',
        'Offline speech confirmation responses.',
        'System tray integration to minimize background CPU usage.',
      ],
      challenges: 'Improving speech model accuracy in noisy settings and handling OS-level path structures across devices.',
      workflowSteps: [
        { title: 'Wake Word / Hotkey', desc: 'Assistant listens upon keyboard wake or hotkey press.' },
        { title: 'Audio Processing', desc: 'Captures microphone inputs, cleans noise, and sends audio bytes to parser.' },
        { title: 'Phrase Mapping', desc: 'Translates speech to string, matching words with specific automated command indices.' },
        { title: 'OS Script Execution', desc: 'Uses Python subprocess library to launch applications or open workspace links.' },
        { title: 'Vocal Feedback', desc: 'Synthesizes success message via voice output to confirm action.' },
      ],
    },
  },
];

export const experience: Experience[] = [
  {
    role: 'Industrial Trainee',
    company: 'Innovative Technologies',
    location: 'Vijayawada, India',
    period: 'Nov 2024 - Apr 2025',
    highlights: [
      'Key developer for market analysis web platform modules, refining dashboard visualization and business logic.',
      'Refactored high-latency SQL queries and designed key indexes, reducing average load times by 20% on large datasets.',
      'Collaborated effectively within a 6-member developer team using Git for branch coordination, pull requests, and review workflows.',
      'Supported senior engineers in designing Spring Boot backend routes, Hibernate entities mapping, and database architecture optimization.',
    ],
    skillsUsed: ['Spring Boot', 'MySQL', 'Git', 'REST APIs', 'SQL Query Tuning'],
  },
];

export const education: Education[] = [
  {
    institution: 'KL University',
    degree: 'Bachelor of Technology',
    specialization: 'Computer Science and Engineering',
    score: 'CGPA: 9.4',
  },
  {
    institution: 'Usha Rama College of Engineering',
    degree: 'Diploma',
    specialization: 'Computer Engineering',
    score: 'Percentage: 90.05%',
  },
];

export const certifications: Certification[] = [
  {
    title: 'AWS Academy Cloud Foundations',
    issuer: 'Amazon Web Services (AWS)',
    verificationUrl: 'https://www.credly.com/earner/earned/badge/599feca7-7a27-4f02-a071-20ac7be7a551',
    iconType: 'aws',
  },
  {
    title: 'Frontend Development with React',
    issuer: 'IBM',
    verificationUrl: 'https://www.credly.com/earner/earned/badge/0bf546d2-e496-4e7b-9aee-33e96f2aac3c',
    iconType: 'ibm',
  },
  {
    title: 'Oracle Certified Data Science Professional',
    issuer: 'Oracle',
    verificationUrl: 'https://catalog-education.oracle.com/ords/certview/sharebadge?id=010616793378CD2DF6AA3EBC71EECBE63257236A5728FAA90A14EFAFAF481D67',
    iconType: 'oracle',
  },
];

export const githubDashboardMock = {
  profile: {
    username: 'Kiran2396',
    avatarUrl: 'https://avatars.githubusercontent.com/u/89667798?v=4',
    bio: 'Full Stack Developer | Backend Engineer | Passionate about building robust architectures',
    followers: 12,
    following: 15,
    publicRepos: 18,
  },
  repositories: [
    {
      name: 'pet-adoption-platform',
      description: 'Full-stack pet adoption application built with React, Spring Boot, and MySQL with JWT security.',
      stars: 14,
      forks: 4,
      language: 'TypeScript',
      languageColor: '#3178c6',
    },
    {
      name: 'home-services-aggregator',
      description: 'A platform to locate and schedule local technical services. Uses Spring Boot backend and React.',
      stars: 8,
      forks: 2,
      language: 'Java',
      languageColor: '#b07219',
    },
    {
      name: 'hospital-management-op',
      description: 'Desktop OP queue management application featuring Java Swing GUI and JDBC connectors.',
      stars: 5,
      forks: 1,
      language: 'Java',
      languageColor: '#b07219',
    },
    {
      name: 'student-voice-assistant',
      description: 'Desktop assistant automate processes using Python libraries, PyQt5, and Speech Recognition.',
      stars: 6,
      forks: 3,
      language: 'Python',
      languageColor: '#3572A5',
    },
  ],
  contributions: [
    [3, 0, 1, 4, 2, 0, 1],
    [0, 2, 5, 0, 1, 3, 0],
    [1, 1, 2, 0, 4, 1, 2],
    [3, 4, 0, 2, 1, 0, 3],
    [0, 1, 6, 2, 0, 2, 1],
    [2, 0, 1, 4, 3, 0, 0],
    [1, 2, 0, 1, 2, 4, 1],
    [0, 3, 4, 0, 1, 2, 2],
    [3, 1, 0, 5, 2, 1, 0],
    [2, 2, 4, 1, 0, 3, 1],
    [0, 1, 2, 0, 3, 0, 2],
    [4, 2, 1, 3, 1, 4, 5],
  ],
};
