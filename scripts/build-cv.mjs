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
const profile = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/profile.json'), 'utf8'))
const heading = text => ({ text, bold: true, fontSize: 13, margin: [0, 15, 0, 4] })
fs.mkdirSync(path.dirname(OUT_PDF), { recursive: true })
await pdfmake.createPdf({
  pageSize: 'A4',
  defaultStyle: { font: FONT_FAMILY, fontSize: 10.5, lineHeight: 1.22 },
  content: [
    { text: profile.name, fontSize: 24, bold: true },
    { text: profile.role + '  /  Jakarta, Indonesia', fontSize: 14 },
    { text: profile.email + '   •   github.com/href0   •   linkedin.com/in/href0', margin: [0, 5, 0, 8] },
    profile.intro,
    heading('Experience'),
    ...profile.jobs.flatMap(([, dates, role, company, detail]) => [
      { text: role + ' — ' + company, bold: true, margin: [0, 7, 0, 0] },
      { text: dates, color: '#454545', fontSize: 10 },
      detail,
    ]),
    heading('Technical skills'),
    ...profile.skills.map(([label, tools]) => label + ' — ' + tools),
    heading('Open source'),
    { text: 'github.com/href0/envx — Typed configuration and CLI for Node.js', link: 'https://github.com/href0/envx' },
    { text: 'github.com/href0/bun-hono-drizzle-starter — API starter', link: 'https://github.com/href0/bun-hono-drizzle-starter' },
    heading('Education'),
    'B.Sc. in Computer Engineering, STIKOM Dinamika Bangsa Jambi (2015–2019)',
  ],
}).write(OUT_PDF)
