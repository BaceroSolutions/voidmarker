---
title: Quick start
description: Place your first openings with MEP Opening Marker in a few minutes.
---

This walkthrough takes you from a model to placed openings in Autodesk® Revit®. It assumes MEP Opening Marker is [installed](/docs/mepopeningmarker/getting-started/installation/).

## 1. Check the settings

On the **MEP Opening Marker** tab, click **Settings**. For a first run, check at least:

- **Geometry → Opening type** — **Round opening** or **Rectangular opening**, used for openings in walls and structural framing.
- **Geometry → Clearance per side** — the space added on every side of the MEP element. The preview beside it shows the result.
- **Parameters → Discipline** — written to every opening. The default is `Electrical`, so change it if you're placing plumbing or HVAC openings.

Click **Save**.

:::caution
Settings are kept only until you close Revit. Check them again each time you start a new Revit session.
:::

See the [Settings reference](/docs/mepopeningmarker/reference/settings/) for every option.

## 2. Select MEP elements

In any view, select the pipes, ducts, duct accessories or cable trays you want to check. You can select a single run, a whole system, or every MEP element in the model. Anything else in the selection is ignored.

You don't need to select walls or floors. MEP Opening Marker finds them itself, in the active model and in loaded links.

## 3. Click Mark Openings

Click **Mark Openings**. The add-in checks each selected element and places an opening at every intersection with a wall, floor or structural framing element.

If some intersections can't be processed, an **Operation Errors** window lists them. The rest of the openings are still placed.

## 4. Review the result

Look over the placed openings in a 3D view. If two openings overlap, join them with [Combine Openings](/docs/mepopeningmarker/guides/combine-openings/).

To undo the whole run, press **Ctrl+Z** once.

## Next steps

- [Mark openings](/docs/mepopeningmarker/guides/mark-openings/) — the full guide, including sizing, opening types and linked models.
- [Combine openings](/docs/mepopeningmarker/guides/combine-openings/) — join overlapping openings.
