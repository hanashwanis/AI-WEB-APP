# CodeLens AI

A Next.js code-review app using the Gemini API.

## Setup

1. Install Node.js 20.9 or newer.
2. In this folder, run `npm install`.
3. Copy `.env.example` to `.env.local`.
4. Add your Gemini API key to `.env.local`.
5. Run `npm run dev` and open http://localhost:3000.

The API key is read only by the backend route. Never commit `.env.local` or expose the key in frontend code.

## Scripts

- `npm run dev` — development server
- `npm run build` — production build
- `npm start` — production server

The review endpoint validates inputs (20,000-character maximum) and streams Gemini output.
