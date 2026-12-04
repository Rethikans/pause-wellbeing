# MindEase – Student Well-being

MindEase is a student-focused well-being and study-support web app. This repository contains the current **front-end MVP** and its commercial product direction.

## What works in this repository

- Daily mood check-in and a seven-day mood chart
- Stress-level check-in with supportive suggestions
- Guided breathing and 5-4-3-2-1 grounding exercises
- Dedicated Calm Sounds page with generated ambient soundscapes, play/pause, mute and volume controls
- 25-minute focus and 5-minute break timer
- Optional private journal saved only when the student chooses
- Keyword-based supportive chat and a basic study timetable helper
- Local study task planner with due dates, completion and deletion
- Proposed student Free / Plus and college Campus pricing information
- Privacy and crisis-support information, including India's Tele-MANAS number 14416

## Commercial model (proposed, not yet activated)

MindEase is being developed for both:
- **B2C:** a useful free student tier and a proposed MindEase Plus subscription (test price ₹99/month; annual test price around ₹799).
- **B2B:** a proposed college licence, with an illustrative starting point of ₹99 per student/year and separately quoted pilot packages.

Prices are hypotheses for customer interviews and pilot testing. The app currently does **not** process payments, issue invoices, create subscriptions, authenticate users, or provide a college admin portal. Do not advertise the plans as purchasable until those systems are implemented and tested.

## Important product limitations

- This is a static front-end app. Mood, stress, journal, saved chats and study tasks are stored in the browser's localStorage, not in a secure cloud database.
- Browser localStorage is not encrypted and is accessible to anyone using the same browser profile. Do not store highly sensitive information on shared devices.
- The chat is keyword-based JavaScript, not a live AI service or a human counsellor. It can misunderstand messages and must not be represented as therapy or clinical support.
- Calm Sounds are generated with the Web Audio API; they are not licensed field recordings or commercial music tracks.
- The app is not a medical device and does not diagnose or treat mental-health conditions. It is not a replacement for professional help.
- The college portal, secure accounts, cloud database, real AI integration, payment gateway, subscription lifecycle, analytics, and production security controls are not implemented yet.

## Run locally

1. Clone or download this repository.
2. Open `index.html` in a modern browser.
3. No build step is required for the current static MVP.

## Deploy a demo with GitHub Pages

1. Open repository **Settings** and select **Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select branch `main` and folder `/(root)`, then save.

GitHub Pages is suitable for a static demonstration. It is not a secure backend or payment platform.

## Recommended next steps before charging customers

1. Build a backend API and PostgreSQL database.
2. Add secure authentication, consent, export and account deletion.
3. Implement real student and college roles with strict data separation.
4. Add a payment provider in test mode, then production mode after legal and tax review.
5. Implement privacy-preserving aggregate college reporting.
6. Replace generated sounds with assets whose licences explicitly permit commercial use.
7. Review AI safety and crisis escalation with qualified professionals before adding a live AI service.
8. Complete security, accessibility, backup, incident-response and usability testing.

## Built with

- HTML
- CSS
- Vanilla JavaScript
- Browser localStorage for explicitly local data
- Web Audio API for generated soundscapes

## Project status

**Prototype / early MVP – not yet commercially launch-ready.** The pricing page is a product concept and does not accept payments.
