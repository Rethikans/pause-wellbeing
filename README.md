# PAUSE – Student Mental Wellbeing

PAUSE is a mobile-friendly, privacy-first wellbeing prototype designed to give college students a low-effort, judgment-free space to pause, reflect and manage everyday academic stress.

## Features
- Daily mood check-in and a seven-day mood chart
- Stress-level check-in with supportive suggestions
- Guided breathing and 5-4-3-2-1 grounding exercises
- 25-minute focus and 5-minute break timer
- Journal with an explicit **Keep on device** action
- AI-powered conversational wellbeing chat (requires the separately deployed secure backend and an API key)
- Study timetable planner and flowchart
- India Tele-MANAS support number: 14416

## AI chat setup (required before AI chat works)
The website is hosted as a static GitHub Pages site. The AI key must stay on a separate server and must never be placed in browser JavaScript or committed to GitHub.

1. Create a Cloudflare account and install Wrangler (Cloudflare's command-line tool).
2. From the repository root, run `npx wrangler secret put OPENAI_API_KEY` and paste your OpenAI API key when prompted. Do not put the key in a file.
3. Set the allowed website origin as a Worker variable named `ALLOWED_ORIGIN`, with the value `https://rethikans.github.io`.
4. Deploy the Worker in the `worker` folder with `npx wrangler deploy`.
5. Copy the deployed Worker URL into `config.js` as the value of `PAUSE_AI_ENDPOINT`.
6. Commit the updated `config.js` and wait for GitHub Pages to redeploy.

The Worker calls the OpenAI Responses API with `store: false`. Messages are sent to the AI provider to generate answers; PAUSE does not write chat messages to its own server or browser storage unless the student explicitly saves a local copy. Provider processing and retention are governed by the provider's current API terms and data controls. Do not describe this as fully anonymous or promise zero data retention.

## Privacy by design
- No login or registration is required.
- Mood and stress check-ins are stored in this browser.
- Journal entries are saved only when the student selects **Keep on device**.
- Chat messages stay in temporary page memory by default. Refreshing or closing the page clears unsaved messages.
- A conversation is saved in browser storage only after the student selects **Save this chat** and confirms.
- Students can delete individual saved conversations, all saved conversations, or all locally stored app data.
- The app does not send journal entries or mood/stress data to the AI backend. Chat messages are sent to the configured AI provider for replies.

**Important:** Browser storage is not encrypted or synced. Anyone with access to the same browser profile may be able to view saved entries. Clearing browser data may also erase them. This prototype is not a substitute for professional mental-health care.

## Run locally
1. Download or clone this repository.
2. Open `index.html` in a modern browser for the non-AI features. The AI chat requires the separately deployed Worker described above.

## Deploy with GitHub Pages
1. Open repository **Settings** and select **Pages**.
2. Under **Build and deployment**, choose **GitHub Actions**.
3. Wait for the Pages workflow to complete successfully.

## Built with
- HTML
- CSS
- Vanilla JavaScript
- Browser localStorage for user-approved on-device storage


## Safety note
PAUSE is an educational wellbeing prototype, not a medical device, therapist, crisis line or substitute for professional care. AI responses can be inaccurate. For urgent danger, contact local emergency services and a trusted person. In India, Tele-MANAS is available at 14416.
