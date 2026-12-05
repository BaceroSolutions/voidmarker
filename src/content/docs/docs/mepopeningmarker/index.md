---
title: MEP Opening Marker
description: MEP Opening Marker is a Revit add-in that finds where MEP elements cross walls, floors and structural framing, and places the openings for you.
---

MEP Opening Marker is an add-in for Autodesk® Revit®. It finds every intersection where pipes, ducts and cable trays cross walls, floors and structural framing, and places an opening there. Placing openings by hand takes days on a service-heavy building; with MEP Opening Marker it takes a few clicks, and nothing is missed.

It checks the active model and every loaded Revit link, including linked IFC models, so you don't have to bind links first.

## What it does

- **Finds intersections.** The pipes, ducts, duct accessories and cable trays you select are checked against walls, floors and structural framing.
- **Places openings.** An opening is placed at each intersection, sized to the MEP element plus your clearance, turned to follow the element, and numbered per level.
- **Fills in project data.** Every opening gets the discipline, status, location, revision and revision date you set.
- **Combines openings.** Two overlapping or adjacent openings can be joined into one rectangular opening.
- **Reports problems.** Intersections that can't be processed are listed in an error report instead of stopping the whole run.

## The ribbon

After installation, Revit shows a **MEP Opening Marker** tab with an **Openings** panel:

| Button | What it does | Guide |
| --- | --- | --- |
| **Mark Openings** | Checks the selected MEP elements and places an opening at every intersection found. | [Mark openings](/docs/mepopeningmarker/guides/mark-openings/) |
| **Combine Openings** | Joins two selected openings into one and deletes the originals. | [Combine openings](/docs/mepopeningmarker/guides/combine-openings/) |
| **Settings** | Sets the opening type, clearance, rounding step, parameter values and IFC host thickness. | [Settings reference](/docs/mepopeningmarker/reference/settings/) |
| **About** | Opens the MEP Opening Marker website. | |
| **Privacy Policy** | Opens the privacy policy. | |

Hover over **Mark Openings** or **Combine Openings** for a tooltip with a diagram of what the command does. Press **F1** while the tooltip is showing to open this documentation.

## Where to start

1. [Install the add-in](/docs/mepopeningmarker/getting-started/installation/) and start the free trial.
2. Follow the [Quick start](/docs/mepopeningmarker/getting-started/quick-start/) to place your first openings.
3. Read the [Settings reference](/docs/mepopeningmarker/reference/settings/) to match your project's standards.
