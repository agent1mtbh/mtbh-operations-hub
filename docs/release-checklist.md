# Release Checklist — MTBH Operations Hub

Use this checklist before promoting to production.

## 1) Local run

- [ ] `npm install`
- [ ] `npm run lint`
- [ ] `npm run build`
- [ ] `npm run dev` starts cleanly on `http://localhost:3000`

## 2) Environment variables

- [ ] `.env.example` reflects currently required variables
- [ ] Vercel project env vars are set for the target environment
- [ ] No secrets are committed to git

## 3) Supabase SQL apply

- [ ] Apply latest schema/migration SQL to staging project
- [ ] Confirm tables, constraints, and indexes exist as expected
- [ ] Re-run on production during release window

## 4) Storage bucket setup

- [ ] Bucket exists (default: `operations-hub`)
- [ ] Access policies are configured correctly (public/private as intended)
- [ ] Upload size/type limits align with app requirements

## 5) CRUD sanity checks

In staging, verify core data flows:

- [ ] Create record
- [ ] Read/list records
- [ ] Update record
- [ ] Delete record

## 6) Upload/download checks

- [ ] Upload succeeds for expected file types
- [ ] Download/preview works for uploaded assets
- [ ] Invalid or oversized files fail with clear errors

## 7) Vercel deploy

- [ ] Merge approved PR to release branch
- [ ] Confirm Vercel build succeeds
- [ ] Confirm environment aliases/domains point to the correct deployment
- [ ] Record deployment URL and commit SHA

## 8) Post-deploy smoke tests

Run against production URL:

- [ ] App loads and auth/session behavior is correct
- [ ] Key dashboard pages render without runtime errors
- [ ] CRUD flow works end-to-end
- [ ] File upload/download works end-to-end
- [ ] Error logging/monitoring shows no new critical issues

## Release sign-off

- [ ] QA/owner sign-off captured
- [ ] Rollback plan confirmed
- [ ] Release note posted with deployment URL + SHA
