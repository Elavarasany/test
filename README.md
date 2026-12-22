# Job Search Desk

A lightweight, installable, offline-capable job search and application tracker.

## Live site
The site will be available at https://elavarasany.github.io/test/ after GitHub Pages is enabled and the first deployment succeeds.

## Features
- Job records with role, employer, location, salary, posted date, match score, skills, source and application URL.
- Pipeline: Saved, Applied, Assessment, Interview Scheduled, Interview Completed, Selected, Rejected and Withdrawn.
- Search, location/status filters, sorting, pipeline counts and interview/offer metrics.
- Recruiter, interview and follow-up notes.
- JSON backup/export and JSON/CSV file import, plus paste import for the daily JSON payload with duplicate checks.
- Browser-local storage and an offline app shell through a service worker.

## Candidate filters
Java/backend roles; fresher or clearly fresher-friendly 0–2 years; Chennai or Bengaluru; advertised salary at least ₹3.5 LPA; match score 70+; posted in the last 24 hours.

## Daily job-feed workflow
The existing ChatGPT automation **Daily Java Job Openings** remains scheduled around 8:00 AM IST and now appends an import-ready JSON array after its human-readable consolidated report. Use **Paste daily jobs** and paste that JSON array into the dashboard. This is a quick import step, not an automatic push: the scheduled ChatGPT task has no configured delivery connection to this website.

## Data storage limitation
Records are stored in browser local storage on the device/browser where entered. They do not sync between devices, browsers or users. Use **Export backup** regularly. Shared multi-device storage and automatic scheduled ingestion require provisioning a database and securely connecting the scheduled job source to an authenticated ingestion endpoint.

## Deploy to GitHub Pages
One-time repository-owner action required: open **Settings → Pages** and enable **GitHub Actions** as the build and deployment source. The GitHub Actions workflow in `.github/workflows/pages.yml` then deploys the repository root on qualifying pushes to main. The connected GitHub integration cannot create the Pages site because it lacks the required Pages administration permission.
