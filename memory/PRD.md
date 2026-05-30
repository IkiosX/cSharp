# PRD — Mohabbat Khan Portfolio Website

## Original Problem Statement
Build a professional resume website for **Mohabbat Khan** (London, UK · ikiosx@gmail.com · 07577744171). Based on his CV: 4+ years customer-service / hospitality experience (McDonald's, Greencore, Moti Mahal), BSc Computer Science Goldsmiths (2:1), four languages.

## User Choices (verbatim)
- Style: **Modern minimalist editorial + Bold creative dark theme** (blended)
- Sections: defaults + **Download CV (PDF) button** + **Contact form**
- Contact form delivery: user later opted to **skip Resend integration** → form uses `mailto:` instead
- Profile photo: **Stylish placeholder avatar** (generated 3D "M" monogram)

## Target Persona
Recruiters & hiring managers in UK hospitality/operations roles.

## Architecture
- **Frontend**: React 19 + CRA + Tailwind + framer-motion + lucide-react + sonner toasts
- **Backend**: Unchanged FastAPI template (no portfolio backend needed)
- **Storage**: None (static content from `/src/data/resume.js`)
- **No 3rd-party integrations** active (Resend skipped by user)

## Design System
- Background `#0A0A0A` · Accent `#FF5A36` · Text `#FAFAFA`
- Fonts: **Fraunces** (serif headings, italic accents) + **Familjen Grotesk** (body)
- Editorial left-aligned typography, generous spacing, asymmetric bento for skills

## Implemented (Dec 2025)
- Hero with massive editorial typography, 3D avatar, dual CTAs, location/availability strip
- About section with summary + 4 key stats (4+ yrs, 125+ POS, 4 languages, 2:1)
- Experience timeline as expandable accordion (year column + role/company/bullets)
- Skills bento grid (Service & Hospitality / Operations / Mindset / Software) + marquee
- Education cards (Goldsmiths BSc, Newham College) + Certifications block
- Languages list with 5-segment proficiency indicators (Italian native · English/Bengali fluent · Spanish basic)
- Contact form (mailto-based) with copy-to-clipboard for email/phone, sonner toasts
- Footer with sign-off
- Hidden `PrintCV` component — `Download CV` triggers `window.print()` rendering a clean recruiter-friendly print layout (Save as PDF via browser)
- Smooth scroll, motion-on-scroll, mobile hamburger menu, scroll progress bar
- All interactive elements have `data-testid` attributes

## Testing
- testing_agent_v3 iteration 1: 11/11 frontend scenarios passed (100%), no console errors

## Backlog
### P1
- Replace `window.print()` with a real downloadable PDF asset (generated build-time) for instant download UX
- Add Open Graph image + favicon set
- Add an "Availability" calendar / quick-book widget for recruiters

### P2
- Add testimonials / references section
- Add `/cv` route showing the printable view directly
- Wire up a real contact email integration (Resend) when user provides API key
- Light/dark theme toggle

## Files
- `/app/frontend/src/App.js` — composition root
- `/app/frontend/src/data/resume.js` — single source of truth for CV content
- `/app/frontend/src/components/portfolio/*.jsx` — all section components
- `/app/frontend/src/index.css` — design tokens, fonts, print styles
