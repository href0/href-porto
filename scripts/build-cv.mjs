#!/usr/bin/env node
/**
 * Executive Monochrome ATS-Friendly Resume Generator (pdfmake)
 *
 * Usage:
 *   npm run build:cv
 *
 * Output:
 *   public/cv-hermansyah-efendi.pdf
 */

import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { createRequire } from 'node:module'

const require = createRequire(import.meta.url)
const pdfmake = require('pdfmake')

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')
const OUT_PDF = path.join(ROOT, 'public', 'cv-hermansyah-efendi.pdf')

const CONTENT_WIDTH = 515.28 // A4 width (595.28pt) - 40pt left - 40pt right

function resolveFonts() {
  const serifDir = '/usr/share/fonts/truetype/liberation'
  const serifFiles = {
    normal: path.join(serifDir, 'LiberationSerif-Regular.ttf'),
    bold: path.join(serifDir, 'LiberationSerif-Bold.ttf'),
    italics: path.join(serifDir, 'LiberationSerif-Italic.ttf'),
    bolditalics: path.join(serifDir, 'LiberationSerif-BoldItalic.ttf'),
  }

  const hasSerif = Object.values(serifFiles).every((p) => fs.existsSync(p))
  if (hasSerif) {
    return {
      family: 'ExecutiveSerif',
      fonts: {
        ExecutiveSerif: serifFiles,
      },
    }
  }

  const robotoDir = path.join(ROOT, 'node_modules', 'pdfmake', 'fonts', 'Roboto')
  return {
    family: 'Roboto',
    fonts: {
      Roboto: {
        normal: path.join(robotoDir, 'Roboto-Regular.ttf'),
        bold: path.join(robotoDir, 'Roboto-Medium.ttf'),
        italics: path.join(robotoDir, 'Roboto-Italic.ttf'),
        bolditalics: path.join(robotoDir, 'Roboto-MediumItalic.ttf'),
      },
    },
  }
}

const { family: FONT_FAMILY, fonts } = resolveFonts()
pdfmake.setUrlAccessPolicy(() => false)
pdfmake.setLocalAccessPolicy(
  (filePath) => filePath.startsWith('/usr/share/fonts/') || filePath.startsWith(ROOT),
)
pdfmake.setFonts(fonts)

function sectionHeader(title, marginTop = 10) {
  return {
    unbreakable: true,
    margin: [0, marginTop, 0, 5],
    stack: [
      {
        text: title.toUpperCase(),
        fontSize: 9.8,
        bold: true,
        characterSpacing: 0.9,
        color: '#000000',
        margin: [0, 0, 0, 2],
      },
      {
        canvas: [
          {
            type: 'line',
            x1: 0,
            y1: 0,
            x2: CONTENT_WIDTH,
            y2: 0,
            lineWidth: 0.8,
            lineColor: '#111111',
          },
        ],
      },
    ],
  }
}

function bulletItem(lead, body) {
  const textRuns = lead
    ? [{ text: `${lead} `, bold: true, color: '#000000' }, { text: body, color: '#1F1F1F' }]
    : [{ text: body, color: '#1F1F1F' }]

  return {
    columns: [
      { text: '•', width: 10, bold: true, color: '#111111', fontSize: 9.2 },
      { text: textRuns, width: '*', fontSize: 9.1, lineHeight: 1.26 },
    ],
    margin: [4, 0, 0, 2.8],
  }
}

function roleEntry({ company, location, role, period, bullets, marginTop = 6, pageBreakBefore = false }) {
  return {
    margin: [0, pageBreakBefore ? 0 : marginTop, 0, 2],
    pageBreak: pageBreakBefore ? 'before' : undefined,
    stack: [
      {
        unbreakable: true,
        stack: [
          {
            columns: [
              { text: company, bold: true, fontSize: 10, color: '#000000', width: '*' },
              { text: location, fontSize: 8.9, color: '#333333', alignment: 'right', width: 'auto' },
            ],
            margin: [0, 0, 0, 1],
          },
          {
            columns: [
              { text: role, italics: true, fontSize: 9.2, color: '#262626', width: '*' },
              { text: period, italics: true, fontSize: 8.9, color: '#333333', alignment: 'right', width: 'auto' },
            ],
            margin: [0, 0, 0, 3.5],
          },
        ],
      },
      ...bullets.map(([lead, body]) => bulletItem(lead, body)),
    ],
  }
}

function projectEntry({ name, subtitle, linkText, linkUrl, bullets }) {
  const rightMeta = linkUrl
    ? {
        text: linkText,
        link: linkUrl,
        fontSize: 8.6,
        color: '#262626',
        decoration: 'underline',
        alignment: 'right',
        width: 'auto',
        noWrap: true,
      }
    : {
        text: subtitle,
        italics: true,
        fontSize: 8.6,
        color: '#404040',
        alignment: 'right',
        width: 'auto',
        noWrap: true,
      }

  return {
    unbreakable: true,
    margin: [0, 4.5, 0, 2],
    stack: [
      {
        columnGap: 10,
        columns: [
          {
            text: [
              { text: name, bold: true, fontSize: 9.6, color: '#000000' },
              ...(linkUrl && subtitle
                ? [{ text: ` — ${subtitle}`, italics: true, fontSize: 8.8, color: '#333333' }]
                : []),
            ],
            width: '*',
          },
          rightMeta,
        ],
        margin: [0, 0, 0, 2.5],
      },
      ...bullets.map(([lead, body]) => bulletItem(lead, body)),
    ],
  }
}

function skillRow(category, items) {
  return {
    columns: [
      { text: `${category}:`, bold: true, fontSize: 9.1, color: '#000000', width: 142 },
      { text: items, fontSize: 9.1, color: '#1F1F1F', width: '*', lineHeight: 1.25 },
    ],
    margin: [0, 0, 0, 2.6],
  }
}

const docDefinition = {
  info: {
    title: 'Hermansyah Efendi — Backend Software Engineer CV',
    author: 'Hermansyah Efendi',
    subject: 'Backend Software Engineer Resume (ATS)',
    keywords:
      'Hermansyah Efendi, Backend Software Engineer, Node.js, NestJS, TypeScript, Express.js, Bun, Hono, PostgreSQL, Drizzle ORM, RabbitMQ, Redis, DragonFly, Standard Webhooks, INSW, Lnest',
  },
  pageSize: 'A4',
  pageMargins: [40, 34, 40, 38],
  defaultStyle: {
    font: FONT_FAMILY,
    fontSize: 9.2,
    color: '#1F1F1F',
  },
  footer(currentPage, pageCount) {
    return {
      margin: [40, 8, 40, 0],
      columns: [
        {
          text: 'Hermansyah Efendi — Backend Software Engineer  ·  byhref.dev',
          fontSize: 7.8,
          color: '#595959',
        },
        {
          text: `Page ${currentPage} of ${pageCount}`,
          fontSize: 7.8,
          color: '#595959',
          alignment: 'right',
        },
      ],
    }
  },
  content: [
    // === CENTERED EXECUTIVE HEADER ===
    {
      alignment: 'center',
      stack: [
        {
          text: 'HERMANSYAH EFENDI',
          fontSize: 20,
          bold: true,
          characterSpacing: 1.4,
          color: '#000000',
          margin: [0, 0, 0, 2],
        },
        {
          text: 'Backend Software Engineer  ·  Distributed Integrations, APIs & Platform Engineering',
          fontSize: 9.8,
          italics: true,
          color: '#262626',
          margin: [0, 0, 0, 4],
        },
        {
          fontSize: 8.8,
          color: '#262626',
          margin: [0, 0, 0, 1.5],
          text: [
            'Jakarta Pusat, DKI Jakarta, Indonesia   •   ',
            { text: '+62 852-1949-4301 (WhatsApp)', link: 'https://wa.me/6285219494301', color: '#111111' },
            '   •   ',
            { text: 'herman@byhref.dev', link: 'mailto:herman@byhref.dev', color: '#111111' },
          ],
        },
        {
          fontSize: 8.8,
          color: '#262626',
          margin: [0, 0, 0, 4],
          text: [
            { text: 'byhref.dev', link: 'https://byhref.dev', color: '#111111', decoration: 'underline' },
            '   •   ',
            { text: 'github.com/href0', link: 'https://github.com/href0', color: '#111111', decoration: 'underline' },
            '   •   ',
            {
              text: 'linkedin.com/in/href0',
              link: 'https://www.linkedin.com/in/href0',
              color: '#111111',
              decoration: 'underline',
            },
          ],
        },
      ],
    },

    // === SUMMARY ===
    sectionHeader('Professional Summary', 6),
    {
      text:
        'Backend Software Engineer with 6+ years of production experience designing resilient APIs, national-scale multi-ministry integrations, and internal backend platforms. Strong specialization in TypeScript, Node.js (NestJS, Express.js, Bun, Hono), PostgreSQL, Drizzle ORM, RabbitMQ, and Redis/DragonFly. Proven track record decoupling mission-critical government infrastructure (Indonesia National Single Window — SSm Pengangkut, Single Billing, PAB, Air Transport) and self-initiating a modular NestJS framework (Lnest) that replaced copy-pasted backend repositories.',
      fontSize: 9.1,
      lineHeight: 1.3,
      color: '#1F1F1F',
      margin: [0, 0, 0, 2],
    },

    // === WORK EXPERIENCE (PAGE 1) ===
    sectionHeader('Work Experience', 9),

    roleEntry({
      company: 'Ministry of Finance, Republic of Indonesia',
      location: 'Jakarta Pusat, Indonesia',
      role: 'Backend Developer — Indonesia National Single Window (INSW) · Full-time',
      period: 'Mar 2026 – Present',
      marginTop: 2,
      bullets: [
        [
          'Event-Driven Billing & Maritime Decoupling:',
          'Separated centralized state revenue billing (Single Billing / MPN / SIMPONI) from maritime vessel submissions (SSm Pengangkut) using a transactional outbox, lease-based Standard Webhooks (encrypted secrets, timestamped HMAC signatures), and a dedicated HTTP-less NestJS RabbitMQ worker with per-agency queues, fencing tokens, DLQ, graceful drain, and >=90% unit test coverage.',
        ],
        [
          'Internal Backend Framework (Lnest):',
          'Self-initiated and architected a modular 2-package pnpm monorepo framework (NestJS 11, Drizzle ORM, subpath runtime exports, interactive CLI generators, 3-line quality presets, fail-open Redis, Pino-to-Loki logging, OpenAPI/Scalar, VitePress docs) replacing copy-pasted backend services across teams.',
        ],
        [
          'Next-Gen Air Transport Platform (SSm Pengangkut Udara):',
          'Designed and built the aviation arrival, departure, and manifest submission backend on Lnest using design-first ADRs, local RS256 JWKS JWT verification, cursor pagination, granular section locking, and signed-URL PDF document delivery.',
        ],
        [
          'PAB (SIPT) & Read-Only API Catalogue:',
          'Maintained Inter-Island Goods Movement (PAB) integrations connecting port vessel records, trade reporting, and port operator gatepasses, plus built a minimal-privilege (SELECT-only) NestJS + Drizzle API Catalogue over legacy schemas.',
        ],
        [
          'Zero-Downtime Database Operations:',
          'Authored DBA pre-check, backfill, and rollback cutover runbooks while tuning high-traffic PostgreSQL and Redis/DragonFly paths for reliability and strict data integrity.',
        ],
      ],
    }),

    roleEntry({
      company: 'PT. Nashta Global Utama',
      location: 'Jakarta, Indonesia',
      role: 'Backend Developer — Assigned to Ministry of Finance (INSW)',
      period: 'Feb 2024 – Feb 2026',
      marginTop: 7,
      bullets: [
        [
          'Multi-Ministry Integrations:',
          'Built and maintained INSW microservices integrating Ministry of Transportation (Inaport), Ministry of Trade, Ministry of Health (Sinkarkes), and Ministry of Finance (Tax & Customs).',
        ],
        [
          'Asynchronous Messaging & Caching:',
          'Engineered scalable Node.js, Express.js, and PostgreSQL services utilizing RabbitMQ for asynchronous inter-ministry exchange and Redis for hot-path caching.',
        ],
        [
          'PostgreSQL Performance Tuning:',
          'Identified top slow queries in TemBoard and applied query decomposition strategies to improve index utilization and significantly lower query execution latency.',
        ],
        [
          'Operational Reliability:',
          'Hardened production services with structured error handling, logging, observability, and cross-functional engineering reviews.',
        ],
      ],
    }),

    roleEntry({
      company: 'PT. Uruz Solusi Teknologi',
      location: 'Indonesia',
      role: 'Fullstack Developer — Enterprise Resource Planning (ERP) & Point of Sale (POS)',
      period: 'Nov 2022 – Feb 2024',
      marginTop: 7,
      bullets: [
        [
          'ERP & POS Core Modules:',
          'Built a full-stack ERP and POS platform (Node.js, Express.js, Angular, MySQL) spanning product catalogs, multi-warehouse inventory, inter-warehouse transfers, stock control, and sales transactions.',
        ],
        [
          'Marketplace & Data Pipelines:',
          'Integrated Tokopedia and Shopee APIs for automated product catalog management and stock synchronization alongside Excel import/export workflows.',
        ],
        [
          'Relational Schema Optimization:',
          'Designed and tuned MySQL schemas to preserve operational stock accuracy and responsive reporting.',
        ],
      ],
    }),

    // === PAGE 2 CONTINUATION ===
    sectionHeader('Work Experience (Continued)', 0),
    roleEntry({
      company: 'PT. Karkoon Mandiri Sentosa',
      location: 'Indonesia',
      role: 'Backend Developer — E-Commerce Platform (Google Cloud Platform)',
      period: 'Dec 2020 – Sep 2022',
      marginTop: 2,
      bullets: [
        [
          'Commerce API Architecture:',
          'Led backend development of product catalog, order lifecycle, payment, and user management services using Node.js, Express.js, MySQL, and Redis.',
        ],
        [
          'Multi-Client Integration & Cloud Ops:',
          'Designed consistent REST APIs serving web, mobile, and internal backends while managing MySQL databases and deployments on Google Cloud Platform (GCP).',
        ],
      ],
    }),

    roleEntry({
      company: 'RSUD H. Abdurrahman Sayoeti',
      location: 'Jambi, Indonesia',
      role: 'IT Support — Healthcare Software Management',
      period: 'Nov 2019 – Dec 2020',
      marginTop: 7,
      bullets: [
        [
          null,
          'Maintained, updated, and configured hospital healthcare software systems to uphold daily clinical and operational availability.',
        ],
        [
          null,
          'Partnered with internal teams and external vendors to diagnose incidents, tune system performance, and resolve user issues.',
        ],
      ],
    }),

    // === SELECTED ARCHITECTURE & OPEN SOURCE ===
    sectionHeader('Selected Architecture & Open Source', 10),

    projectEntry({
      name: 'Lnest — Internal NestJS Backend Framework',
      subtitle: 'Self-Initiated Platform (NDA-Safe)',
      bullets: [
        [
          null,
          'Extracted 40+ template releases into a 2-package pnpm monorepo (runtime subpath exports + CLI/presets) with TypeScript module augmentation, Drizzle schema factories, streaming DTO-validated Excel import, and VitePress 4-track documentation.',
        ],
      ],
    }),

    projectEntry({
      name: 'Bun Hono Drizzle Starter',
      subtitle: 'TypeScript API Starter',
      linkText: 'github.com/href0/bun-hono-drizzle-starter',
      linkUrl: 'https://github.com/href0/bun-hono-drizzle-starter',
      bullets: [
        [
          null,
          'Production-minded TypeScript API starter combining Bun, Hono, Drizzle ORM, automatic OpenAPI/Swagger documentation, JWT authentication, smart pagination, Docker setup, and flexible data seeding.',
        ],
      ],
    }),

    projectEntry({
      name: '@href00/envx',
      subtitle: 'Open Source npm Package & CLI',
      linkText: 'npmjs.com/package/@href00/envx',
      linkUrl: 'https://www.npmjs.com/package/@href00/envx',
      bullets: [
        [
          null,
          'Lightweight environment variable manager and CLI tool for Node.js applications, published publicly on npm and GitHub.',
        ],
      ],
    }),

    // === TECHNICAL SKILLS ===
    sectionHeader('Technical Skills', 10),
    skillRow('Languages', 'TypeScript, JavaScript, SQL, PHP'),
    skillRow('Runtimes & Frameworks', 'Node.js, NestJS, Express.js, Bun, Hono, Laravel, CodeIgniter, Angular'),
    skillRow('Data, Messaging & Cache', 'PostgreSQL, MySQL, RabbitMQ, Redis / DragonFly, MongoDB, Firebase'),
    skillRow(
      'ORM, Contracts & Security',
      'Drizzle ORM, Prisma, Sequelize, Knex, TypeORM, Zod, OpenAPI / Scalar, Standard Webhooks, JWT / JWKS',
    ),
    skillRow(
      'Infra, Testing & Observability',
      'Docker, Git, GitLab CI, Google Cloud Platform (GCP), TemBoard, Pino / Grafana Loki, SonarQube, Vitest / Jest, pnpm Monorepo',
    ),

    // === EDUCATION ===
    sectionHeader('Education', 10),
    {
      unbreakable: true,
      margin: [0, 2, 0, 6],
      stack: [
        {
          columns: [
            { text: 'STIKOM Dinamika Bangsa Jambi', bold: true, fontSize: 10, color: '#000000', width: '*' },
            { text: 'Jambi, Indonesia', fontSize: 8.9, color: '#333333', alignment: 'right', width: 'auto' },
          ],
          margin: [0, 0, 0, 1],
        },
        {
          columns: [
            {
              text: 'Bachelor of Science in Computer Engineering',
              italics: true,
              fontSize: 9.2,
              color: '#262626',
              width: '*',
            },
            { text: 'Jan 2015 – Jan 2019', italics: true, fontSize: 8.9, color: '#333333', alignment: 'right', width: 'auto' },
          ],
        },
      ],
    },

    // === CONFIDENTIALITY & PORTFOLIO NOTE ===
    {
      margin: [0, 8, 0, 0],
      text: [
        { text: 'Portfolio & Architecture Case Studies: ', bold: true, fontSize: 8.4, color: '#333333' },
        { text: 'https://byhref.dev', link: 'https://byhref.dev', fontSize: 8.4, color: '#111111', decoration: 'underline' },
        {
          text: '  —  All government and enterprise systems are described at an architectural level in compliance with NDA policies.',
          fontSize: 8.4,
          color: '#525252',
        },
      ],
    },
  ],
}

// Force clean page break right before "Work Experience (Continued)"
const contIdx = docDefinition.content.findIndex(
  (block) => block?.stack?.[0]?.text === 'WORK EXPERIENCE (CONTINUED)',
)
if (contIdx !== -1) {
  docDefinition.content[contIdx].pageBreak = 'before'
}

fs.mkdirSync(path.dirname(OUT_PDF), { recursive: true })
await pdfmake.createPdf(docDefinition).write(OUT_PDF)
const stat = fs.statSync(OUT_PDF)
console.log(`Generated ${OUT_PDF} (${stat.size.toLocaleString()} bytes, font: ${FONT_FAMILY})`)
