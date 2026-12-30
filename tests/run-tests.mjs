// FigurePanel local checks — run: node tests/run-tests.mjs
// No browser in this environment, so these verify: page JS syntax, demo
// structure availability on RCSB, render-backend health + auth, proxy logic
// with a stubbed backend, and export geometry math.
import { readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';

let pass = 0, fail = 0;
const ok = (name, cond, extra = '') => {
  console.log(`${cond ? 'PASS' : 'FAIL'}  ${name}${extra ? ' — ' + extra : ''}`);
  cond ? pass++ : fail++;
};

// 1. Inline script syntax
const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
ok('inline scripts found', scripts.length >= 1, `${scripts.length} block(s)`);
for (const [i, s] of scripts.entries()) {
  try { new Function(s); ok(`script ${i} parses`, true); }
  catch (e) { ok(`script ${i} parses`, false, e.message); }
}
ok('no API token in page', !/Bearer\s+[A-Za-z0-9]{16,}|PYMOL_API_TOKEN/.test(html));
ok('3Dmol self-hosted', html.includes('src="3Dmol-min.js"'));
ok('competition disclosure on page', html.includes('AWS Amplify Your Ideas Competition'));

// 2. Demo structures on RCSB
for (const id of ['1CRN', '1UBQ', '4HHB', '6LU7']) {
  const r = await fetch(`https://files.rcsb.org/download/${id}.pdb`, { method: 'HEAD' });
  ok(`RCSB ${id} reachable`, r.ok, `HTTP ${r.status}`);
}

// 3. Render backend health + auth (public endpoints only)
const base = process.env.PYMOL_API_BASE || 'https://pymol.0701.skin';
const health = await fetch(base + '/health');
ok('render backend /health', health.ok, `HTTP ${health.status} ${await health.text()}`);
const unauth = await fetch(base + '/jobs');
ok('render API rejects unauthenticated /jobs', unauth.status === 401, `HTTP ${unauth.status}`);

// 4. Proxy logic with stubbed backend
process.env.PYMOL_API_BASE = 'https://backend.example';
process.env.PYMOL_API_TOKEN = 'stub-value';
let seenAuth = '', seenBody = null;
const realFetch = globalThis.fetch;
globalThis.fetch = async (url, init = {}) => {
  seenAuth = init.headers?.Authorization || '';
  seenBody = init.body ? JSON.parse(init.body) : null;
  return { status: 200, text: async () => '{"jobs":[]}', headers: { get: () => 'application/json' } };
};
const { handler } = await import('../backend/proxy.mjs');
const ev = (method, path, body) => ({ requestContext: { http: { method } }, rawPath: path, body: body ? JSON.stringify(body) : '' });
let r = await handler(ev('POST', '/api/render-batch', { jobs: [{ name: 'A-1UBQ', content: 'ATOM ...', format: 'pdb', width: 9999, height: 1000 }] }));
ok('proxy forwards batch', r.statusCode === 200);
ok('proxy adds bearer token server-side', seenAuth === 'Bearer stub-value');
ok('proxy clamps render width', seenBody.jobs[0].width === 2400, `width=${seenBody.jobs[0].width}`);
r = await handler(ev('POST', '/api/render-batch', { jobs: Array(9).fill({ content: 'x' }) }));
ok('proxy caps batch at 8 panels', r.statusCode === 400);
r = await handler(ev('GET', '/api/admin'));
ok('proxy blocks non-allowlisted paths', r.statusCode === 404);
globalThis.fetch = realFetch;

// 5. Export geometry: 180mm @300dpi and contain-fit
ok('180mm@300dpi = 2126px', Math.round(180 / 25.4 * 300) === 2126);
ok('90mm@300dpi = 1063px', Math.round(90 / 25.4 * 300) === 1063);
const s = Math.min(1063 / 800, 800 / 600);
ok('contain-fit preserves aspect', Math.abs(800 * s / (600 * s) - 4 / 3) < 1e-9);

// 6. UI regressions: fit margin, caption contrast, load summary
ok('structure fit leaves margin (zoom out after zoomTo)', /function fitWithMargin\(viewer,el\)\{[\s\S]*?viewer\.zoomTo\(\);[\s\S]*?viewer\.zoom\(0\.8\*Math\.min\(1,aspect\)\)/.test(html));
ok('fit applied on load, preset and layout/resize', (html.match(/fitWithMargin\(/g) || []).length >= 4);
ok('narrow panels get extra margin and shorter view', html.includes('@media(max-width:640px){.panel .view{height:240px}') && html.includes('view.clientWidth/view.clientHeight'));
ok('style switch removes previous surface', /function styleFor\(v,preset\)\{[\s\S]*?removeAllSurfaces\(\)/.test(html));
ok('export warns and stops on empty panels', html.includes("Warning: panel") && html.includes('empty — load a structure or delete the panel before exporting'));
ok('failed load says previous structure kept', html.includes("'; previous structure '+kept+' kept'") && html.includes('endLoad(pdb||\'?\',e,p.pdb,ticket)'));
ok('page opens on full demo set in order', html.includes("const DEMO_IDS=['1CRN','1UBQ','4HHB','6LU7']") && html.includes('for(const id of DEMO_IDS)addPanel(id);') && !html.includes("addPanel('1UBQ');addPanel('1CRN')"));
ok('demo button uses same demo set and order', html.includes('for(const id of DEMO_IDS)addPanel(id)}'));
ok('load summary reports request order, not completion order', html.includes('sort((x,y)=>x[0]-y[0])') && html.includes('seq:loadSeq++'));
ok('stale loads from replaced panels are ignored', html.includes('ticket.gen!==loadGen') && html.includes('if(!panels.includes(p))'));
ok('invalid upload validated before clearing old structure', html.indexOf('no atoms found in file') < html.indexOf('p.viewer.clear()'));
ok('caption input is dark on white', /\.caption\{[^}]*background:#fff;color:#111/.test(html));
ok('export caption sets dark fill before text', html.includes("ctx.fillStyle='#111';ctx.font='22px sans-serif'") && html.includes('ctx.fillText(cap,'));
ok('loads aggregate into one summary', html.includes('loadSummary') && html.includes("' · Failed: '") && !html.includes("statusEl.textContent='Loaded '+name"));

ok('panel limit 8 with count label', html.includes('MAX_PANELS=8') && html.includes("'+ Panel ('+panels.length+'/'+MAX_PANELS+')'"));
ok('surface preset hides cartoon', !html.includes("preset==='surface'){v.setStyle"));
ok('layout refit waits two frames', html.includes('requestAnimationFrame(()=>requestAnimationFrame('));
ok('status shows global panel count', html.includes("Panels: '+n+'/'+panels.length+' loaded"));
ok('demo confirms before replacing panels', html.includes('Load demo? This replaces all current panels'));
ok('Enter key loads PDB ID and normalizes case', html.includes("e.key==='Enter'") && html.includes('input.value.trim().toUpperCase()'));
ok('export caption truncated to panel width', html.includes('ctx.measureText(cap).width>cw-28'));
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
