---
title: Mark openings
description: Find where MEP elements cross walls, floors and structural framing, and place openings at every intersection.
---

**Mark Openings** finds every intersection where the selected MEP elements cross walls, floors or structural framing in Autodesk® Revit®, and places an opening at each one.

## Supported elements

| MEP elements (you select these) | Hosts (found automatically) |
| --- | --- |
| Pipes | Walls |
| Ducts (round, rectangular and oval) | Floors |
| Duct accessories | Structural framing |
| Cable trays | |

Hosts can be in the active model or in any loaded Revit link, including linked IFC models.

Other categories in your selection, such as conduits, fittings or flex ducts, are ignored. If nothing supported is selected, the add-in shows **No elements selected — Select a cable tray, pipe or duct**.

## Place openings

1. Select one or more MEP elements.
2. On the **MEP Opening Marker** tab, in the **Openings** panel, click **Mark Openings**.

The add-in checks each element against every wall, floor and structural framing element its geometry overlaps, and places an opening at the centre of each intersection.

:::tip
To process the whole model at once, select one pipe, right-click it and choose **Select All Instances → In Entire Project**. Repeat for ducts and cable trays, holding **Ctrl** to add to the selection.
:::

## Opening types

| Opening | Placed in | Family |
| --- | --- | --- |
| Rectangular opening | Walls and structural framing, when **Opening type** is *Rectangular opening* | `Rectangular void` |
| Round opening | Walls and structural framing, when **Opening type** is *Round opening* | `Round void` |
| Vertical opening | Floors, always | `Vertical void` |

Choose between rectangular and round in [Settings](/docs/mepopeningmarker/reference/settings/#opening-type). Floors always get a vertical opening, whatever the setting.

## How openings are sized and placed

**Cross-section.** Each side of the opening starts as the MEP element's size plus the **Clearance per side** on both sides:

- Pipes and round ducts: diameter + 2 × clearance.
- Rectangular and oval ducts, and cable trays: (width + 2 × clearance) × (height + 2 × clearance).
- Duct accessories: the accessory's diameter, or its width and height, plus the clearance.

That size is then rounded down to a multiple of 50 mm, and is never less than 50 mm. A round opening uses the larger of the two sides as its diameter.

**Depth.** The opening goes through the full host thickness plus 200 mm, so it stands 100 mm proud of each face. The thickness is read like this:

1. **Walls** — the wall type's thickness.
2. **Floors** — the floor's **Thickness** parameter.
3. **Structural framing and IFC hosts** — the first parameter with a value from the **Thickness parameters** list in Settings.
4. If none of these gives a value, the **Fallback thickness** from Settings is used.

**Rotation.** Wall openings are turned to follow the direction of the MEP element in plan.

**Elevation.** The bottom of each wall opening, measured from the MEP element's level, is rounded to the nearest **Elevation rounding step** (10 mm or 50 mm), so opening heights sit on a clean grid. Floor openings are placed at the centre of the intersection, without rounding.

## Data written to each opening

Wall openings are hosted on the level of the MEP element, and floor openings on the level of the floor. Every opening gets these parameters:

| Parameter | Value |
| --- | --- |
| Identification Number | A three-digit number, unique per level: `001`, `002`, `003`… Numbering continues from the highest number already on that level. |
| Discipline | From Settings |
| Location | From Settings |
| Revision | From Settings |
| Revision Date | From Settings, in the date format you chose |
| Status Openings | The **Status** from Settings |

Use these to filter, tag or schedule openings, or to carry them into IFC exports.

## Linked models

Hosts are found in the active model and in every loaded Revit link, so you don't need to bind links first. Openings are always placed in the active model.

:::note
Links must be loaded to be checked. Unloaded links are skipped.
:::

## When an intersection fails

If an intersection can't be processed, for example because a duct accessory has no size parameters, it's skipped and the rest of the run carries on. When the run finishes, the **Operation Errors** window lists each failure with:

- **Element ID** — the element ID of the MEP element.
- **Host ID** — the element ID of the wall, floor or framing element.
- **Error Message** — what went wrong.

Click **Copy to Clipboard** to paste the list into an email or spreadsheet. In Revit, use **Manage → Select by ID** to find the elements.

## Running the command again

- **No duplicates.** If an opening of the same type already sits at exactly the same position, a new one isn't placed. You can safely run the command again on a selection that's partly done.
- **New settings don't change existing openings.** To resize openings after changing Settings, delete them and run the command again.
- **One undo.** Each run is a single Revit transaction, so **Ctrl+Z** undoes all the openings from that run.

## Related

- [Combine openings](/docs/mepopeningmarker/guides/combine-openings/)
- [Settings reference](/docs/mepopeningmarker/reference/settings/)
- [Troubleshooting](/docs/mepopeningmarker/troubleshooting/)
