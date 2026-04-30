# Fundamental.co — Product Requirements Document

## Original Problem Statement
Build a fully responsive, ultra-premium, high-conversion website for **Fundamental.co**.
Not an agency site — it must feel like a strategic product, a premium consulting system, a cinematic
Apple-level experience. Core goal: move users through Curiosity → Understanding → Trust → Action.

Design: matte black (#000000), white (#FFFFFF), soft gray (#AFAFAF). Inter + Cabinet Grotesk.
Critical requirement: a 3D scroll pipeline section (Three.js / R3F) with 6 stages —
Attention → Trust → Enquiry → Follow-up → Consultation → Conversion.

## Architecture
- **Frontend:** React 19 + React Router + Framer Motion + @react-three/fiber + @react-three/drei
- **Backend:** FastAPI + Motor (MongoDB async)
- **DB:** MongoDB (`leads`, `status_checks` collections)
- **Routing:** 5 pages — Home, About, Services, Case Studies, Contact

## User Personas
- **P1 — Premium business founder (healthcare, legal, real estate, professional services):** ₹2Cr–₹50Cr+ revenue; tired of agencies that deliver assets, not outcomes.
- **P2 — Agency-fatigued marketing lead:** wants accountability & an end-to-end system, not disconnected deliverables.

## Core Requirements
- Cinematic, editorial dark UI with custom cursor, parallax hero, section reveals (Framer Motion, easing `[0.16, 1, 0.3, 1]`)
- Sticky navigation + mobile menu
- **3D scroll pipeline** (R3F) — 6 stages, scroll-driven progress, floating geometric backgrounds, camera dolly, glowing active nodes
- Contact form saving to MongoDB
- Fully responsive (mobile → desktop)

## Implemented (2026-04-30)
- Backend `POST /api/leads`, `GET /api/leads`, `GET /api/`, `GET/POST /api/status` — 12/12 backend tests passing
- Frontend pages: Home (11 sections), About, Services, Case Studies, Contact — all rendering, all navigation + form tested 100% e2e
- R3F 3D Pipeline scene (uses `React.createElement` for three.js intrinsics to avoid visual-edits babel plugin conflict)
- Custom cursor, sticky nav, mobile menu, editorial reveals
- Founder section with Vikas Pandey copy (provided by user)
- Realistic placeholder case studies (Healthcare, Legal, Real Estate, Wealth)

## Prioritized Backlog
### P0 (next)
- Swap in real founder portrait (user has link at kommodo.ai — needs a direct image URL)
- Real case study data when available

### P1
- Email notification on new lead (Resend/SendGrid) to `hello@fundamental.co`
- Admin view for leads at `/admin/leads` (password protected)
- Individual case study detail pages (currently read-more is a visual cue only)

### P2
- Blog / insights content system
- Analytics events for CTA clicks + scroll depth
- SEO metadata per page + OG images
- Smooth scroll library (Lenis) for premium inertia

## File Map
```
/app/backend/server.py                          # API + lead model
/app/frontend/src/App.js                        # Router + layout
/app/frontend/src/index.css                     # Fonts, tokens, custom cursor
/app/frontend/src/components/
    Navigation.jsx                              # Sticky nav + mobile menu
    Footer.jsx                                  # Editorial footer + massive wordmark
    CustomCursor.jsx                            # Dot + ring cursor
    Reveal.jsx                                  # Framer Motion reveal helper
/app/frontend/src/sections/
    Hero.jsx, Problem.jsx, TrustGap.jsx,
    SystemOverview.jsx, Services.jsx,
    Pipeline3D.jsx, Pipeline3DScene.js,         # R3F 3D pipeline + scene (createElement)
    BeforeAfter.jsx, CaseStudies.jsx,
    Industries.jsx, Founder.jsx, FinalCTA.jsx
/app/frontend/src/pages/
    Home.jsx, About.jsx, ServicesPage.jsx,
    CaseStudiesPage.jsx, Contact.jsx
```

## Next Action Items
1. Replace founder image once a direct URL (jpg/png) is shared
2. Hook up email notification for new leads
3. Add admin leads dashboard
4. SEO + OG tags per page
