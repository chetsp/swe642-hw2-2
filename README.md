# SWE 642 – Assignment 2

### Web Application Development | George Mason University

**Student:** Chetana Patel
**G-Number:** G-01583935
**Email:** cpatel9@gmu.edu
**Course:** SWE 642 – Software Engineering for the World Wide Web

---

## Overview

This is an **extension of Homework 1** — the original three-page site (`index.html`, `cs-department.html`, `survey.html`) has been enhanced in place with Bootstrap, cookies, JavaScript event handling, and Ajax/JSON, per the HW2 assignment. This is **not** a separate site; it replaces your HW1 deployment.

## Files

| File | Purpose |
|---|---|
| `index.html` | Homepage (bio, skills, projects, education, contact) — navbar upgraded to Bootstrap with a dark background |
| `cs-department.html` | CS Department info page — navbar upgraded to dark background |
| `survey.html` | CS Department Campus Survey form — fully enhanced for HW2 (see Features below) |
| `app.js` | All JavaScript for `survey.html`: cookies, greeting, average/maximum, validation, Ajax zip lookup |
| `zipcodes.json` | Server-side data file of valid zip/city/state combinations used by the Ajax call |
| `error.html` | Custom 404 error page (S3 error document) — navbar upgraded to dark background |
| `photo.jpg` | Profile photo used on the homepage |

## Feature Checklist (maps to assignment requirements)

1. **Navigation Bar** – All four pages now use a real Bootstrap `<nav class="navbar">` component with a medium-to-dark background (`#14241c`), replacing the previous light/yellow navbar (on `cs-department.html`) and the non-Bootstrap pill-nav (on `index.html`, which is now used only for in-page section anchors).

2. **Cookie & Greeting** (`survey.html` + `app.js`) – On first visit, the user is prompted for their name via `window.prompt`, stored in a cookie (`surveyUserName`, 7-day expiration). The greeting banner shows a time-of-day message ("Good Morning/Afternoon/Evening [Name], welcome to SWE642 Survey!"). If the name typed into the form differs from the cookie, a link offers to update the cookie (page reloads to refresh the greeting). If no cookie exists, a link prompts the user to enter their name.

3. **Data Field — Average & Maximum** – The "Data" field (added to the survey form) requires exactly 10 comma-separated numbers from 1–100. On blur, `app.js` computes and displays Average and Maximum; invalid input shows an inline error instead.

4. **Form Validation (onclick)** – The Submit button (`type="button"`) is wired to a click handler validating: Name (alphabetic only), Street Address + Zipcode (alphanumeric/numeric format), at least two checkboxes (reused from HW1's "What Did You Like Most?" section, now enforced), a radio button selection, and a valid email format. All errors are consolidated into a single `alert()`; only the invalid fields are cleared. The Reset button clears the form plus any leftover error text, zip status, and City/State placeholders that the native reset can't touch.

5. **Ajax + JSON Zip Lookup** – On `blur` of the Zip field, an `XMLHttpRequest` fetches `zipcodes.json` and looks for a matching zip. On match, the City/State `<span>` placeholders (non-editable, per spec) are populated; otherwise, "an invalid zip" is shown next to the field.

6. **Last name on every page** – "(Patel)" appears in the top branding bar of all four HTML pages, plus the page `<title>` and footer.

## How to Run Locally

1. Open `index.html` in a browser, or serve the folder with a local static server (e.g. VS Code Live Server).
2. `zipcodes.json` must be served over HTTP for the Ajax call to succeed — `XMLHttpRequest` against `file://` paths is blocked by some browsers, so a local server (or the deployed S3 site) is recommended for testing the zip lookup.
3. No build steps or external dependencies beyond the Bootstrap CDN already linked in each HTML file.

## AWS S3 Hosting

- **Bucket:** reuse your existing HW1 bucket (`swe642-hw1-chets`), overwriting the old files — this is an in-place upgrade, not a new deployment.
- Upload all 7 files to the bucket root: `index.html`, `cs-department.html`, `survey.html`, `app.js`, `zipcodes.json`, `error.html`, `photo.jpg`.
- **Important:** rename the photo file to exactly `photo.jpg` on upload (matching the `<img src="photo.jpg">` reference) — uploading it under its original downloaded filename will break the image.
- Static website hosting should already be configured (Index document: `index.html`, Error document: `error.html`) from HW1; no changes needed there.

## Testing Checklist

- Navbar: dark background on all 4 pages, links work, mobile hamburger collapses correctly.
- Survey greeting: first visit prompts for name; reload doesn't re-prompt; "click to update" link works.
- Data field: 10 valid numbers (1–100) auto-fill Average/Maximum on blur; invalid input shows an error.
- Zip lookup: a zip in `zipcodes.json` (e.g. `22030`) auto-fills City/State; an unknown zip shows "an invalid zip".
- Submit: blank/invalid form shows one consolidated alert and clears only the bad fields; fully valid form shows a success alert and resets everything (including Average/Maximum/City/State).
- Reset button: clears inputs, checkboxes, radio buttons, error text, and zip/City/State leftovers.
- Photo displays correctly on the homepage once uploaded as `photo.jpg`.

---

*George Mason University · Volgenau School of Engineering · SWE 642 · 2026*
