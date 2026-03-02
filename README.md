# ⚡ AI Content Planner

A full-stack web application that generates social media content ideas automatically using AI. Built for hackathons, events, clubs, startups, and innovation programs.

## Features

- **Topic Input** – Enter any topic to generate content around
- **Tone Selector** – Choose from Gen Z, Premium, Elite, Serious, Hype, Tech, Startup, Innovation, or Minimal
- **Content Type Selector** – Story Ideas, Reel Ideas, Poster Text, Announcements, Carousel Ideas, Hook Lines, CTA Lines, Series Ideas
- **Trend Mode** – Toggle to include viral trending words and phrases
- **Domain Selector** – Optionally specify your industry/domain
- **Output Panel** – Generated content organized by type
- **Copy / Download / Regenerate / Clear** – Manage your generated content

## Tech Stack

- **Frontend**: React + Vite + Tailwind CSS
- **Backend**: Node.js + Express
- **AI**: OpenAI API (GPT-3.5 Turbo)

## Project Structure

```
ai-content-planner/
├── backend/
│   ├── server.js          # Express server + OpenAI integration
│   ├── package.json
│   └── .env.example       # Environment variable template
└── frontend/
    ├── src/
    │   ├── App.jsx         # Main application component
    │   ├── main.jsx        # React entry point
    │   └── index.css       # Global styles with Tailwind
    ├── index.html
    ├── vite.config.js      # Vite + proxy configuration
    └── package.json
```

## Getting Started

### Prerequisites
- Node.js >= 18
- OpenAI API key

### 1. Clone the repository
```bash
git clone <repo-url>
cd ai-content-planner
```

### 2. Backend Setup
```bash
cd backend
npm install
cp .env.example .env
# Edit .env and add your OpenAI API key
npm run dev
```

### 3. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

### 4. Open the app
Visit `http://localhost:5173` in your browser.

## Environment Variables

Create a `.env` file in the `backend/` directory:

```
OPENAI_API_KEY=your_openai_api_key_here
PORT=5000
```

## API Endpoints

### POST /api/generate
Generate social media content ideas.

**Request Body:**
```json
{
  "topic": "Hackathon Registration Open",
  "tone": "Gen Z",
  "contentTypes": ["storyIdeas", "reelIdeas", "hooks", "cta"],
  "trendMode": true,
  "domain": "AI"
}
```

**Response:**
```json
{
  "success": true,
  "content": {
    "storyIdeas": ["idea 1", "idea 2", "..."],
    "reelIdeas": ["idea 1", "idea 2", "..."],
    "hooks": ["hook 1", "hook 2", "..."],
    "cta": ["cta 1", "cta 2", "..."]
  }
}
```

### GET /api/health
Health check endpoint.

## UI Design

- 🌑 Dark theme with black background
- 💜 Purple & blue glow accents
- 🪟 Glass card components
- ✨ Smooth animations and transitions
- 📱 Responsive layout
