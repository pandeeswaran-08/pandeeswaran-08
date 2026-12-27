import fs from 'node:fs/promises';
import path from 'node:path';

const USERNAME = process.env.GITHUB_USER || 'pandeeswaran-08';
const TOKEN = process.env.GITHUB_TOKEN || '';
const OUT_DIR = path.resolve('assets');

const headers = {
  'User-Agent': 'pandeeswaran-profile-updater',
  Accept: 'application/vnd.github+json',
  ...(TOKEN ? { Authorization: `Bearer ${TOKEN}` } : {}),
};

const LANG_COLORS = {
  TypeScript: '#3178C6',
  Python: '#3572A5',
  HTML: '#e34c26',
  Kotlin: '#A97BFF',
  CSS: '#663399',
  JavaScript: '#f1e05a',
  Other: '#6e7681',
};

const esc = (s) =>
  String(s)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');

const minifySvg = (svg) =>
  svg
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/>\s+</g, '><')
    .replace(/\s{2,}/g, ' ')
    .trim();

async function ghJson(url) {
  const res = await fetch(url, { headers });
  if (!res.ok) {
    throw new Error(`GitHub API ${res.status} for ${url}: ${await res.text()}`);
  }
  return res.json();
}

function buildHero(data, dark) {
  const c = dark
    ? {
        bg1: '#0b0f17',
        bg2: '#131923',
        b1: '#36bcf7',
        b2: '#ffb347',
        b3: '#38ef7d',
        scan: '#ffb347',
        scanOp: '0.03',
        bar: '#8b949e',
        line: '#28303d',
        prompt: '#38ef7d',
        cmd: '#e6edf3',
        name: '#ffb347',
        role: '#36bcf7',
        meta: '#9ca3af',
        pillBg: '#0f291e',
        pillStroke: '#38ef7d',
        pillText: '#38ef7d',
        kpiBg: '#0d131d',
        kpiBorder: '#263040',
        kpiLbl: '#7d8590',
        kpiVal: '#e6edf3',
      }
    : {
        bg1: '#fffdf8',
        bg2: '#f7f1e3',
        b1: '#0284c7',
        b2: '#b45309',
        b3: '#059669',
        scan: '#b45309',
        scanOp: '0.025',
        bar: '#57606a',
        line: '#e2d9c5',
        prompt: '#059669',
        cmd: '#1f2328',
        name: '#b45309',
        role: '#0369a1',
        meta: '#57606a',
        pillBg: '#ecfdf5',
        pillStroke: '#059669',
        pillText: '#047857',
        kpiBg: '#f3ede0',
        kpiBorder: '#ddd3bd',
        kpiLbl: '#57606a',
        kpiVal: '#1f2328',
      };

  const kpis = [
    ['REPOS', String(data.publicRepos), c.role],
    ['STARS', String(data.totalStars), c.name],
    ['FOLLOWERS', String(data.followers), c.prompt],
    ['SYNC', data.updatedDate, c.meta],
  ];

  const kpiSvg = kpis
    .map(([label, val, accent], i) => {
      const x = 24 + i * 190;
      return `<rect x="${x}" y="128" width="178" height="24" rx="6" fill="${c.kpiBg}" stroke="${c.kpiBorder}" stroke-width="0.9"/><circle cx="${x + 12}" cy="140" r="2.8" fill="${accent}"/><text x="${x + 21}" y="143.5" class="kl">${esc(label)}</text><text x="${x + 168}" y="143.5" class="kv" text-anchor="end">${esc(val)}</text>`;
    })
    .join('');

  return minifySvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 166" width="800" height="166" fill="none" role="img" aria-label="Pandeeswaran Pichaipandi AI and Data Science Terminal">
  <defs>
    <linearGradient id="hb" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${c.bg1}"/>
      <stop offset="55%" stop-color="${c.bg2}"/>
      <stop offset="100%" stop-color="${c.bg1}"/>
    </linearGradient>
    <linearGradient id="hbr" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="${c.b1}" stop-opacity="0.5"/>
      <stop offset="50%" stop-color="${c.b2}" stop-opacity="0.85"/>
      <stop offset="100%" stop-color="${c.b3}" stop-opacity="0.5"/>
    </linearGradient>
    <pattern id="sc" width="4" height="4" patternUnits="userSpaceOnUse">
      <rect width="4" height="2" fill="transparent"/>
      <rect y="2" width="4" height="1" fill="${c.scan}" fill-opacity="${c.scanOp}"/>
    </pattern>
  </defs>
  <style>
    @keyframes blink{0%,49%{opacity:1}50%,100%{opacity:0}}
    @keyframes pd{0%,100%{opacity:.45}50%{opacity:1}}
    .tb{font:600 11px ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;fill:${c.bar}}
    .pr{font:700 13px ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;fill:${c.prompt}}
    .cm{font:500 13px ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;fill:${c.cmd}}
    .nm{font:800 31px "Segoe UI",system-ui,-apple-system,sans-serif;fill:${c.name};letter-spacing:.015em}
    .rl{font:600 12.8px ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;fill:${c.role}}
    .st{font:700 10px ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;fill:${c.pillText};letter-spacing:.05em}
    .kl{font:700 9.5px ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;fill:${c.kpiLbl};letter-spacing:.06em}
    .kv{font:700 10.5px ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;fill:${c.kpiVal}}
    .cur{animation:blink 1.05s steps(1) infinite;fill:${c.name}}
    .dl{animation:pd 2s ease-in-out infinite;fill:${c.prompt}}
  </style>
  <rect x="1" y="1" width="798" height="164" rx="12" fill="url(#hb)" stroke="url(#hbr)" stroke-width="1.3"/>
  <rect x="1" y="1" width="798" height="164" rx="12" fill="url(#sc)"/>
  <circle cx="22" cy="18" r="4.8" fill="#ff5f56"/>
  <circle cx="38" cy="18" r="4.8" fill="#ffbd2e"/>
  <circle cx="54" cy="18" r="4.8" fill="#27c93f"/>
  <text x="400" y="21.5" class="tb" text-anchor="middle">${esc(USERNAME)}@nscet:~/ai-portfolio</text>
  <rect x="614" y="9" width="164" height="18" rx="9" fill="${c.pillBg}" stroke="${c.pillStroke}" stroke-opacity="0.5" stroke-width="1"/>
  <circle cx="627" cy="18" r="3.2" class="dl"/>
  <text x="636" y="21.5" class="st">OPEN TO AI/ML ROLES</text>
  <line x1="16" y1="33" x2="784" y2="33" stroke="${c.line}" stroke-width="1"/>
  <text x="24" y="54" class="pr">~$</text>
  <text x="46" y="54" class="cm">whoami --verbose</text>
  <rect x="176" y="42" width="7.5" height="14" rx="1" class="cur"/>
  <text x="24" y="89" class="nm">${esc(data.name)}</text>
  <text x="24" y="113" class="rl">B.Tech AI &amp; DS (3rd Yr) @ NSCET · LLM/RAG · Multi-Agent · Full-Stack &amp; Android</text>
  ${kpiSvg}
</svg>`);
}

function buildDashboard(data, dark) {
  const c = dark
    ? {
        bg1: '#0b0f17',
        bg2: '#131923',
        border: '#2d3748',
        title: '#ffb347',
        sub: '#8b949e',
        line: '#28303d',
        box: '#0f1520',
        boxStroke: '#253042',
        lbl: '#8b949e',
        val: '#e6edf3',
        accent: '#36bcf7',
        accent2: '#38ef7d',
        accent3: '#ffb347',
        accent4: '#a97bff',
      }
    : {
        bg1: '#fffdf8',
        bg2: '#f7f1e3',
        border: '#ddd3bd',
        title: '#b45309',
        sub: '#57606a',
        line: '#e2d9c5',
        box: '#f3ede0',
        boxStroke: '#ddd3bd',
        lbl: '#57606a',
        val: '#1f2328',
        accent: '#0369a1',
        accent2: '#059669',
        accent3: '#b45309',
        accent4: '#6d28d9',
      };

  const metrics = [
    ['PUBLIC REPOS', String(data.publicRepos), c.accent],
    ['ORIGINAL PROJECTS', String(data.ownRepos), c.accent2],
    ['TOTAL STARS', String(data.totalStars), c.accent3],
    ['FOLLOWERS', String(data.followers), c.accent4],
  ];

  const metricSvg = metrics
    .map(([label, val, col], idx) => {
      const colIdx = idx % 2;
      const rowIdx = Math.floor(idx / 2);
      const x = 24 + colIdx * 158;
      const y = 46 + rowIdx * 46;
      return `<rect x="${x}" y="${y}" width="148" height="38" rx="8" fill="${c.box}" stroke="${c.boxStroke}" stroke-width="1"/><text x="${x + 12}" y="${y + 14}" class="ml">${esc(label)}</text><text x="${x + 12}" y="${y + 31}" class="mv" fill="${col}">${esc(val)}</text>`;
    })
    .join('');

  const barW = 392;
  let curX = 382;
  const barSegs = data.languages
    .map((l, i) => {
      const isLast = i === data.languages.length - 1;
      const w = isLast
        ? Math.max(4, 382 + barW - curX)
        : Math.max(4, Math.round((l.pct / 100) * barW) - 2);
      const x = curX;
      curX += w + 2;
      const color = LANG_COLORS[l.name] || LANG_COLORS.Other;
      return `<rect x="${x}" y="52" width="${w}" height="10" rx="3" fill="${color}"/>`;
    })
    .join('');

  const legendSvg = data.languages
    .map((l, i) => {
      const colIdx = i % 2;
      const rowIdx = Math.floor(i / 2);
      const x = 382 + colIdx * 200;
      const y = 82 + rowIdx * 20;
      const color = LANG_COLORS[l.name] || LANG_COLORS.Other;
      return `<circle cx="${x + 5}" cy="${y - 3.5}" r="4" fill="${color}"/><text x="${x + 15}" y="${y}" class="ln">${esc(l.name)}</text><text x="${x + 188}" y="${y}" class="lp" text-anchor="end">${l.pct.toFixed(1)}%</text>`;
    })
    .join('');

  return minifySvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 156" width="800" height="156" fill="none" role="img" aria-label="Live GitHub Engineering Telemetry">
  <defs>
    <linearGradient id="db" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${c.bg1}"/>
      <stop offset="55%" stop-color="${c.bg2}"/>
      <stop offset="100%" stop-color="${c.bg1}"/>
    </linearGradient>
  </defs>
  <style>
    .ht{font:700 11px ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;fill:${c.title};letter-spacing:.09em}
    .sb{font:500 9.5px ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;fill:${c.sub};letter-spacing:.04em}
    .ml{font:700 8.5px ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;fill:${c.lbl};letter-spacing:.06em}
    .mv{font:800 17px ui-monospace,SFMono-Regular,Menlo,Consolas,monospace}
    .ln{font:600 11px "Segoe UI",system-ui,sans-serif;fill:${c.val}}
    .lp{font:700 10.5px ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;fill:${c.lbl}}
  </style>
  <rect x="1" y="1" width="798" height="154" rx="12" fill="url(#db)" stroke="${c.border}" stroke-width="1.2"/>
  <text x="24" y="27" class="ht">ENGINEERING TELEMETRY</text>
  <text x="382" y="27" class="ht">BYTE-LEVEL LANGUAGE MIX</text>
  <text x="776" y="27" class="sb" text-anchor="end">LIVE API · ${esc(data.totalMB)} MB</text>
  <line x1="24" y1="36" x2="776" y2="36" stroke="${c.line}" stroke-width="1"/>
  ${metricSvg}
  <line x1="358" y1="46" x2="358" y2="132" stroke="${c.line}" stroke-width="1"/>
  ${barSegs}
  ${legendSvg}
  <text x="24" y="145" class="sb">LATEST PUSH: ${esc(data.latestRepo.length > 32 ? data.latestRepo.slice(0, 31) + '…' : data.latestRepo)} (${esc(data.latestPushDate)})</text>
  <text x="776" y="145" class="sb" text-anchor="end">SYNC ${esc(data.updatedDate)} · GITHUB API</text>
</svg>`);
}

async function main() {
  const user = await ghJson(`https://api.github.com/users/${USERNAME}`);
  const repos = await ghJson(`https://api.github.com/users/${USERNAME}/repos?per_page=100&sort=pushed`);
  const ownRepos = repos.filter((r) => !r.fork && r.name.toLowerCase() !== USERNAME.toLowerCase());
  const totalStars = repos.reduce((sum, r) => sum + (r.stargazers_count || 0), 0);

  const langTotals = {};
  for (let i = 0; i < ownRepos.length; i += 6) {
    const batch = ownRepos.slice(i, i + 6);
    const results = await Promise.all(batch.map((r) => ghJson(r.languages_url)));
    for (const langObj of results) {
      for (const [lang, bytes] of Object.entries(langObj)) {
        langTotals[lang] = (langTotals[lang] || 0) + bytes;
      }
    }
  }

  const grandTotal = Object.values(langTotals).reduce((a, b) => a + b, 0) || 1;
  const sorted = Object.entries(langTotals).sort((a, b) => b[1] - a[1]);
  const top = sorted.slice(0, 5);
  const otherBytes = sorted.slice(5).reduce((sum, [, b]) => sum + b, 0);
  const languages = top.map(([name, bytes]) => ({ name, bytes, pct: (bytes / grandTotal) * 100 }));
  if (otherBytes > 0) {
    languages.push({ name: 'Other', bytes: otherBytes, pct: (otherBytes / grandTotal) * 100 });
  }

  const latest = ownRepos[0] || repos[0];
  const updatedDate = new Date().toISOString().slice(0, 10);

  const data = {
    name: user.name || USERNAME,
    publicRepos: user.public_repos ?? repos.length,
    ownRepos: ownRepos.length,
    totalStars,
    followers: user.followers ?? 0,
    totalMB: (grandTotal / (1024 * 1024)).toFixed(2),
    latestRepo: latest?.name || USERNAME,
    latestPushDate: (latest?.pushed_at || updatedDate).slice(0, 10),
    updatedDate,
    languages,
  };

  await fs.mkdir(OUT_DIR, { recursive: true });
  await Promise.all([
    fs.writeFile(path.join(OUT_DIR, 'hero.svg'), buildHero(data, true) + '\n', 'utf8'),
    fs.writeFile(path.join(OUT_DIR, 'hero-light.svg'), buildHero(data, false) + '\n', 'utf8'),
    fs.writeFile(path.join(OUT_DIR, 'dashboard.svg'), buildDashboard(data, true) + '\n', 'utf8'),
    fs.writeFile(path.join(OUT_DIR, 'dashboard-light.svg'), buildDashboard(data, false) + '\n', 'utf8'),
  ]);

  console.log('Updated profile SVGs:', JSON.stringify(data));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
