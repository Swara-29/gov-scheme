# Yojana Setu 🇮🇳

AI-powered Government Scheme Discovery and Eligibility Platform.

## Features

- **AI Eligibility Checker** – Score-based matching across 10+ central schemes
- **Scheme Browser** – Search and filter by state, category, occupation
- **Application Tracking** – Submit and track application status
- **Document Verification** – Upload Aadhaar, PAN, Income Certificate (OCR-ready)
- **AI Chatbot** – Conversational scheme guidance with voice input
- **Voice Search** – Speak to find schemes
- **Admin Dashboard** – Manage schemes, approve applications and users
- **Analytics** – Real-time usage insights
- **Multi-language** – English, Hindi, Marathi, Tamil, Telugu, Bengali
- **Dark Mode** – System-wide theme toggle

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React, Vite, Tailwind CSS, i18next |
| Backend | Node.js, Express |
| Database | MongoDB (auth), In-memory (schemes & apps) |
| AI | Groq / OpenAI |

## Quick Start

### Backend
```bash
cd server
cp .env.example .env   # Add MONGO_URI and GROQ_API_KEY
npm install
npm run dev            # http://localhost:5000
```

### Frontend
```bash
cd client
npm install
npm run dev            # http://localhost:5173
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/schemes/check` | Eligibility check |
| GET | `/api/schemes` | Browse & search schemes |
| POST | `/api/applications` | Submit application |
| GET | `/api/applications` | List applications |
| POST | `/api/auth/register` | Register user |
| POST | `/api/auth/login` | Login |
| POST | `/api/chat` | AI chatbot |
| GET | `/api/analytics` | Platform analytics |

## Project Structure

```
ai-gov-scheme-finder/
├── client/          # React frontend
│   └── src/
│       ├── components/
│       ├── context/     # Theme, Auth
│       ├── layout/
│       ├── lib/         # API client
│       └── pages/
└── server/          # Express API
    ├── data/        # Schemes & stats
    └── routes/
```
