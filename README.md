# Job Search Desk

A lightweight, installable job search and application tracker.

## Live site
https://elavarasany.github.io/test/

## Features
- Job records with role, employer, location, salary, posted date, match score, skills, source and application URL.
- Application pipeline: Saved, Applied, Assessment, Interview Scheduled, Interview Completed, Selected, Rejected and Withdrawn.
- Search, location/status filters, sorting, pipeline counts and interview/offer metrics.
- JSON backup/export, JSON/CSV file import and paste import for the daily job-search JSON payload.
- Optional private cloud sync across devices using Supabase Auth and Row Level Security.
- Browser-local storage fallback and offline app shell.

## Candidate filters
Java/backend roles; fresher or clearly fresher-friendly 0–2 years; Chennai or Bengaluru; advertised salary at least ₹3.5 LPA; match score 70+; posted in the last 24 hours.

## Daily job-feed workflow
The ChatGPT automation **Daily Java Job Openings** remains scheduled around 8:00 AM IST and appends an import-ready JSON array after its human-readable consolidated report. Use **Paste daily jobs** and paste that array into the dashboard. When signed in, imported jobs are saved to the private cloud database and sync across devices.

**Important:** The scheduled ChatGPT automation cannot currently send its results directly to this database. The daily JSON still needs to be pasted into the dashboard. Do not treat this as fully automatic ingestion.

## Cloud sign-in setup
1. Open the live site and choose **Sign in to sync**.
2. Enter your email and open the magic link from the same browser/device.
3. If Supabase rejects the redirect, open Supabase Dashboard → Authentication → URL Configuration and set the Site URL to `https://elavarasany.github.io/test/`; add that same URL to the Redirect URLs allowlist.
4. Sign in with the same email on another device to access the same private job records.

The database uses Row Level Security. Each signed-in account can access only its own job rows. The frontend contains only the publishable/anonymous project key; no service-role key is exposed.

## Local storage
Before signing in, records remain in the current browser. Export a JSON backup regularly. On first sign-in, local jobs are migrated if the cloud account has no existing records.

## Deployment
GitHub Actions deploys the repository root to GitHub Pages on pushes to main that change the site assets.