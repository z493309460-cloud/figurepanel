# FigurePanel

Publication-ready multi-panel protein figures in the browser: load several
structures, apply one consistent style, add A/B/C/D labels and captions, and
export a single journal-size PNG — instead of rendering panels one by one in
desktop PyMOL and assembling them by hand in PowerPoint.

Built for the AWS Amplify Your Ideas hackathon (category: workplace-efficiency).

- **Live app:** https://figurepanel.amplify.app
- **Repository:** https://github.com/z493309460-cloud/figurepanel
- **Demo video:** to be added before submission
This is a new, previously unpublished application and workflow.

## What it does
- Multi-panel grid (1–4 columns), each panel loads a structure by PDB ID (RCSB)
  or from an uploaded PDB/mmCIF file (preview parsed locally in the browser)
- One-click consistent styles across all panels (rainbow cartoon, chain colors, surface, stick)
- Automatic A/B/C/D panel labels + editable captions
- Single-click composite export at journal widths (single column 90 mm /
  double column 180 mm at 300 dpi, plus 1200 / 1800 / 2400 px), aspect preserved
- Demo button loads 1CRN · 1UBQ · 4HHB · 6LU7 as a finished 2×2 figure

## Architecture
- **Frontend:** static site (HTML + 3Dmol.js, self-hosted) deployed on **AWS Amplify free tier**
- **Preview rendering:** 3Dmol.js WebGL in the visitor's browser
- **Final ray-traced rendering:** PyMOL render backend on a small EC2 instance
  (batch queue, sequential worker, OOM/timeout skip, token auth), reached only
  through `backend/proxy.mjs` — a Lambda/Amplify function that holds the API
  token server-side. The token never ships in the web page. Deployed
  2026-12-31 as Lambda `figurepanel-render-proxy` (ap-southeast-2); the page
  calls its function URL directly (Amplify Gen3 has no same-origin rewrite
  to an external URL) and polls for ray-traced PNG results.

## Tests
`node tests/run-tests.mjs` — page syntax, RCSB demo availability, render
backend health/auth, proxy guardrails, export geometry.

## Running cost
- Amplify free tier: $0 for this static frontend within free limits
- Render backend: t4g.small ≈ $0.0212/hour, covered by AWS credits during the hackathon
- Structure data: RCSB PDB (free)

## Run locally
Open `index.html` in a browser (internet needed for RCSB structure fetch), or
serve the folder: `python3 -m http.server 8000`

## Deploy on Amplify
Connect this repo in the Amplify console; `amplify.yml` publishes the static
site with no build step.
