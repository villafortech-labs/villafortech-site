import { links } from './links';

const currentRole = {
  title: 'AI Engineer',
  organization: 'Banco Solidario',
  employmentType: 'Full-time',
  period: 'December 2026 - Present',
  summary: 'I design enterprise-scale AI systems at Banco Solidario.',
  details: [
    'Work with the engineering team to define the architecture and technical guidelines for bringing AI applications into production.',
    'Build reusable components that connect AI agents to the bank’s data and services.',
  ],
} as const;

export const profile = {
  name: 'Roberto Villafuerte',
  siteName: 'Roberto Villafuerte',
  headline: 'AI Engineer',
  brandLabel: 'Technology from Latin America',
  location: 'Latin America',
  currentRole,
  introduction:
    'I design and build AI and data systems, with an emphasis on the architecture that makes them reliable, secure, and maintainable.',
  positioning: {
    statement: 'I build technology and share the process from Latin America.',
    detail:
      'I want to help expand the world-class technology and companies built from Latin America. I share the real work: projects, experiments, decisions, and lessons.',
    opportunities:
      'Technical depth, useful work, and evidence people can inspect.',
  },
  services: [
    {
      title: 'AI systems architecture',
      detail:
        'Translate product requirements into services, data flows, control paths, and an implementation plan a team can execute.',
    },
    {
      title: 'Data foundations',
      detail:
        'Design schemas, access models, provenance, and data contracts that remain useful as the product changes.',
    },
    {
      title: 'Prototype-to-system engineering',
      detail:
        'Connect models, retrieval, backend services, testing, and human workflows into one operable path.',
    },
  ],
  story: {
    title: 'The path behind the work.',
    paragraphs: [
      'I grew up in Puyo, in the Ecuadorian Amazon. Learning about Alan Turing first drew me to computer science, a field where abstract questions could become systems that change what people can do.',
      'A scholarship made it possible for me to study Computer Science Engineering at Universidad San Francisco de Quito. There, curiosity became a discipline I could use to understand problems and build.',
      'When ChatGPT appeared, I wanted to understand how systems like it were possible. I began with machine learning and soon became more interested in the engineering around the model: data, services, evaluation, reliability, and the product decisions connecting them.',
      "Along the way, I worked in the United States through Work and Travel, worked remotely in data analysis and machine learning, helped design SaliHub's data architecture, and spent an exchange semester at the University of Helsinki. Together, those experiences broadened my technical perspective and my sense of what I could build.",
      'That path shapes my mission: to help create technology and companies with a global reach from Latin America. Today I am going deeper into AI Engineering and sharing what I learn by building. The sector and product for a future company remain open.',
    ],
    milestones: [
      { place: 'Puyo', detail: 'Turing and the first questions' },
      { place: 'USFQ', detail: 'Scholarship and computer science' },
      { place: 'Work', detail: 'United States and remote data work' },
      { place: 'SaliHub', detail: 'Data architecture for a health platform' },
      { place: 'Helsinki', detail: 'Exchange semester' },
      { place: 'Next', detail: 'AI Engineering and new projects' },
    ],
  },
  pointOfView: {
    statement: 'Build first. Share what you learn.',
    detail:
      'Technical depth and useful work are the foundation. I share decisions, results, and limitations that other people can inspect.',
  },
  about: [
    'I build with AI and share what I learn.',
    'I am going deeper into AI Engineering, with the ambition to create technology and companies with a global reach from Latin America.',
    'Through Villa for Tech, I share explanations, resources, and projects for people who want to understand AI, practice, and move forward professionally. There is also room for salsa, Chinese, and life away from the screen.',
    'I write mainly in Spanish, with technical material and selected adaptations in English. The sector and product for a future company remain open.',
  ],
  experience: [
    currentRole,
    {
      title: 'AI Engineer',
      organization: 'COMPUMAX',
      period: 'August 2026 - December 2026',
      details: [
        'Defined data flows and backend services for new products.',
        'Built integrations for the support chatbot and helped review the architecture and data model for an ERP migration.',
      ],
    },
    {
      title: 'Data Architect',
      organization: 'SaliHub',
      period: 'February 2026 - June 2026',
      resumeDetails: [
        'Designed the data architecture for a preventive health platform using PostgreSQL on AWS, with role-based access and data isolation across organizations.',
        'Wrote SQL migrations for auditing, consent management and reporting.',
      ],
      details: [
        'Designed PostgreSQL structures for a multi-tenant preventive-health platform, including schema migrations, access-control policies, auditability, consent, and reporting.',
        'Added database health checks and test scaffolding, and developed source-aware deduplication for health data arriving from multiple devices.',
        'Translated product, privacy, consent, and reporting requirements into schemas, migrations, and technical documentation.',
      ],
    },
    {
      title: 'AI Engineer',
      organization: 'COMPUMAX',
      period: 'December 2025 - February 2026',
      resumeDetails: [
        'Built a support-automation system with FastAPI, Chatwoot, Qdrant, PostgreSQL/pgvector, Redis, and Docker Compose.',
        'Implemented retrieval, intent routing, human escalation, logging, and internal adapters, with a human-only fallback.',
      ],
      details: [
        'Built a support-automation stack with FastAPI, Chatwoot, Qdrant, PostgreSQL/pgvector, Redis, and Docker Compose.',
        'Implemented retrieval over support material, intent routing, human escalation, a human-only fallback, logging, and internal service adapters.',
        'Structured the request path around retrieval, explicit fallback controls, and human ownership.',
      ],
    },
    {
      title: 'Machine Learning Engineer Intern',
      organization: 'Datalysis Group',
      period: 'February 2025 - June 2025',
      resumeDetails: [
        'Developed Python and Mage pipelines for data preparation, feature engineering, model evaluation, prediction, alerts, and export.',
        'Integrated PostgreSQL ingestion and export, kept predictions separate from evaluation metrics, and corrected schemas, write policies, and documentation.',
      ],
      details: [
        'Developed Python and Mage pipeline components for data preparation, feature engineering, model training and evaluation, prediction, alerts, and export.',
        'Worked on PostgreSQL ingestion and export paths while keeping predictions and evaluation metrics as separate outputs.',
        'Corrected evaluation units, schemas, write policies, duplicate exporters, and supporting documentation.',
      ],
    },
  ],
  education: [
    {
      institution: 'Universidad San Francisco de Quito (USFQ)',
      program: 'BEng, Computer Science Engineering',
      period: '2022 - 2026',
      detail:
        'Scholarship-supported undergraduate studies in computer science and software engineering; currently in the final year.',
    },
    {
      institution: 'University of Helsinki',
      program: 'Exchange studies, Data Science',
      period: 'August - December 2025',
      detail:
        'Exchange semester with a 4.83 / 5.0 average. MSc-level coursework in Engineering of ML Systems, Big Data Platforms, Trustworthy ML, and Software Architectures.',
    },
  ],
  leadership: [
    {
      title: 'Coordinator',
      organization: 'AI Safety Ecuador',
      period: '2025',
    },
    {
      title: 'Competitive Programming Instructor',
      organization: 'USFQ Competitive Programming Club',
      period: '2025',
    },
  ],
  certifications: [
    {
      name: 'Technical AI Safety',
      issuer: 'BlueDot Impact',
      date: 'January 2026',
    },
    {
      name: 'Machine Learning Specialization',
      issuer: 'IBM',
      date: 'October 2025',
    },
  ],
  honors: [
    {
      name: '2nd Place, IEEEXtreme 18.0, Ecuador',
      issuer: 'IEEE',
      date: 'October 2024',
    },
  ],
  skills: [
    'Data Architecture',
    'Machine Learning Engineering',
    'Data Engineering',
    'Software Architecture',
    'Database Design',
    'Machine Learning',
    'Generative AI',
    'MLOps',
    'PostgreSQL',
    'Database Security',
    'Backend Development',
    'Cloud Computing',
    'Python',
    'SQL',
    'Docker',
  ],
  languages: [
    { name: 'English', level: 'Native or bilingual proficiency' },
    { name: 'Spanish', level: 'Native or bilingual proficiency' },
    { name: 'Chinese', level: 'HSK 2' },
  ],
  links,
  proof: [
    {
      label: 'Current',
      value: currentRole.organization,
      detail: currentRole.title,
    },
    {
      label: 'International study',
      value: 'Exchange semester',
      detail: 'University of Helsinki · 4.83/5.0',
    },
    {
      label: 'Platform milestone',
      value: 'SaliHub',
      detail: 'Data Architect · platform featured in Forbes Ecuador',
    },
    {
      label: 'Recognition',
      value: '2nd in Ecuador',
      detail: 'IEEEXtreme 18.0 · IEEE',
    },
  ],
  lastVerified: '2026-12-20',
} as const;

export default profile;
