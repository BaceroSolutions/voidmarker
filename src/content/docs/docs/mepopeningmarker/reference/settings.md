---
title: Settings
description: Every option in the MEP Opening Marker Settings window.
---

On the **MEP Opening Marker** tab, click **Settings** to open the **MEP Opening Marker Settings** window. It has three pages, listed on the left: **Geometry**, **Parameters** and **IFC hosts**. Change the values, then click **Save**. **Cancel** closes the window without saving.

These settings apply to every opening placed by [Mark Openings](/docs/mepopeningmarker/guides/mark-openings/) and [Combine Openings](/docs/mepopeningmarker/guides/combine-openings/) in Autodesk® Revit®.

:::caution
Settings are kept only for the current Revit session. When you close and reopen Revit, they go back to the defaults below.
:::

Changing the settings doesn't update openings that are already placed. Delete them and run the command again to apply new values.

## Overview

| Page | Setting | Default | What it controls |
| --- | --- | --- | --- |
| Geometry | [Opening type](#opening-type) | Rectangular opening | Shape of openings in walls and structural framing |
| Geometry | [Clearance per side](#clearance-per-side) | 10 mm | Space added on every side of the MEP element |
| Geometry | [Elevation rounding step](#elevation-rounding-step) | 10 mm | Rounding of the opening's height above its level |
| Parameters | [Discipline](#discipline) | Electrical | Text written to each opening |
| Parameters | [Status](#status) | default status opening | Text written to each opening |
| Parameters | [Location](#location) | wall | Text written to each opening |
| Parameters | [Revision](#revision) | 1 | Text written to each opening |
| Parameters | [Revision date and Date format](#revision-date-and-date-format) | Today, `dd/MM/yyyy` | Date written to each opening |
| IFC hosts | [Thickness parameters](#thickness-parameters) | `Qto_WallBaseQuantities.Width`<br/>`BaseQuantities.Width` | Where to read the thickness of framing and IFC hosts |
| IFC hosts | [Fallback thickness](#fallback-thickness) | 20 cm | Host thickness when none can be read |

## Geometry

How openings are shaped and sized around the MEP elements.

### Opening type

The shape of openings placed in walls and structural framing:

- **Round opening** — a circular opening, using the larger of the element's width and height as the diameter. Suits pipes, round ducts and core drilling.
- **Rectangular opening** — a rectangular opening. Suits ducts and cable trays.

Openings in floors are always vertical openings. See [Opening types](/docs/mepopeningmarker/guides/mark-openings/#opening-types).

### Clearance per side

The space, in millimetres, added to **every side** of the MEP element, so the opening grows by twice this value. Set it to what your structural engineer or project standard asks for, such as room for insulation, fire-stopping or installation tolerance.

The **Preview** beside the Geometry settings shows a sample pipe (round) or duct (rectangular) with the opening around it, and updates as you type.

After the clearance is added, each side of the opening is rounded down to a multiple of 50 mm. See [How openings are sized and placed](/docs/mepopeningmarker/guides/mark-openings/#how-openings-are-sized-and-placed).

### Elevation rounding step

Either **10 mm** or **50 mm**. The bottom of each wall opening, measured from its level, is rounded to the nearest multiple of this value, so openings line up on a clean height grid. Floor openings aren't rounded.

## Parameters

Values written to parameters on every opening that is placed or combined. Use them to filter, tag and schedule openings, and to carry them into IFC exports.

### Discipline

The MEP discipline. Pick `HVAC`, `Electrical`, `Plumbing` or `Fire Protection` from the list, or type your own. Written to the **Discipline** parameter.

:::tip
The default is `Electrical`. Change it before marking plumbing or HVAC openings, and change it again when you switch disciplines.
:::

### Status

The workflow status. Pick `New`, `Pending`, `Approved` or `Rejected` from the list, or type your own. Written to the **Status Openings** parameter.

### Location

The zone, area or room the openings belong to. Written to the **Location** parameter.

### Revision

The revision number or phase, for example `1`, `P02` or `C1`. Written to the **Revision** parameter.

### Revision date and Date format

Pick the date in **Revision date**, then choose how it's written in **Date format**. Written to the **Revision Date** parameter. The available formats, shown for 7 November 2026:

| Format | Example |
| --- | --- |
| `dd/MM/yyyy` | 07/11/2026 |
| `dd.MM.yyyy` | 07.11.2026 |
| `yyyy-MM-dd` | 2026-11-07 |
| `MMM dd, yyyy` | Nov 07, 2026 |
| `MMMM dd, yyyy` | November 07, 2026 |
| `ddd, MMM d, yyyy` | Sat, Nov 7, 2026 |
| `MMM yyyy` | Nov 2026 |
| `MMMM yyyy` | November 2026 |

## IFC hosts

The opening depth is the host thickness plus 200 mm. Revit walls and floors report their own thickness. These settings cover hosts that don't, such as structural framing and elements in linked IFC models.

### Thickness parameters

A list of parameter names used to read the thickness of structural framing and IFC elements. They're checked from top to bottom, and the first parameter with a value is used.

- To add a name, type it in the box at the bottom of the list and press **Enter** or click **Add**.
- To change the order, use the up and down arrows next to a name.
- To remove a name, click the **×** next to it.

Add the parameter names your IFC files use. For example, if beams from the structural model carry their width in `Pset_BeamCommon.Width`, add that name.

### Fallback thickness

The thickness, in centimetres, used when none of the thickness parameters has a value: a floor without a **Thickness** value, or a framing element without any of the listed parameters. Set it to the most common wall or slab thickness in your project.

## Related

- [Mark openings](/docs/mepopeningmarker/guides/mark-openings/)
- [Combine openings](/docs/mepopeningmarker/guides/combine-openings/)
