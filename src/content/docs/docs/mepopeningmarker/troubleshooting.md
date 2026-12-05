---
title: Troubleshooting and FAQ
description: Fixes for common problems and answers to frequently asked questions about MEP Opening Marker.
---

## Troubleshooting

### The MEP Opening Marker tab doesn't appear

- Check that you're running a supported version of Autodesk® Revit® (2023–2027).
- Close Revit fully, run the installer again, then restart Revit.
- If Revit asks whether to load the add-in at startup, choose **Always Load**.

### Access Denied

The message *You do not have the required entitlement or access to use this feature* means your licence couldn't be confirmed.

- Make sure you're signed in to Revit with the Autodesk account you used on the App Store.
- Check your internet connection, then restart Revit. The licence is checked at startup.
- If your 30-day trial has ended, buy a licence from the [Autodesk App Store](https://apps.autodesk.com/RVT/en/Detail/Index?id=7436713805070157386&appLang=en&os=Win64&mode=preview).

### "No elements selected"

**Mark Openings** only works on pipes, ducts, duct accessories and cable trays. Select at least one of these before clicking the button. Conduits, fittings and flex ducts aren't supported.

### No openings were placed

- Check that the MEP elements really cross a wall, floor or structural framing element. Elements that only touch a face or run alongside a wall aren't intersections.
- If the hosts are in a linked model, make sure the link is **loaded**.
- If an opening of the same type already exists at that exact spot, a new one isn't placed.

### The Operation Errors window appears

Some intersections couldn't be processed. The window lists the MEP element (**Element ID**), the host (**Host ID**) and the reason (**Error Message**). All other openings were still placed.

The most common cause is a duct accessory without a **Diameter**, or **Width** and **Height**, parameter. Use **Manage → Select by ID** to find the element, then fix its size or place that opening by hand. Click **Copy to Clipboard** to send the list to support.

### Openings are the wrong size

- Check **Clearance per side** in [Settings](/docs/mepopeningmarker/reference/settings/). It's added to every side, so the opening grows by twice the clearance.
- Each side of the opening is rounded down to a multiple of 50 mm after the clearance is added. See [How openings are sized and placed](/docs/mepopeningmarker/guides/mark-openings/#how-openings-are-sized-and-placed).
- If the opening depth doesn't match the host, the add-in may have used the **Fallback thickness**. For structural framing or IFC elements, add the right parameter name under **IFC hosts → Thickness parameters**.
- Settings only apply to new openings. Delete the existing openings and run the command again.

### My settings were reset

Settings are kept only for the current Revit session. Set them again after restarting Revit.

### Openings have the wrong discipline

The default **Discipline** is `Electrical`. Change it in Settings before marking each discipline's openings. To fix openings already placed, edit their **Discipline** parameter, or delete them and run the command again.

### "No openings selected" when combining

**Combine Openings** needs at least two rectangular or round openings in the selection. Vertical (floor) openings can't be combined.

## FAQ

### Do I need to bind linked models?

No. Every loaded link is checked directly. Openings are placed in the active model.

### Which MEP elements are supported?

Pipes, ducts (round, rectangular and oval), duct accessories and cable trays.

### Which hosts are supported?

Walls, floors and structural framing, in the active model or in loaded links, including linked IFC models.

### How are openings numbered?

Each opening gets a three-digit **Identification Number**, unique per level (`001`, `002`…). New openings continue from the highest number already on that level.

### Can I undo a run?

Yes. Each run is a single Revit transaction, so one **Ctrl+Z** undoes it.

### Can I use my own opening families?

The add-in looks for families named `Rectangular void`, `Round void` and `Vertical void`, and loads its own if they're not in the project. If you replace them, keep the same family and type names and the **Width**, **Height**, **Length** and **Identification Number** parameters.

### Is there a free trial?

Yes, 30 days with every feature. See [Installation](/docs/mepopeningmarker/getting-started/installation/#free-trial-and-licensing).

## Contact support

If your problem isn't listed here, or you'd like to request a feature, email Bacero Solutions at [contact@bacerosolutions.com](mailto:contact@bacerosolutions.com).

To help us fix it quickly, include:

- Your Revit version
- What you selected and which command you ran
- The contents of the **Operation Errors** window (use **Copy to Clipboard**), or a screenshot of any error message
