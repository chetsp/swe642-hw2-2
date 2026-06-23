# SWE 642 – Assignment 2

### Web Application Development | George Mason University

**Student:** Chetana Patel
**Email:** cpatel9@gmu.edu
**Course:** SWE 642 – Software Engineering for the World Wide Web

---

## Related Links

| Assignment | Live Site | Notes |
|---|---|---|
| HW1 | http://swe642-hw1-chets.s3-website.us-east-2.amazonaws.com/ | Original static site (Home / CS Department / Survey as separate pages) |
| HW2 (this repo) | http://swe642-hw2-2.s3-website.us-east-2.amazonaws.com/ | This assignment — single-page app version |

**GitHub repository:** https://github.com/chetsp/swe642-hw2-2

### How to navigate from HW1 to HW2
On the HW1 homepage, a link to HW2 has been added in two places:
1. The pill navigation bar near the top of the page — labeled **"HW2 (Bootstrap/Ajax)"**.
2. The **"Assignment Links"** card further down the page — labeled **"HW2 — Bootstrap, Cookies & Ajax Survey"**.

Both links open this HW2 site in a new browser tab.

### How to navigate within HW2
Unlike HW1 (where each section is a separate HTML page), HW2 is a **single page** (`index.html`). Use the navbar at the top — **Home**, **CS Department**, **Campus Survey** — to swap the visible content via JavaScript; the URL does not change and the page does not reload.

---

## Overview

This assignment extends Homework 1 with **JavaScript**, **Bootstrap 5**, **cookies**, **event handling**, and **Ajax/JSON**. The site is a single page (`index.html`) where the Bootstrap navbar swaps visible content (Home / CS Department / Campus Survey) using JavaScript only — no full page reloads.

## Files

| File | Purpose |
|---|---|
| `index.html` | Single page app: navbar, Home tab, CS Department tab, Survey tab |
| `app.js` | All JavaScript: navbar tab swap, cookies/greeting, average/maximum, validation, Ajax zip lookup |
| `zipcodes.json` | Server-side data file of valid zip/city/state combinations used by the Ajax call |
| `error.html` | Custom 404 error page (S3 error document), updated to link back to `index.html`'s tabs |

## Feature Checklist (maps to assignment requirements)

1. **Navigation Bar** – Bootstrap navbar with a dark background (`#14241c`). Clicking a tab swaps the visible `<section>` via JavaScript instead of navigating to a new page.
2. **Cookie & Greeting** – On first visit, the user is prompted for their name, which is stored in a cookie (`surveyUserName`, 7‑day expiration). The Survey tab shows a time-of-day greeting (Good Morning / Afternoon / Evening) using the cookie's name. If the name typed into the form differs from the cookie, a link lets the user update the cookie (page reloads automatically to refresh the greeting). If no cookie exists, a link prompts the user to enter their name.
3. **Data Field – Average & Maximum** – The "Data" field requires exactly 10 comma‑separated numbers from 1–100. On blur, `app.js` computes and displays the Average and Maximum; invalid input shows an inline error instead.
4. **Form Validation (onclick)** – The Submit button (`type="button"`) is wired to a click handler that validates: Name (alphabetic only), Address (alphanumeric + basic punctuation), at least two checkboxes, a radio button selection, and a valid email format. All errors are consolidated into a single `alert()`; only the invalid fields are cleared. A separate Reset button clears the entire form.
5. **Ajax + JSON Zip Lookup** – On `blur` of the Zip field, an `XMLHttpRequest` fetches `zipcodes.json` and looks for a matching zip. On match, City/State `<span>` placeholders are populated; otherwise, "an invalid zip" is displayed next to the field.

## How to Run Locally

1. Clone or download this repository.
2. Open `index.html` in a browser (or use VS Code Live Server) — `zipcodes.json` must be served over HTTP for the Ajax call to work (most browsers block `XMLHttpRequest` against `file://` paths), so Live Server or any static server is recommended for local testing.
3. No build steps or dependencies required.

## AWS S3 Hosting

- **Bucket:** `swe642-hw2-2`
- Upload `index.html`, `app.js`, `zipcodes.json`, and `error.html` to the bucket root.
- **Properties → Static website hosting** → Enable:
  - Index document: `index.html`
  - Error document: `error.html`
- **Permissions → Bucket policy:**
  ```json
  {
    "Version": "2012-10-17",
    "Statement": [{
      "Sid": "PublicReadGetObject",
      "Effect": "Allow",
      "Principal": "*",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::swe642-hw2-2/*"
    }]
  }
  ```
- Live URL will be shown under **Properties → Static website hosting**, typically:
  `http://swe642-hw2-2.s3-website.<region>.amazonaws.com/`

---

*George Mason University · Volgenau School of Engineering · SWE 642 · 2026*
