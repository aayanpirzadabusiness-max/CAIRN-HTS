# CAIRN: bring the site in and refresh the Overview

## Approach

Bring the existing CAIRN site into this project unchanged, then refresh the Overview page and the frame around it (sidebar and top bar). The other eight sections keep their current look and behaviour. All figures stay sample data and stay labelled as such.

## Steps

1. **Bring the site over as it is.** Copy the site, its map data and its checks into this project. Before any visual change, confirm all nine sections open on desktop and phone and that the existing checks pass.

2. **Hero.** Keep the Highland map, headline and both buttons. Replace the small "Caught at inspection" card with a status panel over the map showing fleet health (act now / to plan / all clear), runs out today and fitters out, with the caught-at-inspection vehicle as its last row. Set the four stats larger, in aligned figures. Only figures already in the site's sample data are used; anything that isn't there is left out, not invented.

3. **The four steps as one connected flow.** Join Assess, Monitor, Prove and Decide with a visible line, and give each a small preview cut down from the real section it links to:
   - Assess: a result row from Fleet Assessment
   - Monitor: the "cost of doing nothing" figure from Fleet Portal
   - Prove: the compliance report thumbnail from Fleet Portal
   - Decide: the yearly saving from Savings Forecast

4. **Module cards as small working panels.**
   - Live Operations: runs out today and miles saved
   - Inspections: fitters and their status
   - Callout Dispatch: the latest verdict ("Go now" / "First thing tomorrow")
   - Performance & Analytics: a planned-against-callout trend line

5. **Hierarchy.** Give the three groups clearly different weight: steps lead, module panels support, "Next step" becomes one clear primary action. Tighten headings to the existing type scale.

6. **Depth and motion.** Two shadow levels (panels, raised panels) and one entrance sequence on first load. No movement for people whose device asks for reduced motion.

7. **Frame.** Refine sidebar spacing, the active marker and group labels; make the status chips in the top bar crisper. Keep the existing search (Ctrl K) and night display; polish, not rebuild.

8. **Phone pass.** Check the refreshed Overview at phone width: map visibility behind the text, the stats, the fleet mix line against the bottom bar, and the new panels stacking cleanly.

9. **Check.** Daylight and night displays, desktop and phone, existing checks and accessibility checks all passing, no errors in any of the nine sections.

10. **Your review, then hand back to GitHub.** You look at the refreshed site in the preview and say what to tighten. Once you're happy, the finished `site` folder is packaged as a download that replaces the `site` folder in `cairn-demo` as a straight swap. Nothing is sent to GitHub before you approve it.

## Not in this pass

- Redesigning the other eight sections
- Connecting anything to live data
- Rebuilding the site as a new app

## Technical details

- The site is a single `site/index.html` (about 1.1 MB: tokens, styles, data, and app script inline) plus `site/data` (about 66 MB of map packs in 188 files), `site/img/relief.webp`, `manifest.json` and `sw.js`. It is copied into the project's static files in its own folder, and the home route forwards to it. Size is well within publishing limits.
- Changes are confined to the Overview view's markup and render code, its styles, and the shared tokens for shadow and type. The other sections' render code is not touched. New previews call the same data and helper functions the full sections use, so figures cannot disagree.
- The offline worker (`sw.js`) is kept for the published site; first step includes checking it does not interfere with the preview, and limiting it to the published site if it does.
- The map library keeps loading as it does now.
- The repository's `tests/` and `tools/` come over in their own folder so the existing checks still run.
- Work is saved to this project. It cannot be pushed into the existing `cairn-demo` repository from here, so the refreshed `site` folder is kept self-contained (same file names and layout as the original) and handed over as a download for you to upload there.

## Optional ideas

- Open on the night display by default for pitches (it already reads closest to an "ops room").
- Apply the same shadow and type refinements to the other sections in a later pass.
