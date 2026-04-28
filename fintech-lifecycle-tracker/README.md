# Fintech Lifecycle Tracker

A simple browser app for tracking changes across a fintech project's lifecycle.

## Demo concept

This app uses a fictional fintech product called **PulsePay**:
- digital payments
- SME expense wallet
- KYC / AML compliance
- launch readiness and post-launch monitoring

It shows how changes can be tracked across these phases:
1. Discovery
2. Planning
3. Build
4. Compliance
5. UAT
6. Launch

## Features

- Lifecycle timeline with per-phase change counts
- Add new project changes from the browser
- Filter by phase and change type
- Sample fintech change log already included
- Saves data in browser `localStorage`
- Easy to run on Replit or any static host

## Run locally

Just open `index.html` in a browser.

## Replit / GitHub sync later

You can put this folder in a GitHub repo and sync that repo into Replit.

Suggested structure:

```text
fintech-lifecycle-tracker/
  index.html
  styles.css
  app.js
  README.md
```

## Next upgrades if you want them

- edit/delete entries
- charts for change volume over time
- CSV export
- login + team collaboration
- backend with Supabase / Firebase / Node
