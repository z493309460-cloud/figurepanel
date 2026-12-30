# FigurePanel demo video script (< 3 minutes, target ~2:20)

Rules from the official page: verbal mention of the competition in the video,
`#AWSAmplifyCompetition` at the start of the video description, public on
YouTube / Vimeo / Facebook Video / Youku. No prices in narration.

## Description (first line)
#AWSAmplifyCompetition — FigurePanel: multi-panel protein figures in the browser, built on AWS Amplify. #workplace-efficiency
Live app: https://figurepanel.amplify.app · Code: https://github.com/z493309460-cloud/figurepanel

## Script
- 0:00–0:12 — Screen: empty FigurePanel. Narration: "This is FigurePanel,
  built for the AWS Amplify Your Ideas Competition. It turns several protein
  structures into one journal-ready multi-panel figure."
- 0:12–0:35 — Click "Load demo". Four panels fill (1CRN, 1UBQ, 4HHB, 6LU7).
  "One click loads four classic structures from the RCSB Protein Data Bank,
  already labelled A, B, C and D."
- 0:35–1:00 — Switch style rainbow → chain colours → surface; all panels
  change together. "One style selector restyles every panel at once, so your
  figure can never drift out of sync. You can also upload your own PDB or
  mmCIF file — preview parsing happens locally in your browser."
- 1:00–1:25 — Edit a caption, toggle labels off/on, change layout 2×2 → 3
  columns. "Captions stay editable, labels are automatic, and the grid adapts
  from one to four columns."
- 1:25–1:50 — Choose "Double column 180mm · 300dpi", click Export PNG, open
  the downloaded file full-screen. "Export composites everything at the exact
  width journals ask for — 2126 pixels for a double-column figure — with
  aspect ratio preserved."
- 1:50–2:10 — Show architecture slide (Amplify frontend → proxy → PyMOL
  render queue). "The frontend runs on the AWS Amplify free tier. For final
  quality, panels are designed to go through a token-holding proxy to a
  PyMOL ray-tracing queue, so the API token never reaches the browser."
  <!-- TODO: after the proxy function is deployed and verified, this can go
       back to present tense ("panels go through..."). Until then keep the
       "designed to" wording so the video does not claim a live path. -->
- 2:10–2:25 — Back to finished figure. "FigurePanel: many structures, one
  style, one labelled figure — in about a minute. Thanks for watching."

## Production notes
- Record the real app at the public Amplify URL (screen capture, 1080p).
- English narration, no price mentions, no touch/Pencil claims.
- Verify every shot actually shows the claimed result before publishing.
