# VoiceUp Website Submission Guide (Final)

This folder contains your final website package based on `overall/Website.pdf` and the latest project files in `overall`.

If you are a beginner, follow:
- `START_HERE_ZERO_TO_SUBMIT.md`

## 1) What is already completed

- Required tabs are implemented:
  - Home
  - Domain
  - Milestones (with dropdown)
  - Documents
  - Slides of past presentations
  - About Us
  - Contact Us
- Responsive navigation and consistent page design
- Basic content already filled from your project report
- Document links connected to repository files where available

## 2) Files in this website

- `index.html` - main website
- `styles.css` - styling
- `script.js` - milestone dropdown + mobile menu
- `README_SUBMISSION.md` - this guide

## 3) Final manual updates (very small)

1. Fill exact milestone dates and marks in `script.js` (from LMS/module brief).
2. Replace slide placeholders in `slides/` with actual slide files/links.
3. Verify the site once in browser.

## 4) How to run locally

Option A (quick):
- Double click `index.html`

Option B (recommended local server):
- Open terminal in `overall/submission_website`
- Run:

```bash
python -m http.server 8080
```

- Open: `http://localhost:8080`

## 5) Create ZIP quickly

Run:

- `make_submission_zip.bat`

This creates:

- `overall/voiceup_submission_website.zip`

## 6) Deployment (recommended: Netlify - easiest)

1. Zip the `submission_website` folder.
2. Go to Netlify -> Sites -> Add new site -> Deploy manually.
3. Drag and drop the zipped folder (or the folder contents).
4. Netlify gives you a public URL instantly.

Alternative: GitHub Pages
1. Push this folder to a GitHub repo.
2. Enable Pages from branch root (or `/docs`).
3. Use generated URL in submission.

## 7) Submission checklist

- [ ] Website has all required tabs
- [ ] Milestones include assessment + date + marks
- [ ] Documents section includes produced + pending links
- [ ] Slides section includes past presentation links
- [ ] About Us has complete team details (already filled from paper PDF)
- [ ] Contact Us has working email template
- [ ] Website folder size is below 20 MB
- [ ] Public deployment URL is accessible

## 8) Important note from criteria

Allowed technologies are HTML/CSS/WordPress, and maximum upload size is 20 MB. This website uses plain HTML/CSS/JS and is lightweight.
