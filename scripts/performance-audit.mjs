// Reproducible Lighthouse lab checks. Local runs use inert vendor stubs and
// seed content; pass the production URL for a real remote lab measurement.
import { spawn } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:net';
import { chromium } from 'playwright';
import lighthouse from 'lighthouse';
import desktopConfig from 'lighthouse/core/config/desktop-config.js';
import { auditOrigin } from './lib/audit-origin.mjs';
import { LIGHTHOUSE_ANALYTICS_BEACONS } from './lib/analytics-guard.mjs';

// Page never painted, never started navigating, or Chrome showed a one-off interstitial: a runner/page-load hiccup, retried up to 3 times.
// Any other Lighthouse error, and a persistent one, still fails the audit.
export const TRANSIENT_LIGHTHOUSE_CODES = new Set(['NO_NAVSTART', 'NO_FCP', 'CHROME_INTERSTITIAL_ERROR']);

const remote = process.argv.find(arg => /^https?:\/\//.test(arg));
const out = process.env.OQC_QA_OUTPUT || 'artifacts/performance';
mkdirSync(out, { recursive: true });
const port = remote ? null : await new Promise(resolve => {
  const socket = createServer();
  socket.listen(0, '127.0.0.1', () => {
    const port = socket.address().port;
    socket.close(() => resolve(port));
  });
});
const base = auditOrigin(remote || `http://127.0.0.1:${port}`).origin;
let server, logs = '';
const results = [];
try {
  if (!remote) {
    server = spawn(process.execPath, ['node_modules/next/dist/bin/next', 'start', '--hostname', '127.0.0.1', '--port', String(port)], { stdio: ['ignore', 'pipe', 'pipe'] });
    server.stdout.on('data', chunk => { logs += chunk; });
    server.stderr.on('data', chunk => { logs += chunk; });
    let ready = false;
    for (let attempt = 0; attempt < 100; attempt++) {
      if (server.exitCode !== null) throw Error(`Server stopped: ${logs}`);
      try { if ((await fetch(base + '/robots.txt')).ok) { ready = true; break; } } catch { /* bounded startup */ }
      await new Promise(resolve => setTimeout(resolve, 200));
    }
    if (!ready) throw Error(`Server startup timed out: ${logs}`);
  }
  const chrome = process.env.CHROMIUM_PATH || chromium.executablePath();
  // OQC_PERF_PATHS="/,/pricing" audits several public paths; default is the homepage only.
  const paths = (process.env.OQC_PERF_PATHS || '/').split(',').map(p => p.trim()).filter(p => p.startsWith('/'));
  for (const path of paths) {
  const url = base + (path === '/' ? '' : path);
  const tag = path === '/' ? '' : path.replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '') + '-';
  for (const device of ['mobile', 'desktop']) {
    // Retry transient Chrome trace-start failures; they are infrastructure noise,
    // not a page-quality result. A persistent failure still fails the audit.
    const { launch } = await import('chrome-launcher');
    let completed = false;
    for (let attempt = 1; attempt <= 3 && !completed; attempt++) {
      const launched = await launch({ chromePath: chrome, chromeFlags: ['--headless', '--no-sandbox', '--disable-dev-shm-usage'] });
      try {
        const result = await lighthouse(url, {
          port: launched.port,
          output: ['json', 'html'],
          onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'],
          // Remote runs keep the tag scripts (real cost) but never send a hit to analytics or ads.
          blockedUrlPatterns: remote ? LIGHTHOUSE_ANALYTICS_BEACONS : ['*googletagmanager.com/*', '*google-analytics.com/*', '*app.hatchium.ai/*', '*/_vercel/speed-insights/*'],
        }, device === 'desktop' ? desktopConfig : undefined);
        const { lhr, report } = result;
        if (lhr.runtimeError) {
          const error = new Error(JSON.stringify(lhr.runtimeError));
          error.code = lhr.runtimeError.code;
          throw error;
        }
        writeFileSync(`${out}/${tag}${device}.json`, report[0]);
        writeFileSync(`${out}/${tag}${device}.html`, report[1]);
        const metrics = Object.fromEntries(['first-contentful-paint', 'largest-contentful-paint', 'total-blocking-time', 'cumulative-layout-shift', 'speed-index'].map(id => [id, lhr.audits[id].numericValue]));
        const summary = { device, url, fetchTime: lhr.fetchTime, lighthouseVersion: lhr.lighthouseVersion, mode: remote ? 'remote lab' : 'local lab; vendor scripts blocked; seed content', scores: Object.fromEntries(Object.entries(lhr.categories).map(([id, value]) => [id, Math.round(value.score * 100)])), metrics, diagnostics: Object.values(lhr.audits).filter(a => a.score !== null && a.score < 1).map(a => ({ id: a.id, title: a.title, value: a.displayValue })) };
        results.push(summary);
        console.log(JSON.stringify(summary, null, 2));
        completed = true;
      } catch (error) {
        if (!TRANSIENT_LIGHTHOUSE_CODES.has(error.code) || attempt === 3) throw error;
        console.warn(`Transient Lighthouse ${error.code} for ${url} (${device}); retry ${attempt + 1}/3`);
        await new Promise(resolve => setTimeout(resolve, 1500 * attempt));
      } finally {
        await launched.kill();
      }
    }
  }
  }
} finally {
  server?.kill();
  writeFileSync(`${out}/server.log`, logs);
  writeFileSync(`${out}/summary.json`, JSON.stringify(results, null, 2));
}
