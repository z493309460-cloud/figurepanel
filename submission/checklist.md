# Submission checklist — Amplify Your Ideas (deadline 2027-01-16 15:59 Beijing)

Official rules: https://builder.aws.com/build/hackathons/f6996585-e410-3e91-911c-cffaf779e7ae/amplify-your-ideas?tab=rules

## Done in this repo
- [x] App prototype: multi-panel grid, RCSB load, upload PDB/mmCIF, unified
      styles, A/B/C/D labels + captions, journal-size PNG export
- [x] 3Dmol.js self-hosted (no CDN dependency)
- [x] Render proxy code (`backend/proxy.mjs`) — token server-side only
- [x] Local tests: `node tests/run-tests.mjs` — 36/36 on 2026-12-30 (syntax, RCSB, backend health/auth, proxy, UI regressions)
- [x] Upload parsing verified 2026-12-30: bundled 3Dmol parses 1CRN PDB and mmCIF, 327 atoms each (file-picker click itself not yet driven in a live browser)
- [x] Public repo https://github.com/z493309460-cloud/figurepanel and Amplify deployment https://figurepanel.amplify.app (second-round fixes live; third-round fixes local, push approval timed out 2026-12-29)
- [x] amplify.yml (static, no build), README with architecture + running cost
- [x] Article draft 500+ words incl. running cost (`article-draft.md`)
- [x] Video script <3 min with verbal competition mention (`video-script.md`)

## Needs user login / authorization (stop here, do not fake)
- [x] Install AWS Agent Toolkit Amplify skill and capture proof:
      installed 2026-12-31 (aws-amplify v3, Codex/universal), proof log at
      `docs/agent-toolkit-proof.txt`; hosting config checked against the
      skill, no change needed for the static site.
- [x] Deploy `backend/proxy.mjs` as Lambda `figurepanel-render-proxy`
      (2026-12-31, ap-southeast-2, env vars set, real 1CRN ray-traced job
      verified end to end; frontend calls the function URL directly).
- [ ] Record + upload demo video (public), description starts with
      #AWSAmplifyCompetition.
- [ ] Publish article on AWS Builder Center, tag #workplace-efficiency.
- [ ] Submit project form with: live URL, repo link, video link, article
      link, skill-use proof. Submit by 2027-01-13, do not ride the deadline.

## Verify before submitting
- [ ] Public URL opens logged-out, demo loads four structures, export works
- [x] README live URL + repo link filled in; video link still to add, no other placeholder left (video script URLs filled 2026-12-30)
- [ ] No token or credential anywhere in repo history
- [ ] Article word count ≥ 500, running cost stated, category tag set
