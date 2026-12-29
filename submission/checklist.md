# Submission checklist — Amplify Your Ideas (deadline 2027-01-16 15:59 Beijing)

Official rules: https://builder.aws.com/build/hackathons/f6996585-e410-3e91-911c-cffaf779e7ae/amplify-your-ideas?tab=rules

## Done in this repo
- [x] App prototype: multi-panel grid, RCSB load, upload PDB/mmCIF, unified
      styles, A/B/C/D labels + captions, journal-size PNG export
- [x] 3Dmol.js self-hosted (no CDN dependency)
- [x] Render proxy code (`backend/proxy.mjs`) — token server-side only
- [x] Local tests: `node tests/run-tests.mjs` (syntax, RCSB, backend health/auth, proxy)
- [x] amplify.yml (static, no build), README with architecture + running cost
- [x] Article draft 500+ words incl. running cost (`article-draft.md`)
- [x] Video script <3 min with verbal competition mention (`video-script.md`)

## Needs user login / authorization (stop here, do not fake)
- [ ] Install AWS Agent Toolkit Amplify skill and capture proof:
      `aws agent-toolkit add-skill --skill-name aws-amplify`
      then `aws agent-toolkit list-installed-skills` — save output/screenshot
      to `docs/agent-toolkit-proof.txt`. (AWS CLI is not installed in the
      agent environment and AWS credentials are the user's.)
- [ ] Create public GitHub repo under the user's account and push this folder
      (`gh` is present but not logged in).
- [ ] Deploy on Amplify free tier from that repo; record the public URL.
- [ ] Deploy `backend/proxy.mjs` as Lambda/Amplify function with
      PYMOL_API_BASE / PYMOL_API_TOKEN / ALLOWED_ORIGIN set by the user.
- [ ] Record + upload demo video (public), description starts with
      #AWSAmplifyCompetition.
- [ ] Publish article on AWS Builder Center, tag #workplace-efficiency.
- [ ] Submit project form with: live URL, repo link, video link, article
      link, skill-use proof. Submit by 2027-01-13, do not ride the deadline.

## Verify before submitting
- [ ] Public URL opens logged-out, demo loads four structures, export works
- [ ] README links (live URL / video) filled in, no placeholder left
- [ ] No token or credential anywhere in repo history
- [ ] Article word count ≥ 500, running cost stated, category tag set
