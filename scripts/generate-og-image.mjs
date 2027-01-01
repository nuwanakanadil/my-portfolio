/**
 * Generates the 1200x630 branded Open Graph / Twitter Card image (public/og-image.png)
 * using local assets and headless Edge/Chrome (strictly $0, zero external APIs).
 */
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const root = process.cwd();
const publicDir = path.join(root, 'public');
const outPng = path.join(publicDir, 'og-image.png');

function toDataUri(relPath, mime = 'image/png') {
  const full = path.join(publicDir, relPath);
  const b64 = fs.readFileSync(full).toString('base64');
  return `data:${mime};base64,${b64}`;
}

const avatarUri = toDataUri('my-photo.jpg', 'image/jpeg');
const rewearUri = toDataUri('projects/demo/1.png', 'image/png');
const flowUri = toDataUri('projects/kivrenza-flow-dashboard.png', 'image/png');
const erpUri = toDataUri('projects/kivrenza-erp-dashboard.png', 'image/png');

const html = `<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    width: 1200px;
    height: 630px;
    overflow: hidden;
    background: #09090B;
    color: #FAFAFA;
    font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
    background-image:
      radial-gradient(ellipse 65% 55% at 85% 10%, rgba(255, 115, 0, 0.22), transparent 65%),
      linear-gradient(to right, rgba(36, 36, 43, 0.45) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(36, 36, 43, 0.45) 1px, transparent 1px);
    background-size: 100% 100%, 48px 48px, 48px 48px;
    display: flex;
    padding: 48px 54px;
    gap: 44px;
    align-items: center;
  }
  .left { flex: 1.05; display: flex; flex-direction: column; justify-content: space-between; height: 100%; }
  .brand { display: flex; align-items: center; gap: 14px; }
  .avatar {
    width: 64px; height: 64px; border-radius: 16px; object-fit: cover;
    border: 2px solid #FF7300;
  }
  .badge {
    display: inline-flex; align-items: center; gap: 8px;
    padding: 6px 14px; border-radius: 999px;
    background: rgba(255, 115, 0, 0.14); border: 1px solid rgba(255, 115, 0, 0.45);
    color: #FF9B45; font-size: 15px; font-weight: 600; width: fit-content;
  }
  .dot { width: 8px; height: 8px; border-radius: 50%; background: #FF7300; }
  h1 { font-size: 50px; line-height: 1.08; font-weight: 800; letter-spacing: -0.03em; margin-top: 18px; }
  .accent { color: #FF7300; }
  .sub { margin-top: 16px; font-size: 20px; line-height: 1.45; color: #A1A1AA; }
  .meta {
    display: flex; align-items: center; justify-content: space-between;
    border-top: 1px solid #24242B; padding-top: 18px; font-size: 15px; color: #A1A1AA;
  }
  .meta strong { color: #FAFAFA; }
  .right {
    flex: 0.95; display: flex; flex-direction: column; gap: 16px;
  }
  .card {
    background: #151519; border: 1px solid #2A2A34; border-radius: 16px;
    overflow: hidden; box-shadow: 0 20px 50px rgba(0, 0, 0, 0.5);
  }
  .card img { display: block; width: 100%; height: 100%; object-fit: cover; }
  .main-shot { height: 270px; }
  .row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; height: 170px; }
  .tag {
    position: relative;
  }
  .pill {
    position: absolute; bottom: 10px; left: 10px;
    background: rgba(9, 9, 11, 0.86); border: 1px solid #2A2A34;
    padding: 4px 10px; border-radius: 8px; font-size: 12px; font-weight: 600; color: #FAFAFA;
  }
</style>
</head>
<body>
  <div class="left">
    <div>
      <div class="brand">
        <img class="avatar" src="${avatarUri}" alt="Nuwanaka Nadil" />
        <div>
          <div style="font-size: 22px; font-weight: 700;">Nuwanaka Nadil</div>
          <div style="font-size: 15px; color: #FF9B45; font-weight: 600;">Full-Stack Developer · Founder, Kivrenza Technologies</div>
        </div>
      </div>
      <div style="margin-top: 26px;" class="badge"><span class="dot"></span>Remote from Sri Lanka · Worldwide Clients</div>
      <h1>Websites &amp; Software Built for <span class="accent">Real Business</span></h1>
      <p class="sub">Custom web apps, responsive landing pages, admin dashboards, mobile apps &amp; SaaS platforms.</p>
    </div>
    <div class="meta">
      <span><strong>nuwanakanadil-portfolio.me</strong></span>
      <span>Fiverr · GitHub · Kivrenza</span>
    </div>
  </div>
  <div class="right">
    <div class="card main-shot tag">
      <img src="${flowUri}" alt="Kivrenza Flow" />
      <div class="pill">Kivrenza Flow · SaaS</div>
    </div>
    <div class="row">
      <div class="card tag">
        <img src="${rewearUri}" alt="ReWear" />
        <div class="pill">ReWear · Marketplace</div>
      </div>
      <div class="card tag">
        <img src="${erpUri}" alt="Kivrenza ERP" />
        <div class="pill">Kivrenza ERP</div>
      </div>
    </div>
  </div>
</body>
</html>`;

const tmpHtml = path.join(root, '.astro', 'og-template.html');
fs.mkdirSync(path.dirname(tmpHtml), { recursive: true });
fs.writeFileSync(tmpHtml, html, 'utf8');

const browserCandidates = [
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
];
const browser = browserCandidates.find((p) => fs.existsSync(p));
if (!browser) {
  throw new Error('No local Edge/Chrome binary found to render og-image.png');
}

execFileSync(browser, [
  '--headless=new',
  '--disable-gpu',
  '--hide-scrollbars',
  '--window-size=1200,630',
  `--screenshot=${outPng}`,
  `file:///${tmpHtml.replace(/\\/g, '/')}`,
]);

console.log('Generated OG image:', outPng, fs.statSync(outPng).size, 'bytes');
