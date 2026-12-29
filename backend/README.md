# Render proxy

The browser preview needs no backend. Ray-traced panels call the existing
PyMOL render queue (batch submit, single sequential worker, OOM/timeout jobs
are marked failed and skipped). That API requires a bearer token, and a token
must never be embedded in a public web page — so `proxy.mjs` sits in between:

```
FigurePanel (Amplify) --POST /api/render-batch--> proxy (Lambda/Amplify function)
                                                      |  adds Authorization: Bearer <token>
                                                      v
                                              PyMOL render backend /batch
```

## Deploy
1. Create a Lambda function (Node.js 20+) from `proxy.mjs`, or an Amplify
   function with the same handler.
2. Set environment variables:
   - `PYMOL_API_BASE` — render backend origin
   - `PYMOL_API_TOKEN` — render API token (secret; server-side only)
   - `ALLOWED_ORIGIN` — the Amplify app URL
3. Expose it at `/api/*` (API Gateway HTTP API or Amplify rewrite rule
   `/api/<*>` → function URL) so the frontend's same-origin calls work.

## Guardrails in the proxy
- Max 8 panels per batch, 5 MB structure content per panel
- Render size clamped to 200–2400 px per side
- Only `/batch`, `/jobs`, `/jobs/{id}`, `/results/{id}.png` are forwarded
