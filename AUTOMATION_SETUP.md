# Daily job ingestion setup

This repository uses a Vercel Function and Vercel Cron to collect qualifying India job listings and write them into the existing Supabase job_openings table.

## Required Vercel Production environment variables

Add these under Project → Settings → Environment Variables. Mark credentials as Sensitive/Secret and scope them to Production:

- CRON_SECRET — a long random secret. Vercel Cron sends it as Authorization: Bearer <CRON_SECRET>.
- SUPABASE_URL — https://fzbdvhifwmqzrmdxqwnt.supabase.co
- SUPABASE_PUBLISHABLE_KEY — the project's sb_publishable key. This endpoint uses the existing table's current anonymous RLS permissions; it does not use or expose a service-role key.
- ADZUNA_APP_ID and ADZUNA_APP_KEY — credentials from https://developer.adzuna.com/.

## Schedule

vercel.json runs /api/cron/ingest daily at 02:30 UTC (08:00 Asia/Kolkata).

## Current source and strict filters

The first automated provider is Adzuna's official job-search API for India. It searches Java/backend terms in Chennai and Bengaluru and accepts only records that:
- were created in the last 24 hours;
- have a non-predicted advertised salary minimum of at least ₹3.5 LPA;
- explicitly mention fresher / entry-level / graduate / eligible 0–2 year experience;
- receive a rule-based match score of at least 70/100.

The function never deletes jobs. When it finds an existing job by URL or role + company + city, it refreshes listing fields but does not overwrite the application status.

Adzuna is the first automated source only. This does not automatically import the separate ChatGPT report, nor does it query Naukri or LinkedIn directly. Add separate licensed/API-backed sources only when their credentials and terms are available.

## Manual test

After setting the environment variables and deploying, invoke the endpoint with:

curl -H "Authorization: Bearer YOUR_CRON_SECRET" https://YOUR_VERCEL_DEPLOYMENT/api/cron/ingest

A successful response includes inserted, refreshed, and source error counts.
