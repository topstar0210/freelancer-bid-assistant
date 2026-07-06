# Freelancer Bid Assistant

A personal Chrome extension and Node.js backend that helps generate Freelancer.com proposal drafts from project pages.

This MVP is intentionally semi-automatic. It generates and fills the bid text, but you review and submit manually.

## Features

- Extracts project title, budget, skills, and description from Freelancer project pages
- Generates a short AI proposal
- Supports custom bid amount and timeline
- Copies proposal to clipboard
- Fills proposal textarea on the page
- Does not auto-submit bids

## Setup

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env
```

Edit `.env` and add your OpenAI API key and MongoDB connection string:

```bash
OPENAI_API_KEY=your_key_here
MONGODB_URI=mongodb://localhost:27017/freelancer_bid_assistant
```

Make sure MongoDB is running locally, or use a hosted URI such as MongoDB Atlas.

Run backend:

```bash
npm run dev
```

Backend runs at:

```bash
http://localhost:4000
```

### 2. Chrome Extension

1. Open Chrome
2. Go to `chrome://extensions`
3. Enable Developer Mode
4. Click **Load unpacked**
5. Select the `extension` folder
6. Open a Freelancer.com project page
7. Click the extension icon
8. Generate bid
9. Review and submit manually

## Important

Do not use this as a spam auto-bidder. Review every proposal before sending.

## Next Improvements

- View bid history in the extension UI
- Add project scoring
- Add duplicate bid detection
- Add official Freelancer API search integration
- Add reusable proposal templates by niche
