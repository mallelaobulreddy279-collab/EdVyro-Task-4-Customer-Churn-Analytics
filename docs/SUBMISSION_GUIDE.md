# Submission guide

## Why the last submission was rejected
The repository you submitted contained the **Task 3 segmentation project** (risk-score notebook and recommendation memo). It had no executive presentation, no executive PDF and no capstone dashboard, so the reviewer judged that it belonged to a different task. This repository replaces it.

## 1. Replace the old repository (recommended: clean start)
The old repository is also called `EdVyro-Executive-Analytics-Capstone`, so the link you submit can stay the same.
1. Open it on GitHub → **Settings** → scroll to **Danger Zone** → **Delete this repository** (type the name to confirm).
2. Click **New repository**. Name: `EdVyro-Executive-Analytics-Capstone`. **Public**. Do not add a README, .gitignore or licence. **Create repository**.

*Alternative without deleting:* unzip this project, open a terminal in it and run
```bash
git init && git add . && git commit -m "Executive analytics capstone"
git branch -M main
git remote add origin https://github.com/mallelaobulreddy279-collab/EdVyro-Executive-Analytics-Capstone.git
git push -u origin main --force
```
Then in **Settings → Pages**, make sure the source is `main` / `(root)` and not `/docs` (the old project published from `/docs`).

## 2. Upload (browser method)
1. Unzip `EdVyro-Executive-Analytics-Capstone.zip`.
2. On the new repository page click **uploading an existing file**.
3. Select everything inside the unzipped folder (all folders and files, including `.gitignore`) and drag it into the browser. There are fewer than 100 files.
4. Commit message: `Add executive analytics capstone` → **Commit changes**.

## 3. Turn on the dashboard (GitHub Pages)
**Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch `main`, folder `/ (root)` → Save.** After one or two minutes the dashboard is live at
`https://mallelaobulreddy279-collab.github.io/EdVyro-Executive-Analytics-Capstone/`

## 4. Optional: the three-minute recording
Follow `presentation/RECORDING_SCRIPT.md`, upload the video (YouTube unlisted, or Google Drive with *Anyone with the link: Viewer*), then edit `README.md` on GitHub: replace *added after recording* with the video link.

## 5. Check in a private window
Open these in an **incognito / private window**; none may ask you to sign in:
- `https://github.com/mallelaobulreddy279-collab/EdVyro-Executive-Analytics-Capstone` (README shows the dashboard screenshot and the tables)
- the live dashboard link
- `Executive_Analytics_Capstone.pdf` inside the repository

## 6. Resubmit
On your EdVyro dashboard, resubmit the repository link: `https://github.com/mallelaobulreddy279-collab/EdVyro-Executive-Analytics-Capstone`
