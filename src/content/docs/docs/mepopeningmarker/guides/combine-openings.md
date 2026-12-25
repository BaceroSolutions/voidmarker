---
title: Combine openings
description: Join two overlapping or adjacent openings into a single rectangular opening.
---

**Combine Openings** joins two overlapping or adjacent openings into one. Use it where pipes, ducts or cable trays run close together through the same wall in Autodesk® Revit® and their openings overlap or sit too close to build.

## Combine two openings

1. Select two openings placed by MEP Opening Marker. They can be rectangular or round.
2. On the **MEP Opening Marker** tab, in the **Openings** panel, click **Combine Openings**.

MEP Opening Marker places one new opening that encloses both, then deletes the two originals.

If fewer than two rectangular or round openings are selected, the add-in shows **No openings selected — Select two round or rectangular openings**.

## What the combined opening looks like

- It's always a **rectangular opening**, even if you combined two round openings.
- It covers the full extent of both original openings.
- It's placed on the level of the first selected opening.
- Its **Discipline**, **Location**, **Revision**, **Revision Date** and **Status Openings** come from the current [Settings](/docs/mepopeningmarker/reference/settings/), not from the original openings.

## Limits

- **Two at a time.** Only two openings are combined per run. If you select more, the first two are used. To join three or more, combine two, then combine the result with the next one.
- **Wall openings only.** Vertical (floor) openings can't be combined.
- **Same host.** Only combine openings in the same wall. Openings in different walls should stay separate.

## Tips

- Run **Mark Openings** first, check the result in 3D, then combine only the openings that need it.
- If you combine the wrong openings, press **Ctrl+Z** to bring the originals back.
- Check Settings before combining, so the new opening gets the right discipline and revision data.

## Related

- [Mark openings](/docs/mepopeningmarker/guides/mark-openings/)
- [Troubleshooting](/docs/mepopeningmarker/troubleshooting/)
