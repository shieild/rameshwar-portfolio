import { chromium } from '@playwright/test'
import { readFile } from 'node:fs/promises'
import { profile, skills, projects, achievements } from '../src/portfolio.js'

const { name, location, role, study, education, social, resume } = profile
const font = await readFile('node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2', 'base64')
const base = `<!doctype html><html lang="en"><title>${name} – ${role}</title>
<style>
@font-face {font-family:Inter;src:url(data:font/woff2;base64,${font});font-weight:100 900}
body {margin:0;font:13px/1.44 Inter,sans-serif;color:#20304a}
h1,h2,h3,p {margin:0}
h1 {color:#101c34;font-size:28px;letter-spacing:-1px}
h2 {font-size:15px;color:#1d54bf;border-bottom:1px solid #d5e1f3;margin:11px 0 4px;padding-bottom:2px}
h3 {font-size:14px}
a {color:#154bab}
small {font-size:12px;font-weight:500;color:#355480}
article {margin-top:7px}
b {font-weight:620}
</style>`
const link = (label, href) => `<a href="${href}">${label}</a>`
const browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL || undefined })
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } })
  await page.setContent(base + `
    <h1>${name}</h1>
    <h3>${role} · ${study}</h3>
    ${location} &nbsp; · &nbsp; ${Object.entries(social).map(([label,url]) => link(label,url)).join(' &nbsp; · &nbsp; ')}
    <h2>Profile</h2>
    <p>${profile.summary} ${profile.background}</p>
    <h2>Education</h2>
    <b>${education.degree}</b> &nbsp; · &nbsp; ${education.start}–${education.end} &nbsp; · &nbsp; CGPA ${education.cgpa}
    <p>${education.university}</p>
    <h2>Technical skills</h2>
    ${Object.entries(skills).map(([key,items]) => `<p><b style="display:inline-block;width:138px">${key}</b>${items.join(', ')}</p>`).join('')}
    <h2>Projects</h2>
    ${projects.map(p => `<article>
      <h3>${p.name} ${p.subtitle ? '– ' + p.subtitle : ''} <small>${p.status || ''}
      ${p.demo ? ' · ' + link('Live demo',p.demo) : ''} ${p.source ? ' · ' + link('Source',p.source) : ''}</small></h3>
      <small>${p.stack.join(' · ')}</small>
      <p>${p.description} ${p.detail}</p>
    </article>`).join('')}
    <h2>Achievements and activities</h2>
    ${achievements.map(item => `<p>• ${item.title} — ${item.text}</p>`).join('')}
    <h2>Languages</h2>${profile.languages.join(' · ')}
  `)
  await page.evaluate(() => document.fonts.ready)
  await page.pdf({ path: 'public/' + resume, format: 'A4', tagged: true,
    margin: { top: '10mm', bottom: '10mm', left: '13mm', right: '13mm' } })

  const image = async file => 'data:image/webp;base64,' + await readFile('public/' + file + '.webp', 'base64')
  await page.setContent(base + `<style>
    body {background:#edf6ff url(${await image('pune')}) no-repeat right bottom;background-size:940px}
    img {width:178px;border-radius:50%;border:7px solid white;box-shadow:0 6px 30px #284f7d20}
    main {padding:80px;background:linear-gradient(100deg,#f6faff 28%,transparent 80%);height:630px;box-sizing:border-box}
    h1 {margin:24px 0 6px;font-size:66px;letter-spacing:-3px}
    p {font-size:32px;font-weight:550;color:#1648a8}
    </style><main><img src="${await image('portrait')}"><h1>${name}</h1><p>${role}</p></main>`)
  await page.evaluate(() => document.fonts.ready)
  await page.screenshot({ path: 'public/preview.png' })
} finally {
  await browser.close()
}
