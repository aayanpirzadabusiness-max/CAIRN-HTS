# Five sections to the "$100M" bar

## Approach

Lift Savings Forecast, Performance & Analytics, Callout Dispatch, Clients and Fleet Assessment so they feel like live operating software instead of flat pages. One shared layer of depth, motion and controls is built first so all five feel like the same product, then each section gets its own changes. The sums and sample data underneath are not touched: every figure a section shows today is the figure it shows afterwards. Overview and Live Operations stay as they are.

Built in this order, each one checked before the next: shared layer, Savings Forecast, Callout Dispatch, Performance & Analytics, Fleet Assessment, Clients.

## Steps

### 1. Shared layer (used by all five)

- **Depth.** Three clear levels: page, panel, raised panel. Headline panels get a soft lit edge and shadow; tables sit lower. Daylight and night displays both tuned.
- **Headline figures.** The row of four or five small figure boxes at the top of each section becomes one lead figure set large, with the others in support, each with a small trend or bar where the sample data already has one.
- **Life.** Figures count up once when a section opens, bars and lines draw in, rows respond when pointed at, and a "live" marker shows what the section is watching. No movement for people whose device asks for reduced motion.
- **Controls.** One set of sliders, plus/minus steppers and segmented switches, sized for thumb and mouse, used wherever a section has number boxes or dropdowns today.
- **Vehicles.** The vehicle drawings already used on Clients become the common way to show a vehicle in every section.

### 2. Savings Forecast

- **A fleet you can see.** Replace the table of number boxes with one card per vehicle type, each with its vehicle drawing, a top-down tyre layout, tyre size, inspection interval and tyres used a year. Types with none sit dimmed.
- **Controls you can grab.** Plus/minus for how many vehicles, a slider for miles or engine hours a year, and two large sliders for "Tyre failures on the road" and "Caught by planned inspections". Typing a number still works. Limits and steps stay as today.
- **Start from a real fleet.** A "Start from" row lists the sample prospects by name. Picking one fills the fleet the same way the "Price the three plans" button in Fleet Assessment already does. "Sample fleet" stays the default, so the page opens on today's figures.
- **The answer leads.** The yearly saving as one large figure, with the three plans as side-by-side cards, the lowest clearly marked. The full comparison table stays underneath.
- **Everything responds together.** Moving a control updates the headline, plan cards, bars and both charts smoothly; dragging the marker on a chart moves the matching slider.
- Save scenario, saved scenarios, the client proposal and the "why" explanations keep working.

### 3. Callout Dispatch

- **The verdict as the centrepiece.** "Go now" / "First thing tomorrow" becomes a large decision banner with the reasons as a short checked list and the drive time set big.
- **The map leads.** Larger map with the route from the chosen van drawn to the vehicle, the other vans dimmed, and the van list beside it as ranked cards (nearest first) with drive time and current job.
- **The call as a console.** The incident form reads as steps down a rail: vehicle, tyre (tap the tyre on the drawing), fault, where, load, when. Each step shows its answer once given.
- **Recent callouts as a timeline** above the table: each callout a mark by day, out-of-hours ones marked differently.

### 4. Performance & Analytics

- **Planned share as the lead figure,** shown as a ring with planned visits and callouts as its two parts.
- **Jobs by week** becomes a proper chart: grid lines, values on pointing, "This week" highlighted, and a switch between jobs, planned share and clients signed, all from the same weekly sample data.
- **Miles per vehicle served** shown as two bars side by side: planned visit against callout.
- **Extra work spotted** becomes cards per kind of work with the vehicle drawing, the count and estimated value, and the first few vehicles listed; opening a card shows the rest.

### 5. Fleet Assessment

- **Running the check feels like a scan.** After "Run the check", each registration resolves one by one into a result row with its vehicle drawing and risk mark, then the summary settles in.
- **Result as a risk board.** A lead risk figure for the fleet, a bar of vehicles by risk, and each vehicle as a card showing its test history as a small timeline of passes, advisories and failures.
- **Baseline as four clear tiles** instead of text blocks, with "Price the three plans" as the one primary action leading into Savings Forecast.

### 6. Clients

- **Action panel.** The "needs action now" vehicles get more room, with the worn tyre lit on each drawing and a clear next action on each card.
- **Client list as a live table.** Each row gets a small status bar for its fleet (act now / to plan / all clear), the next inspection, and opens smoothly; filters become a segmented switch with counts.
- **"What to plan"** rows get a bar showing how many vehicles each affects, so the ranking is visible at a glance.

### 7. Phone pass

Each of the five at phone width: cards stack, sliders and steppers are thumb-sized, wide tables scroll inside their own panel, nothing hides behind the bottom bar.

### 8. Check

- For each section, capture every figure on the page before the change and compare after: they must be identical. For Savings, repeat for each sample prospect.
- Daylight and night, desktop and phone, keyboard use of every new control, no errors in any of the nine sections, the client proposal still shows the same totals.

### 9. Your review, then GitHub

You look at each section in the preview and say what to tighten. Nothing goes to GitHub until you approve; the `site` folder is then packaged as a straight swap, as agreed.

## Not in this pass

- Overview, Live Operations, Fleet Portal and Inspections (beyond inheriting the shared depth and figure styles)
- Any change to prices, rates, rules or how anything is worked out
- New figures the sample data does not already produce
- Connecting to live data: it stays a demo, labelled "Sample data"

## Technical details

- All work is in `public/cairn/index.html`: the markup and handlers inside `VIEWS.savings`, `VIEWS.triage`, `VIEWS.dashboard`, `VIEWS.check`, `VIEWS.register`, their styles (`.sv-*`, `.dx-*`, `.db-*`, `.ck-*`, `.rh-*`, `.reg-*`), and shared tokens and classes (`.kpis`, `.kpi`, `.pane`, `.panel`). No new files; the folder stays a drop-in for `site/` in cairn-demo.
- Not edited: `savingsCalc`, `tyreYear`, `intervalFor`, `ASSUME`, `SAV_DEFAULT`, `FACTS`, `FC`, `D`, the dispatch verdict logic, the check's scoring, and `proposal()`. Each view's existing computed values (for example `share`, `miP / perP`, `income`, `med`, `ooh`) are re-shown, not recomputed.
- Vehicle drawings reuse `vehicleArt()` and `axleDiagram()`; the Savings tyre layout is drawn from `D.layouts[SAV_TYPE[k]]`, the same source `tyreYear` reads.
- New controls are native range inputs and buttons with labels, writing to the same state fields (`SAV.*`, `TRI.*`, `CHECK.*`) with today's limits, then calling the existing render functions.
- "Start from" reuses the mix logic in the Fleet Assessment `#ckPlans` handler, moved to one shared helper so both paths agree.
- Shared `.kpi` changes also reach Fleet Portal and Inspections; those are checked for layout only.
- Count-up and draw-in affect display only and are skipped under `REDUCED`; `why()` / `whyBtn()` ids are kept.
- The Fleet Assessment scan is a staged reveal of the existing sample responses, kept labelled as sample responses.
- The before/after figure comparison runs as a script against the original and the new page.

## Optional ideas

- Open on the night display by default for pitches.
- Vehicle cards in the client proposal's fleet summary.
- Side-by-side comparison of two saved Savings scenarios.
