# Yashwanth Tadikonda — Portfolio

An interactive, 3D professional portfolio for **Yashwanth Tadikonda** — Assistant Manager (DI & BI) at CBRE (Microsoft Account), Microsoft Build-for-the-Planet Hackathon winner, and Vahani Scholar.

Built with **React 19 + TypeScript + Vite + Tailwind CSS v4 + React Three Fiber**, with a server-side **AI Digital Twin** powered by the **Google Gemini API** (`@google/genai`).

## ✨ Features

- **About / Executive Overview** — bio, technical skill matrix, and key achievements (Hackathon + Vahani Scholarship).
- **Career Milestones** — CBRE and Telasar experience timelines.
- **3D Project Cartridges** — hover-to-lift, click-to-flip cards showcasing hardware, deep-learning, and web projects with live web-app links.
- **Academics & Research** — VIT education, certificates, and IEEE publication.
- **AI Digital Twin** — a simulated digital twin of Yashwanth that answers questions about the contents of this portfolio. Powered by the **Gemini API** when a backend + `GEMINI_API_KEY` are available; otherwise it falls back to a built-in on-device conversation engine (so it always works, even on static hosting).
- **Contact Form** — wired to **Formspree** to email submissions directly to Yashwanth.
- **Analytics** — **Google Analytics (GA4)** tracking for traffic and engagement data.

## 🚀 Run Locally

**Prerequisites:** Node.js

1. Install dependencies:
   ```sh
   npm install
   ```
2. (Optional, for live Gemini AI-twin responses) Create a `.env.local` file and add your Gemini API key:
   ```
   GEMINI_API_KEY="YOUR_GEMINI_API_KEY"
   ```
   Without it, the AI twin uses the bundled offline conversation fallback.
3. Start the dev server:
   ```sh
   npm run dev
   ```
   The app runs at http://localhost:3000.

## 🏗️ Build & Run Production

```sh
npm run build            # outputs static site to docs/ + bundled server to dist/server.cjs
npm start                # serves docs/ via Express on port 3000
```

Set `NODE_ENV=production` when running `npm start` so Express serves the static build with the Gemini API endpoints enabled.

## 🌐 Hosting

### GitHub Pages (static — recommended for this repo)

- The production build outputs to the **`docs/`** folder.
- This repo is configured to serve GitHub Pages from the `main` branch, `/docs` folder.
- The static site includes the full portfolio with the AI twin in **offline mode** (Gemini live chat requires a backend, which GitHub Pages cannot run).
- The **contact form** posts to **Formspree** (a static-host friendly email service) — update the endpoint in `src/components/ContactModule.tsx`.
- **Google Analytics (GA4)** is enabled via the gtag snippet in `index.html` — the Measurement ID can be changed there.

### Full AI-twin backend (Vercel / Render / Railway)

To enable live Gemini AI responses, deploy the **Express server** (`npm run build` → `NODE_ENV=production npm start`) to any Node host (Render / Railway / Fly.io), set `GEMINI_API_KEY` as an environment variable, and point the frontend's `/api/chat` call at that host.

## 📁 Project Structure

```
src/
  data.ts                     # All portfolio content (jobs, education, projects, skills, achievements)
  components/
    OverviewModule.tsx        # About / executive overview
    ExperienceModule.tsx      # Career milestones
    ProjectsModule.tsx        # 3D project cartridges
    AcademicModule.tsx        # Academics & research
    DigitalTwinModule.tsx     # AI Digital Twin chat
    ContactModule.tsx         # Floating contact form
server.ts                     # Express backend: Gemini digital-twin API (optional, for live chat)"
```

## 🔐 Notes

- `.env*` files are git-ignored. Never commit a real API key.
- Portfolio content is centralized in `src/data.ts` — edit here to update projects, jobs, and skills.

## 📬 Contact

- Email: yashwanthtadikonda@gmail.com
- LinkedIn: https://linkedin.com/in/yashwanthtadikonda
- GitHub: https://github.com/yashwanth2510
