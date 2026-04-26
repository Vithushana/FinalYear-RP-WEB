# START HERE - Zero to Submission (No Technical Knowledge Needed)

You are here:
- Website folder: `overall/submission_website`
- Main page: `overall/submission_website/index.html`

This guide is the exact order to finish and submit.

## Step 1: Open and check website

1. Open folder `overall/submission_website`.
2. Double-click `index.html`.
3. Confirm you can see all tabs:
   - Home
   - Domain
   - Milestones
   - Documents
   - Slides
   - About Us
   - Contact Us

If page opens, move to Step 2.

## Step 2: Update the only remaining manual items

Two things still require your LMS/course details (not available in files):

1. Milestones exact dates and marks
   - File: `script.js`
   - Replace text "Use exact date from LMS gradebook" and "Use exact marks from module rubric" with your real values.

2. Slide links/files
   - Folder: `slides/`
   - Replace these placeholder files with your actual slide PDFs or links:
     - `proposal_slide_link.txt`
     - `progress1_slide_link.txt`
     - `progress2_slide_link.txt`
     - `final_slide_link.txt`

Everything else is already filled.

## Step 3: Final local test

1. Open terminal in `overall/submission_website`.
2. Run:

```bash
python -m http.server 8080
```

3. Open browser: `http://localhost:8080`
4. Click all menu tabs and verify:
   - Documents open correctly
   - Slides open correctly
   - About Us shows team details

If all good, move to Step 4.

## Step 4: Create submission ZIP

Option A (double-click):
- Run `make_submission_zip.bat` inside `overall/submission_website`.

Option B (manual):
- Zip the whole `submission_website` folder.

Expected output zip:
- `overall/voiceup_submission_website.zip`

## Step 5: Deploy website publicly (Netlify easiest)

1. Go to https://app.netlify.com
2. Login or sign up.
3. Click: "Add new site" -> "Deploy manually".
4. Drag and drop your `submission_website` folder or zip.
5. Wait 20-30 seconds.
6. Copy the generated URL (example: `https://your-site-name.netlify.app`).

## Step 6: What to submit

Submit these items in your LMS/course portal:

1. Public website URL (Netlify link).
2. Website zip (`voiceup_submission_website.zip`) if file upload is asked.
3. Final report documents (already linked in website docs section).

## Step 7: Emergency checks before clicking final submit

- [ ] Website opens on mobile and desktop
- [ ] All required tabs are present
- [ ] Milestone dates/marks are filled with real values
- [ ] Documents links open
- [ ] Slides are not placeholders anymore
- [ ] About Us has correct names, IT numbers, and emails
- [ ] Zip file created successfully
- [ ] Public URL opens in incognito browser

If all are checked, submit confidently.
