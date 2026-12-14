# Savings Forecast: from spreadsheet to working tool

## Approach

Rebuild how the Savings Forecast looks and handles so it matches the Overview and Live Operations: you see the fleet as vehicles, you adjust it with controls you can grab, and you can start from a real sample fleet. The sums underneath are not touched, so every figure the page shows today for the same inputs is the figure it shows afterwards. Overview and Live Operations are left as they are.

## Steps

1. **A fleet you can see.** Replace the "Fleet profile" table of number boxes with one card per vehicle type (HGVs, trailers, vans and pick-ups, tractors, telehandlers). Each card carries a top-down drawing of that vehicle with its axles and tyres, drawn from the same vehicle layouts the site already uses elsewhere, plus its tyre size, how often it is inspected and how many tyres it gets through a year. Types with none in the fleet sit dimmed, not hidden.

2. **Controls you can grab.** Each card gets plus and minus buttons for how many vehicles, and a slider for miles (or engine hours) a year. "Tyre failures on the road" and "Caught by planned inspections" become two sliders with their value shown large. The number can still be typed for exact entry. Limits and step sizes stay the same as today.

3. **Start from a real fleet.** A row at the top, "Start from", lists the sample prospects from Fleet Assessment by name with their vehicle count. Picking one fills the fleet in the same way the "Price the three plans" button in Fleet Assessment already does, and shows the fleet's name and where its figures came from. "Sample fleet" stays the default, so the page opens on the same figures as now.

4. **The answer leads the page.** The yearly saving becomes one large headline figure with the three plans beside it as side-by-side cards (pay as you go, managed contract, full outsourcing), the lowest marked clearly, each with its total, per vehicle a month and a bar on a shared scale. The detailed comparison table stays underneath for anyone who wants every row.

5. **Figures that respond.** When a control moves, the headline, plan cards, bars and the two "What moves the answer" charts update together with a short, smooth change, and the marker on each chart follows the slider. Dragging the marker on a chart moves the matching slider. No movement for people whose device asks for reduced motion.

6. **Where the money goes, per vehicle.** Tie the cost breakdown back to the fleet: pointing at a vehicle card highlights its row in "Where it comes from", and the cost of one roadside failure against a planned tyre is shown on the card it belongs to.

7. **Keep what works.** Save scenario, saved scenarios, Generate client proposal, the "why" explanations behind each figure, HTS figures behind the plans, and the "Sample data" label all stay and keep working.

8. **Phone pass.** Vehicle cards stack one per row, sliders are thumb-sized, plan cards scroll sideways, nothing sits behind the bottom bar.

9. **Check.** For the default fleet and for each sample prospect, compare every figure on the page before and after the change and confirm they are identical. Check daylight and night displays, desktop and phone, keyboard use of every control, and that the proposal still shows the same totals.

10. **Your review.** You look at it in the preview and say what to tighten. Nothing goes to GitHub until you approve; the handover of the `site` folder stays as agreed.

## Not in this pass

- Changes to the Overview, Live Operations or the other sections
- Any change to prices, rates, rules or how savings are worked out
- New figures that the sample data does not already produce

## Technical details

- All work is in `public/cairn/index.html`: the `VIEWS.savings` markup, its `render()` and event handlers, and the `.sv-*` styles. `savingsCalc`, `tyreYear`, `intervalFor`, `ASSUME`, `SAV_DEFAULT` and `proposal()` are not edited.
- Vehicle drawings are generated from `D.layouts[SAV_TYPE[k]]` (axle list, twin-wheel flag, tyre size), the same source `tyreYear` reads, so the drawing and the tyre count cannot disagree. Drawn as inline SVG in the style of the existing `axleDiagram`.
- Steppers and sliders write to the same `SAV.mix`, `SAV.use`, `SAV.rate`, `SAV.prevent` fields with today's min, max and step, then call the existing `render()`. Sliders are native range inputs with labels, so keyboard and screen reader use is kept.
- "Start from" reuses the mix-and-average logic in the Fleet Assessment `#ckPlans` handler, moved into one shared helper so both paths give the same result. First step of the build is confirming the vehicle fields (`type`, `annualUse`) on `D.prospects`; client fleets are added to the list only if their records carry yearly use.
- The per-figure "why" popovers (`why()`, `whyBtn()`) keep their ids.
- Number changes use a short tween on display only; the stored and announced values are the exact ones. Disabled under `REDUCED`.
- Before/after check: a script loads the original and the new page, sets the same inputs, and compares the text of every figure.
- File layout stays unchanged so the folder remains a straight swap for `site/` in cairn-demo.

## Optional ideas

- Apply the same vehicle cards to the client proposal's fleet summary.
- A "compare two saved scenarios" side-by-side view.
