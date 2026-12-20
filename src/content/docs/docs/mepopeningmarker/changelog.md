---
title: Changelog
description: What changed in each version of MEP Opening Marker, from 1.0.0 to 1.5.0.
tableOfContents:
  maxHeadingLevel: 2
---

What's new in each version of MEP Opening Marker for Autodesk® Revit®. Updates are free for every licence: install the latest version from the [Autodesk App Store](https://apps.autodesk.com/RVT/en/Detail/Index?id=7436713805070157386&appLang=en&os=Win64&mode=preview).

## 1.5.0

_October 2026_

### New

- **Revision date format.** Choose how the revision date is written to each opening, from `dd/MM/yyyy` to `MMMM yyyy`. See [Revision date and Date format](/docs/mepopeningmarker/reference/settings/#revision-date-and-date-format).
- Every input in the Settings window has a tooltip, and values are checked as you type.
- If no pipe, duct or cable tray is selected, the add-in says so instead of doing nothing.
- The licence window shows the status of your Autodesk App Store entitlement.

## 1.4.0

_September 2026_

### New

- Your licence is checked when you run a command, and a new window lets you check it again without restarting Revit.
- **About** and **Privacy Policy** buttons on the ribbon.

### Fixed

- The height of openings is calculated correctly.
- Closing Revit no longer shows an error from the add-in.

## 1.3.0

_July 2026_

### New

- **Floors.** Pipes, ducts and cable trays crossing floors now get a vertical opening, hosted on the level of the floor. MEP Opening Marker now covers walls, floors and structural framing.
- **Revit 2027** support. Revit 2021 and 2022 are no longer supported.
- **Opening data.** Every opening gets an Identification Number, unique per level, and the Discipline, Status, Location, Revision and Revision Date you set.
- **Clean sizes.** Opening sizes are rounded to multiples of 50 mm, and wall openings sit on a 10 mm or 50 mm height grid.
- Licensing through your Autodesk account and the Autodesk App Store, with a free trial.
- Press **F1** on a command for help.

### Fixed

- Combining openings at an angle, and openings whose sizes carry a unit suffix.
- Placement of openings in vertical elements.

## 1.2.0

_March 2026_

### New

- An error report lists the intersections that couldn't be processed, so you can inspect them.
- A failed intersection no longer stops the others: only that intersection is skipped.

## 1.1.1

_February 2026_

### Fixed

- Openings in models with a moved base point.
- Openings on rotated elements.

## 1.1.0

_February 2026_

### New

- **Structural framing.** Openings are placed where MEP elements cross beams and other structural framing.
- **IFC hosts.** Set the IFC parameters that hold the thickness of linked IFC elements, and a default thickness for elements without one.

### Fixed

- Combining round openings.

## 1.0.0

_January 2026_

First release: openings placed automatically where pipes, ducts and cable trays cross walls, in the active model and in linked models, with rectangular and round openings and Combine Openings.
