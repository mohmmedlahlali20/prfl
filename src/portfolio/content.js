import {
  Activity,
  CopyMinus,
  Database,
  Eraser,
  FileJson,
  Layers,
  Map,
  MessageCircle,
  Radar,
  Radio,
  Ruler,
  Server,
  Webhook,
  Zap,
} from 'lucide-react';

export const links = {
  email: 'mohmmedlaeh81@gmail.com',
  github: 'https://github.com/mohmmedlahlali20',
  linkedin: 'https://www.linkedin.com/in/mohammed-lahlali-a80996266/',
};

export const certificates = [
  ['Full Stack for Front-End Engineers, v3', 'cert-fullstack.png'],
  ['Next.js Fundamentals, v4', 'cert-nextjs.png'],
  ['Redux Fundamentals (with React)', 'cert-redux.png'],
  ['React Native, v3', 'cert-reactnative.png'],
  ['TypeScript 5+ Fundamentals, v4', 'cert-typescript.png'],
];

const skillTools = [
  'Node.js, NestJS, Express, Python, FastAPI, PHP, Laravel, Filament, REST, Swagger/OpenAPI',
  'PostgreSQL, MongoDB, Prisma, Redis, Docker, MinIO, Supabase',
  'WebSockets, Socket.io, WebRTC, Redis pub/sub',
  'React, Next.js, Vue, Nuxt, TypeScript, React Native, Tailwind CSS',
  'Jest, PHPUnit, Pest, Playwright, Git, Postman, Linux',
];

const optimaStack = ['Laravel 13', 'Nuxt 4', 'Vue 3', 'PostgreSQL', 'Redis', 'Filament', 'Typst', 'Gemini'];

const stacks = {
  pets: ['React Native', 'NestJS', 'MongoDB', 'Prisma', 'Socket.io', 'MinIO'],
  demon: ['PHP', 'PHPUnit'],
};

export const content = {
  en: {
    nav: { work: 'Work', projects: 'Projects', skills: 'Skills', contact: 'Contact' },
    menu: 'Menu',
    cv: 'Download CV',
    cvFile: '/CV_Mohammed_LAHLALI_EN.pdf',
    switchLang: 'Passer en français',
    theme: 'Switch colour theme',
    pageTitle: 'Full Stack / Backend Developer',
    role: 'Full stack developer, strongest on the backend.',
    intro:
      'I build APIs, queues and real-time systems with NestJS, Node.js and Python. At Telus CRC Maroc I wrote a Python pipeline that processed more than 75,000 car listings.',
    emailMe: 'Email me',
    location: 'Safi, Morocco',
    open: 'Open to software engineering roles',
    photoAlt: 'Mohammed Lahlali, arms crossed, in a white shirt and glasses',
    workTitle: 'Systems I built at work',
    cases: [
      {
        name: 'eSurvey.cx',
        role: 'Software engineer at Telus CRC Maroc',
        dates: 'January to September 2026',
        text: 'A customer feedback platform that reaches people on WhatsApp. I worked on the messaging integration, the queues behind it and the live analytics, with API tests and Playwright end-to-end tests.',
        flows: [
          {
            title: 'From a WhatsApp reply to the dashboard',
            nodes: [
              [MessageCircle, 'WhatsApp', 'Business API, 360Dialog'],
              [Webhook, 'Webhooks', 'Incoming events'],
              [Layers, 'Redis queue', 'Background jobs'],
              [Database, 'Prisma', 'Data layer'],
              [Activity, 'Live analytics', 'Socket.io, TanStack Query'],
            ],
          },
          {
            title: 'Python ingestion pipeline, 75,000+ car listings',
            nodes: [
              [FileJson, 'Raw listings'],
              [Eraser, 'Cleaning'],
              [Ruler, 'Normalize'],
              [CopyMinus, 'Deduplicate'],
              [Zap, 'Caching'],
            ],
          },
        ],
      },
      {
        name: 'UXV fleet monitoring',
        role: 'Full stack developer at Arias Tech Solutions',
        dates: 'July to December 2025',
        text: 'Real-time supervision of unmanned vehicle fleets: telemetry, video and positions on a map. APIs documented with Swagger, tested with Jest.',
        flows: [
          {
            title: 'From vehicle to operator screen',
            nodes: [
              [Radar, 'Fleet', 'Telemetry, position'],
              [Radio, 'WebSocket', 'Socket.io streams'],
              [Server, 'NestJS', 'Redis pub/sub, Supabase'],
              [Map, 'Next.js', 'Mapbox GL, GeoJSON'],
            ],
            note: 'Live video reaches the same screen over WebRTC.',
          },
        ],
      },
    ],
    projectsTitle: 'Projects',
    featured: {
      name: 'OptimaCV',
      team: 'Recruitment platform, built with one other developer',
      text: 'It connects job seekers and companies: a CV goes in, and both sides see how it matches a job and what is missing.',
      points: [
        'Candidates write a CV and export it as PDF, or import a PDF or DOCX that AI turns into structured data.',
        'Companies publish jobs and follow applicants through a hiring pipeline.',
        'Parsing and scoring run on Redis queues. The interface works in French, English and Arabic, right to left included.',
      ],
      imageAlt: 'OptimaCV CV editor showing template choices beside a sample CV',
      stack: optimaStack,
    },
    projects: [
      ['PetsWave', 'A mobile shop with admin tools, live order notifications and cloud media storage.', stacks.pets],
      ['Demon Framework', 'A PHP MVC framework written from scratch: dependency injection, modular routing and SOLID principles.', stacks.demon],
    ],
    code: 'See the code on GitHub',
    skillsTitle: 'What I work with',
    skills: ['Backend and APIs', 'Data and infrastructure', 'Real time', 'Frontend and mobile', 'Testing and tools'].map((name, i) => [name, skillTools[i]]),
    educationTitle: 'Education',
    education: [
      ['Information Systems Engineering and Design', 'ENSA Safi, expected 2027'],
      ['Full Stack Web Development', 'YouCode / UM6P, 2023 to 2025'],
      ['Baccalaureate, Electrical Engineering Sciences', 'Lycée Charif El Idrissi, 2022 to 2023'],
    ],
    certTitle: 'Frontend Masters certificates, 2025',
    contactTitle: 'Hiring a backend developer?',
    contactText: 'Write to me about a role or a technical question.',
    copy: 'Copy address',
    copied: 'Address copied',
    contributions: (n) => `${n} GitHub contributions in the last 12 months`,
  },
  fr: {
    nav: { work: 'Expérience', projects: 'Projets', skills: 'Compétences', contact: 'Contact' },
    menu: 'Menu',
    cv: 'Télécharger le CV',
    cvFile: '/CV_Mohammed_LAHLALI_FR.pdf',
    switchLang: 'Switch to English',
    theme: 'Changer de thème',
    pageTitle: 'Développeur Full Stack / Backend',
    role: 'Développeur full stack, avec le backend comme point fort.',
    intro:
      'Je construis des APIs, des files de traitement et des systèmes temps réel avec NestJS, Node.js et Python. Chez Telus CRC Maroc, j’ai écrit un pipeline Python qui a traité plus de 75 000 annonces automobiles.',
    emailMe: 'M’écrire',
    location: 'Safi, Maroc',
    open: 'Disponible pour un poste en ingénierie logicielle',
    photoAlt: 'Mohammed Lahlali, bras croisés, en chemise blanche et lunettes',
    workTitle: 'Systèmes construits en entreprise',
    cases: [
      {
        name: 'eSurvey.cx',
        role: 'Software engineer chez Telus CRC Maroc',
        dates: 'Janvier à septembre 2026',
        text: 'Une plateforme de feedback client qui passe par WhatsApp. J’ai travaillé sur l’intégration de la messagerie, les files qui la soutiennent et les analytics en direct, avec des tests API et des tests de bout en bout Playwright.',
        flows: [
          {
            title: 'D’une réponse WhatsApp au tableau de bord',
            nodes: [
              [MessageCircle, 'WhatsApp', 'Business API, 360Dialog'],
              [Webhook, 'Webhooks', 'Événements entrants'],
              [Layers, 'File Redis', 'Tâches de fond'],
              [Database, 'Prisma', 'Accès aux données'],
              [Activity, 'Analytics en direct', 'Socket.io, TanStack Query'],
            ],
          },
          {
            title: 'Pipeline d’ingestion Python, plus de 75 000 annonces',
            nodes: [
              [FileJson, 'Annonces brutes'],
              [Eraser, 'Nettoyage'],
              [Ruler, 'Normalisation'],
              [CopyMinus, 'Dédoublonnage'],
              [Zap, 'Mise en cache'],
            ],
          },
        ],
      },
      {
        name: 'Supervision de flottes UXV',
        role: 'Développeur full stack chez Arias Tech Solutions',
        dates: 'Juillet à décembre 2025',
        text: 'Supervision en temps réel de flottes de véhicules sans pilote : télémétrie, vidéo et positions sur une carte. APIs documentées avec Swagger, testées avec Jest.',
        flows: [
          {
            title: 'Du véhicule à l’écran de l’opérateur',
            nodes: [
              [Radar, 'Flotte', 'Télémétrie, position'],
              [Radio, 'WebSocket', 'Flux Socket.io'],
              [Server, 'NestJS', 'Redis pub/sub, Supabase'],
              [Map, 'Next.js', 'Mapbox GL, GeoJSON'],
            ],
            note: 'La vidéo en direct arrive sur le même écran via WebRTC.',
          },
        ],
      },
    ],
    projectsTitle: 'Projets',
    featured: {
      name: 'OptimaCV',
      team: 'Plateforme de recrutement, construite avec un autre développeur',
      text: 'Elle relie candidats et entreprises : un CV entre, et chaque côté voit ce qui correspond à une offre et ce qui manque.',
      points: [
        'Les candidats rédigent un CV et l’exportent en PDF, ou importent un PDF ou un DOCX que l’IA transforme en données structurées.',
        'Les entreprises publient des offres et suivent les candidatures dans un pipeline de recrutement.',
        'L’analyse et le scoring passent par des files Redis. L’interface existe en français, anglais et arabe, de droite à gauche compris.',
      ],
      imageAlt: 'Éditeur de CV d’OptimaCV avec le choix des modèles à côté d’un CV d’exemple',
      stack: optimaStack,
    },
    projects: [
      ['PetsWave', 'Une boutique mobile avec administration, notifications de commandes en direct et stockage média cloud.', stacks.pets],
      ['Demon Framework', 'Un framework PHP MVC écrit de zéro : injection de dépendances, routage modulaire et principes SOLID.', stacks.demon],
    ],
    code: 'Voir le code sur GitHub',
    skillsTitle: 'Mes outils',
    skills: ['Backend et APIs', 'Données et infrastructure', 'Temps réel', 'Frontend et mobile', 'Tests et outils'].map((name, i) => [name, skillTools[i]]),
    educationTitle: 'Formation',
    education: [
      ['Ingénierie des systèmes d’information et design', 'ENSA Safi, prévu en 2027'],
      ['Développement Web Full Stack', 'YouCode / UM6P, 2023 à 2025'],
      ['Baccalauréat Sciences et Technologies Électriques', 'Lycée Charif El Idrissi, 2022 à 2023'],
    ],
    certTitle: 'Certificats Frontend Masters, 2025',
    contactTitle: 'Vous recrutez un développeur backend ?',
    contactText: 'Écrivez-moi pour un poste ou une question technique.',
    copy: 'Copier l’adresse',
    copied: 'Adresse copiée',
    contributions: (n) => `${n} contributions GitHub sur les 12 derniers mois`,
  },
};
