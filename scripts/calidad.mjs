/**
 * Automatic quality checks:
 *   - Lighthouse (mobile and desktop presets): accessibility, performance, best practices, SEO.
 *     The accessibility score comes from axe-core, which Lighthouse runs inside.
 *   - No horizontal scroll from 320 px, and full-page screenshots at 375, 768 and 1440 px.
 *
 *   node scripts/calidad.mjs [base-url]   (default: the live preview)
 *
 * Reports go to calidad/: Lighthouse HTML per page and preset, screenshots, and resumen.json.
 * Uses the installed Chrome, or the browser in CHROME_PATH.
 * Note: the site sends noindex on purpose, so the SEO score loses the "is-crawlable" audit.
 */
import { existsSync } from 'node:fs';
import { mkdir, writeFile } from 'node:fs/promises';
import { launch } from 'chrome-launcher';
import lighthouse from 'lighthouse';
import desktopConfig from 'lighthouse/core/config/desktop-config.js';
import puppeteer from 'puppeteer-core';

const BASE = (process.argv[2] ?? 'https://fecamm-landing-practicas.enric-albert-federg.workers.dev').replace(/\/$/, '');
const CHROME = process.env.CHROME_PATH ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe';
if (existsSync(CHROME)) process.env.CHROME_PATH = CHROME;

const PAGINES = {
  inici: '/',
  projecte: '/projectes/fecamm-dona/',
  legal: '/privacitat/',
};
const ANCHOS = [320, 375, 768, 1440];
const OUT = 'calidad';

await mkdir(`${OUT}/capturas`, { recursive: true });
const resumen = { data: new Date().toISOString(), base: BASE, lighthouse: [], responsive: [] };
let fallos = 0;

const chrome = await launch({ chromeFlags: ['--headless=new'] });
try {
  for (const preset of ['mobil', 'escriptori']) {
    for (const [nom, path] of Object.entries(PAGINES)) {
      const { lhr, report } = await lighthouse(
        `${BASE}${path}`,
        { port: chrome.port, output: ['html', 'json'], logLevel: 'error', onlyCategories: ['accessibility', 'performance', 'best-practices', 'seo'] },
        preset === 'escriptori' ? desktopConfig : undefined,
      );
      await writeFile(`${OUT}/lighthouse-${preset}-${nom}.html`, report[0]);
      await writeFile(`${OUT}/lighthouse-${preset}-${nom}.json`, report[1]);
      const nota = (c) => Math.round(lhr.categories[c].score * 100);
      const fallides = (cat) =>
        lhr.categories[cat].auditRefs.map((r) => lhr.audits[r.id]).filter((a) => a.score !== null && a.score < 1 && a.scoreDisplayMode !== 'informative').map((a) => a.id);
      const fila = {
        preset,
        nom,
        path,
        accessibilitat: nota('accessibility'),
        rendiment: nota('performance'),
        bonesPractiques: nota('best-practices'),
        seo: nota('seo'),
        LCP: lhr.audits['largest-contentful-paint'].displayValue,
        CLS: lhr.audits['cumulative-layout-shift'].displayValue,
        TBT: lhr.audits['total-blocking-time'].displayValue,
        a11yFallides: fallides('accessibility'),
        seoFallides: fallides('seo'),
      };
      if (fila.accessibilitat < 95 || fila.rendiment < 90) fallos++;
      resumen.lighthouse.push(fila);
      console.log(
        `${preset.padEnd(10)} ${nom.padEnd(8)} a11y ${fila.accessibilitat}  perf ${fila.rendiment}  bp ${fila.bonesPractiques}  seo ${fila.seo}  LCP ${fila.LCP}  ${fila.a11yFallides.join(', ')}`,
      );
    }
  }
} finally {
  await chrome.kill();
}

const browser = await puppeteer.launch({ executablePath: process.env.CHROME_PATH, headless: true });
try {
  const page = await browser.newPage();
  for (const ancho of ANCHOS) {
    await page.setViewport({ width: ancho, height: 900, deviceScaleFactor: 1 });
    for (const [nom, path] of Object.entries(PAGINES)) {
      await page.goto(`${BASE}${path}`, { waitUntil: 'networkidle0' });
      const desborde = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      if (desborde > 0) fallos++;
      resumen.responsive.push({ ancho, nom, desbordePx: desborde });
      if (ancho !== 320 && nom === 'inici') await page.screenshot({ path: `${OUT}/capturas/${ancho}-${nom}.png`, fullPage: true });
      console.log(`${desborde > 0 ? 'FALLO' : 'ok   '} ${String(ancho).padStart(4)} px ${nom}${desborde > 0 ? ` desborda ${desborde}px` : ''}`);
    }
  }
} finally {
  await browser.close();
}

await writeFile(`${OUT}/resumen.json`, JSON.stringify(resumen, null, 2));
console.log(fallos ? `\n${fallos} fallo(s). Detalle en ${OUT}/.` : `\nTodo correcto. Informes en ${OUT}/.`);
process.exit(fallos ? 1 : 0);
