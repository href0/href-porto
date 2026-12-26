export const profile = {
  name: 'Hermansyah Efendi',
  role: 'Backend Developer',
  location: 'Jakarta, Indonesia',
  email: 'me@hrefdev.be',
  github: 'https://github.com/href0',
  linkedin: 'https://www.linkedin.com/in/href0',
  resume: 'https://1drv.ms/b/c/cc791e3ca1ce62da/IQAnL3jGVupvRpP_ZA8wgG0GAefxRwAuxFe4193DrwSgzbI?e=PZXZJB',
}

export type Project = {
  id: string
  name: string
  category: 'Enterprise' | 'Open source'
  description: string
  contributions: string[]
  stack: string[]
  links?: { label: string; url: string }[]
  visual: 'system' | 'package' | 'starter' | 'inventory' | 'commerce'
}

export const projects: Project[] = [
  {
    id: 'insw', name: 'Indonesia National Single Window', category: 'Enterprise',
    description: 'Government integration platform connecting multiple ministries and agencies for trade, transport, revenue and public services.',
    contributions: [
      'Unified vessel arrival and departure submissions (SSm Pengangkut) across ministry workflows.',
      'Inter-island goods movement (PAB) and centralized state revenue payments (MPN).',
      'Asynchronous inter-ministry data exchange with RabbitMQ, Redis caching and PostgreSQL query optimization.',
    ],
    stack: ['Node.js', 'Express', 'PostgreSQL', 'RabbitMQ', 'Redis'],
    visual: 'system',
  },
  {
    id: 'envx', name: '@href00/envx', category: 'Open source',
    description: 'A lightweight, type-safe environment variable manager for Node.js applications.',
    contributions: [
      'TypeScript support and environment variable validation.',
      'Configuration management and CLI tooling, published on npm.',
    ],
    stack: ['TypeScript', 'Node.js', 'CLI'],
    links: [
      { label: 'GitHub', url: 'https://github.com/href0/envx' },
      { label: 'npm', url: 'https://www.npmjs.com/package/@href00/envx' },
      { label: 'Website', url: 'http://envx.hrefdev.be/' },
    ],
    visual: 'package',
  },
  {
    id: 'starter', name: 'Bun Hono Drizzle Starter', category: 'Open source',
    description: 'A starter template for modern TypeScript APIs with Bun, Hono and Drizzle ORM.',
    contributions: [
      'Smart pagination and automatically generated OpenAPI documentation.',
      'JWT authentication, validation, Docker support and flexible data seeding.',
    ],
    stack: ['Bun', 'Hono', 'Drizzle ORM', 'TypeScript', 'PostgreSQL'],
    links: [
      { label: 'GitHub', url: 'https://github.com/href0/bun-hono-drizzle-starter' },
      { label: 'API docs', url: 'https://bun-starter.hrefdev.be/swagger-doc' },
    ],
    visual: 'starter',
  },
  {
    id: 'erp', name: 'ERP & Point of Sale', category: 'Enterprise',
    description: 'An ERP and POS application spanning product management, warehouse operations, sales and marketplace integrations.',
    contributions: [
      'Product, inventory, inter-warehouse transfer and sales modules.',
      'Excel imports and exports, plus Tokopedia and Shopee integration for product and stock synchronization.',
      'MySQL schema design and query optimization.',
    ],
    stack: ['Node.js', 'Express', 'Angular', 'MySQL', 'Marketplace APIs'],
    visual: 'inventory',
  },
  {
    id: 'commerce', name: 'E-commerce Backend', category: 'Enterprise',
    description: 'Backend services for products, orders, payments and user management, deployed on Google Cloud Platform.',
    contributions: [
      'Designed APIs for data exchange between web, mobile and backend services.',
      'Managed MySQL databases and cloud deployment.',
    ],
    stack: ['Node.js', 'Express', 'MySQL', 'GCP', 'Redis'],
    visual: 'commerce',
  },
]

export const experience = [
    {
      company: 'Ministry of Finance, Republic of Indonesia',
      role: 'Backend Developer',
      period: 'Mar 2026 - Present',
      project: 'Indonesia National Single Window (INSW)',
      highlights: [
        'Lead the backend development and feature enhancement of the INSW ecosystem using Node.js, Express, and PostgreSQL to streamline government public services',
        'Architected a unified Single Submission system for vessel arrival and departure (SSm Pengangkut), consolidating workflows from multiple ministries',
        'Developed and managed the Inter-Island Goods Movement (PAB) system to ensure seamless domestic logistics tracking and data validation',
        'Engineered a centralized government payment service via MPN (State Revenue Module), consolidating multiple institutional invoices into a single billing code',
        'Optimized high-traffic API performance and ensured system scalability using Node.js, Express, RabbitMQ, and Redis Cache',
        'Maintained rigorous security standards and robust monitoring for inter-departmental data exchange, ensuring high reliability and data integrity',
      ],
      tech: ['Node.js', 'Express', 'PostgreSQL', 'RabbitMQ', 'Redis Cache'],
      current: true,
    },
    {
      company: 'PT. Nashta Global Utama',
      role: 'Backend Developer',
      period: 'Feb 2024 - Feb 2026',
      project: 'Ministry of Finance - Indonesia National Single Window (INSW)',
      highlights: [
        'Developed and maintained INSW application, integrating with multiple government ministries: Ministry of Transportation (Inaport), Ministry of Trade, Ministry of Health, and Ministry of Finance (Pajak & Bea Cukai)',
        'Designed and optimized backend services using Node.js, Express, and PostgreSQL with microservices architecture',
        'Implemented message queue system with RabbitMQ for asynchronous inter-ministry data exchange and Redis for caching layer',
        'Identified and optimized top slow queries in TemBoard, significantly improving database efficiency and reducing query execution time',
        'Implemented query decomposition strategies to improve indexing usage and minimize unnecessary computations',
      ],
      tech: ['Node.js', 'Express', 'PostgreSQL', 'RabbitMQ', 'Redis', 'Microservices', 'TemBoard'],
      current: false,
    },
    {
      company: 'PT. Uruz Solusi Teknologi',
      role: 'Fullstack Developer',
      period: 'Nov 2022 - Feb 2024',
      project: 'Enterprise Resource Planning (ERP) & Point of Sale (POS) System',
      highlights: [
        'Developed full-stack ERP application including Point of Sale (POS) with Angular frontend and Node.js backend',
        'Built comprehensive product management, warehouse management, inter-warehouse transfer, and stock management modules',
        'Implemented sales transaction system with Excel data import/export functionality',
        'Integrated third-party e-commerce platforms (Tokopedia, Shopee) for automated product management and stock synchronization',
        'Designed and optimized MySQL database schema, ensuring data integrity and optimal query performance',
      ],
      tech: ['Node.js', 'Express.js', 'Angular', 'MySQL', 'Tokopedia API', 'Shopee API', 'Excel Integration'],
      current: false,
    },
    {
      company: 'PT. Karkoon Mandiri Sentosa',
      role: 'Backend Developer',
      period: 'Dec 2020 - Sep 2022',
      project: 'E-Commerce Platform',
      highlights: [
        'Led the development of robust and scalable backend components for an e-commerce platform',
        'Designed, developed, and optimized APIs for data exchange between frontend, mobile app, and backend services',
        'Managed MySQL databases and implemented cloud-based solutions on Google Cloud Platform (GCP)',
      ],
      tech: ['Node.js', 'Express.js', 'MySQL', 'GCP'],
      current: false,
    },
    {
      company: 'RSUD H. Abdurrahman Sayoeti',
      role: 'IT Support',
      period: 'Nov 2019 - Dec 2020',
      project: 'Healthcare Software Management',
      highlights: [
        'Conducted regular maintenance, updates, and configurations of healthcare software',
        'Collaborated with internal teams and software vendors to address issues and optimize system performance',
        'Responded to user inquiries, diagnosed software-related problems, and provided timely resolutions',
      ],
      tech: ['Healthcare Software', 'System Maintenance'],
      current: false,
    },
  ]

export const stack = [
  { label: 'Languages', items: ['TypeScript', 'JavaScript', 'PHP'] },
  { label: 'Runtime & frameworks', items: ['Node.js', 'Bun', 'Express.js', 'Hono', 'NestJS', 'Laravel', 'CodeIgniter'] },
  { label: 'Data & messaging', items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'RabbitMQ'] },
  { label: 'ORM & query builders', items: ['Drizzle ORM', 'Prisma', 'Sequelize', 'Knex', 'TypeORM'] },
  { label: 'Infrastructure & tools', items: ['Docker', 'Git', 'Google Cloud Platform', 'CI/CD', 'TemBoard'] },
]
