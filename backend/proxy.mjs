// FigurePanel render proxy — deploy as an AWS Lambda / Amplify function.
// Holds the PyMOL render API token server-side so it never ships to browsers.
//
// Environment:
//   PYMOL_API_BASE   e.g. https://pymol.0701.skin   (render backend origin)
//   PYMOL_API_TOKEN  bearer token for the render API (secret, server-only)
//   ALLOWED_ORIGIN   Amplify app origin, e.g. https://main.xxxx.amplifyapp.com
//
// Routes (API Gateway / Amplify function path):
//   POST /api/render-batch   {jobs:[{name,content,format,width,height,ray}]}
//   GET  /api/jobs           queue status
//   GET  /api/jobs/{id}      one job
//   GET  /api/results/{id}.png
const BASE = (process.env.PYMOL_API_BASE || '').replace(/\/$/, '');
const TOKEN = process.env.PYMOL_API_TOKEN || '';
const ORIGIN = process.env.ALLOWED_ORIGIN || '*';

const MAX_JOBS = 8;
const MAX_CONTENT_BYTES = 5 * 1024 * 1024; // per structure file

function reply(status, body, extra = {}) {
  return {
    statusCode: status,
    headers: {
      'Access-Control-Allow-Origin': ORIGIN,
      'Access-Control-Allow-Headers': 'Content-Type',
      'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
      ...extra,
    },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  };
}

async function forward(path, init = {}) {
  const r = await fetch(BASE + path, {
    ...init,
    headers: { Authorization: `Bearer ${TOKEN}`, ...(init.headers || {}) },
  });
  const type = r.headers.get('content-type') || 'application/json';
  if (type.startsWith('image/')) {
    const buf = Buffer.from(await r.arrayBuffer());
    return { ...reply(r.status, buf.toString('base64'), { 'Content-Type': type }), isBase64Encoded: true };
  }
  const text = await r.text();
  return reply(r.status, text, { 'Content-Type': type });
}

export async function handler(event) {
  const method = event.requestContext?.http?.method || event.httpMethod || 'GET';
  const path = event.rawPath || event.path || '';
  if (method === 'OPTIONS') return reply(204, '');
  if (!BASE || !TOKEN) return reply(500, { error: 'proxy not configured: set PYMOL_API_BASE and PYMOL_API_TOKEN' });

  try {
    if (method === 'POST' && path.endsWith('/api/render-batch')) {
      const data = JSON.parse(event.body || '{}');
      const jobs = Array.isArray(data.jobs) ? data.jobs : [];
      if (!jobs.length || jobs.length > MAX_JOBS)
        return reply(400, { error: `jobs must contain 1-${MAX_JOBS} panels` });
      for (const j of jobs) {
        if (!j.content || typeof j.content !== 'string')
          return reply(400, { error: 'each job needs structure content' });
        if (Buffer.byteLength(j.content) > MAX_CONTENT_BYTES)
          return reply(413, { error: 'structure file too large (5 MB max per panel)' });
        j.width = Math.min(Math.max(+j.width || 1200, 200), 2400);
        j.height = Math.min(Math.max(+j.height || 1000, 200), 2400);
        j.format = j.format === 'cif' ? 'cif' : 'pdb';
        j.ray = true;
      }
      return forward('/batch', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ jobs }),
      });
    }
    const m = path.match(/\/api\/(jobs(?:\/[A-Za-z0-9-]+)?|results\/[A-Za-z0-9-]+\.png)$/);
    if (method === 'GET' && m) return forward('/' + m[1]);
    return reply(404, { error: 'not found' });
  } catch (e) {
    return reply(502, { error: 'render backend unreachable: ' + e.message });
  }
}
