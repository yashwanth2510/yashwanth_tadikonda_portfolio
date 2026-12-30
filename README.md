# Yashwanth Tadikonda — Portfolio

An editorial, long-scroll personal portfolio for **Yashwanth Tadikonda** — DI & BI Assistant Manager at CBRE (Microsoft Account), Microsoft Certified Fabric Analytics Engineer (DP-600), Microsoft Build for the Planet hackathon 2nd prize winner, and Vahani Scholar.

## What's here

- **Warm ink-on-paper editorial design** — expressive serif display type, chapter-based storytelling, hand-drawn inline SVG artifacts, and a dark "by the numbers" band.
- **Story & Crafts** — long-form bio with marginalia and three practices: Agents & Intelligence, Analytics That Hold Up, Automation & Adoption.
- **Selected work** — seven expandable enterprise case studies (Enterprise BI Agent, AskOps, SustainAI Copilot, Energy Demand Forecasting, Enterprise Reporting & Handover, AI & Workflow Automation, AI Adoption & Enablement), followed by a compact "The Lab" grid of eight personal/academic projects.
- **Principles & Journey** — working principles and a career/education timeline.
- **Floating help bot** — a bottom-right chat widget available across the whole site, grounded in this portfolio's content (follow-ups like "tell me more", suggested prompts, topic switching), with no external API or failed requests.
- **Contact** — email, LinkedIn, GitHub, DP-600 credential link, and a Formspree-backed message form.

Built with **React 19 + TypeScript + Vite + Tailwind CSS v4 + Motion**, deployed to GitHub Pages from `docs/` (`base: './'`).

## Local development

```bash
npm install
npm run dev
```

## Build for GitHub Pages

```bash
npm run build
```

Vite writes the static site to `docs/`; commit and push `docs/` to `main` to update https://yashwanth2510.github.io/yashwanth_tadikonda_portfolio/.

## Content

Portfolio content lives in `src/data.ts` (jobs, projects, education, certificates, publications, skills, achievements) and `src/content.ts` (editorial copy, artifacts, principles, timeline, Q&A index).
