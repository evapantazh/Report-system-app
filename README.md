# Goutos Reports

Offline maintenance-report app for field technicians (wind farms, solar parks). It runs in the phone or tablet browser, works without internet, and exports each report as your own Excel template, already filled in.

Current scope: **ANTIA wind farm**, with **RMU (RM6)** reports (AA, AB, B) and **Control room** reports (AA, AB, B: CB panel + DS panels).

## What it does

- Checklists with **Y / N / N/A** buttons (Y is the default), editable remarks, measurements, photos.
- Choose farm and WTG: **serial number, type and manufacturer fill in automatically** (see `data.js`).
- **Draft / Final**: every report is saved automatically as a *Draft*. Press **Finalize report** when it is done; a finalized report is read-only until you press **Reopen to edit**.
- **Export** one report, or all finalized reports of a project as a `.zip` (one folder per project, one per report, photos inside).
- Works fully **offline** after the first visit. Reports are stored on the device.
- **PIN lock** on opening, after 5 minutes in the background, and with *Lock now*.
- **Backup / Restore** to a `.json` file.

## Using it

1. Enter the PIN.
2. **Wind farms → ANTIA → New RMU report** (or choose a control room: AA, AB, B).
3. Fill in the report. It saves by itself.
4. Tap **Finalize report**, then **Export Excel report**. On a phone the share sheet opens (email, WhatsApp, Files). On a PC the file downloads.
5. At the end of the day: **Export all finalized reports** or **Download backup**.

A new report that you leave without entering anything is discarded automatically.

## Putting it online (GitHub Pages, free)

1. Create a repository and upload **all the files in this folder** (drag the files, not the zip).
2. **Settings → Pages**: source = branch `main`, folder `/ (root)`. After about a minute you get a link.
3. Open the link on the phone in **Safari**, then **Share → Add to Home Screen**.
4. Open it once with internet so it can save itself, then it works offline.

### Updating

Upload the changed files to the repository (same names replace the old ones) and commit. On the phone, open the app **twice**: the first open downloads the update, the second shows it. Saved reports are not touched by an update.

## Files

| File | Purpose |
|---|---|
| `index.html` | The app (screens, forms, Excel export, PIN lock, report templates) |
| `data.js` | **WTG serial numbers and fixed values. The file you will edit most.** |
| `sw.js`, `manifest.json` | Offline support and the home-screen icon |
| `logo.png`, `icon-*.png` | Logo and app icons |
| `exceljs.min.js`, `jszip.min.js` | Libraries for the Excel and zip files |
| `set_pin.py` | Small script to change the PIN |

## Changing the data (`data.js`)

On GitHub: open `data.js` → pencil icon → edit → **Commit changes**.

- **New WTG or replaced unit:** add or change one line in `RMU_WTGS`, for example `3: "SF-2013-W17-2-0178",`.
- **Same for every WTG** (material, type, manufacturer): `RMU_FIXED`.
- **Per-WTG values that the user can still change in the form:** `RMU_WTG_EXTRA`. At the moment this holds the resistance reference range. Example:

  ```js
  antia_aa: { 3: { rmin: 29.24, rmax: 37.96 } },
  ```

  When that WTG is chosen, *R reference (mΩ)* appears with those two numbers (editable), the question shows the range, and a reading outside it is flagged. WTGs without an entry have no range: the question shows only `(mΩ)`.

After a change, open the app twice on the phone.

## Changing the PIN

The PIN is stored only as a salted hash. With Python installed, in the folder that contains `index.html` and `sw.js`:

```
python set_pin.py 1234        # new PIN, 4 to 8 digits
python set_pin.py off         # remove the lock
```

Then upload the changed `index.html` and `sw.js`.

The PIN is a lock for a phone that is picked up or lost. It does **not** hide the page from someone who has the link, because the app is a static web page. The page holds checklists and blank templates, never report data.

## Adding projects or report types

Project names and report types are listed near the top of the script in `index.html` (`CATS`, `PROJECTS`). A new report type also needs its form and its Excel template, which is a larger change.

## Good to know

- **Data lives on the device.** Clearing browser data or deleting the home-screen app erases unsaved reports. Export or back up at the end of each day.
- iPhones can free browser storage when the phone is very full; backups cover that.
- Photos are resized to 1280 px to keep reports small.
- Values typed with a comma or a dot are both accepted.
