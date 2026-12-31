# FigurePanel: from four structures to one journal-ready figure in a minute

*Built for the AWS Amplify Your Ideas Competition — #workplace-efficiency*

## The problem I kept hitting

Anyone who writes structural-biology papers knows the last-mile ritual. The
science is done, the structures are solved, and then you spend an evening in
desktop PyMOL rendering panel A, panel B, panel C and panel D one at a time —
trying to remember which exact style, colour scheme and zoom you used for the
first one — before dragging four PNGs into PowerPoint, nudging them into a
grid, typing the A/B/C/D labels by hand and hoping the exported image is still
sharp enough for the journal. It is slow, it is error-prone, and every
reviewer comment that asks for one more comparison structure sends you back to
the start. FigurePanel is my attempt to delete that ritual: load several
structures, apply one consistent style to all of them at once, get automatic
panel labels and captions, and export a single composite image at journal
width — double column 180 mm or single column 90 mm at 300 dpi — in one click.

## What I built

FigurePanel is a static web app. Each panel loads a structure by PDB ID from
the RCSB Protein Data Bank, or from a PDB/mmCIF file you upload (uploads are
parsed locally in the browser for preview and never leave your machine). One
style selector restyles every panel together — rainbow cartoon, chain colours,
surface or stick — so panels can never drift out of sync. Labels and captions
are generated automatically and stay editable. Export composites the panels on
a canvas at the exact pixel width a journal asks for, preserving aspect ratio
instead of stretching. A demo button loads four classic structures (1CRN,
1UBQ, 4HHB, 6LU7) so a first-time visitor sees a finished 2×2 figure in
seconds. For final quality, panels are designed to be sent to a PyMOL ray-tracing
backend through a small proxy function: the browser posts the batch, a
sequential worker renders each panel, and any job that runs out of memory or
times out is marked failed and skipped so one bad structure never blocks the
rest. The proxy code and its tests are in the repository; until the function
is deployed, the Ray-traced button says so honestly instead of pretending to
queue.

## How Amplify and the Agent Toolkit fit in

The app is deployed on the Amplify free tier from its GitHub repository, so
every push to the main branch republishes the site automatically.
The AWS Amplify skill from the AWS Agent Toolkit was installed on
2026-12-31 with `aws agent-toolkit add-skill --skill-name aws-amplify`;
the install log is committed at `docs/agent-toolkit-proof.txt`. The skill
was installed after the first working version and then used to check the
Amplify hosting configuration against the skill's guidance: this project is
a static site on Amplify Hosting (`amplify.yml`, no build step, artifacts
from the repository root), which matches the skill's static-site hosting
path, so no configuration change was needed. The frontend
is deliberately boring — static HTML with a self-hosted 3Dmol.js engine, no
build step — because the interesting work happens in the visitor's browser
(WebGL preview) and in the render queue. Amplify gives that static frontend a
public URL, HTTPS and a deploy pipeline from the GitHub repository for free,
which is exactly the shape this app needs. One design decision mattered more
than any framework choice: the render API is protected by a bearer token, and
a token must never ship inside a public web page. So the page is built to call a
same-origin `/api/render-batch` proxy (a Lambda/Amplify function) that adds the
token server-side, caps batches at eight panels and five megabytes per
structure, and only forwards an allowlist of paths. The token will exist only
in the function's environment variables.

## The aha moment

My aha moment came from a bug in an earlier single-structure page: clicking an
example said "loaded, 660 atoms" yet showed nothing, because a welcome overlay
was never hidden and covered the canvas. The structure had rendered perfectly —
underneath an opaque div. That taught me the real lesson of this build:
researchers do not distrust tools because the science is wrong, they distrust
them because the feedback lies. So FigurePanel treats honest status as a
feature: every load, style change, queue submission and export reports what
actually happened, and failures say why. A tool that admits "proxy not
deployed yet" earns more trust than one that silently does nothing.

## What it costs to run

Almost nothing, which is the point. The Amplify frontend runs on the free tier:
$0 within free limits for a static site of this size. Structure data comes from
RCSB PDB for free, and preview rendering burns the visitor's own GPU, not mine.
The only paid component is the optional ray-tracing backend: a t4g.small EC2
instance at about $0.0212 per hour, roughly $15 a month if left running
around the clock, and far less if started only for rendering sessions; during
development it was covered by AWS promotional credits. The proxy function is designed to run
within Lambda's free tier at this scale. Total steady-state cost: effectively
$0 for preview-only use, and about the price of two coffees a month for
ray-traced final figures.

## What I would do differently

Next I would add a shared scale bar computed from each structure's bounding
box, TIFF/PDF export for journals that insist on them, AlphaFold ID lookup,
and saved figure recipes (a small JSON of panels, styles and captions) so a
figure can be regenerated identically months later when a reviewer asks. I
would also move the demo structures into the repository so the first screen
works even if RCSB is unreachable. But the core workflow — many structures,
one style, one labelled composite, journal size, one click — is live today,
and it already turns an evening of panel-wrangling into about a minute.

<!-- Live app: https://figurepanel.amplify.app
     Repository: https://github.com/z493309460-cloud/figurepanel
     Video link: fill in after recording. Word count must stay >= 500. -->
