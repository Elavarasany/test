# Job Search Desk

A lightweight, installable, offline-capable job search and application tracker.

## Live site
After the first successful GitHub Pages workflow, the site is available at:
https://elavarasany.github.io/test/

## Features
- Job records with role, employer, location, salary, posted date, match score, skills, source and application URL.
- Pipeline: Saved, Applied, Assessment, Interview Scheduled, Interview Completed, Selected, Rejected and Withdrawn.
- Search, location/status filters, sorting, pipeline counts and interview/offer metrics.
- Recruiter, interview and follow-up notes.
- JSON backup/export and JSON/CSV import with duplicate checks.
- Browser-local storage and an offline app shell through a service worker.

## Candidate filters
Java/backend roles; fresher or clearly fresher-friendly 0–2 years; Chennai or Bengaluru; advertised salary at least ₹3.5 LPA; match score 70+; posted in the last 24 hours.

## Daily job-feed workflow
The existing ChatGPT automation **Daily Java Job Openings** remains scheduled around 8:00 AM IST. It posts the consolidated list in the existing ChatGPT conversation. Use **Import daily jobs** to import a JSON/CSV file of those results. The current scheduled task has no configured delivery connection to this website, so openings are not silently auto-inserted.

## Data storage limitation
Records are stored in browser local storage on the device/browser where entered. They do not sync between devices, browsers or users. Use **Export backup** regularly. Shared multi-device storage and automatic scheduled ingestion require provisioning a database and securely connecting the scheduled job source to an authenticated ingestion endpoint.

## Deploy
GitHub Actions deploys the static site to GitHub Pages on pushes to main. The workflow enables Pages and publishes the repository root.
