# AEES — Powering Smarter Spaces

The official website for **AEES**, a technology-driven electrical, solar, security, and smart-automation company. The site presents the company's services and solutions, introduces the founder, and lets prospective clients request an appointment.

Built with the Next.js App Router, React, TypeScript, and Tailwind CSS. The design pairs a cinematic dark hero with light, editorial content sections, a restrained orange accent, and scroll-driven motion.

---

## Overview

AEES designs and installs the systems that keep modern homes and businesses running: dependable power, clean solar energy, watchful security, and smart automation — delivered by one team.

The website has two routes:

| Route          | Purpose                                                                 |
| -------------- | ----------------------------------------------------------------------- |
| `/`            | Marketing home page: hero, services, solutions, about/founder, testimonials, newsletter CTA |
| `/appointment` | Appointment request form with expectations and direct contact details   |

The navigation is a single-page experience that anchors to the home sections, with a dedicated appointment page for conversions.

---

## Features

### Home page

- **Cinematic hero** — full-viewport smart-home imagery, staged word-by-word headline reveal, value markers, and primary/secondary calls to action.
- **Services** — five disciplines presented as an asymmetric grid of deep-navy, square-cornered panels. Each panel has a hand-built SVG scene (distribution board, solar array, CCTV sweep, smart-home floor plan, diagnostics gauge), pointer-driven parallax and spotlight, and a sticky stacking effect on desktop.
- **Solutions** — an interactive capability index. The left column stays pinned while the four discipline rows expand to reveal their specific scope; the active row inverts to navy.
- **About / Founder** — a founder portrait with a subtle scroll parallax, the company story, four operating values, and a full-bleed typographic ticker.
- **Testimonials** — an accessible, keyboard-friendly quote carousel with word-stagger animation.
- **Newsletter CTA** — a video-backed signup card with a local poster frame.
- **Footer** — contact channels, service/company navigation, and booking links.

### Appointment page

- Company name, full name, phone, email, and project description fields.
- Client-side validation using native form constraints.
- A confirmation state after submission.
- A "What happens next" timeline, plus phone, email, and expected response time.
- Sticky, responsive two-column layout that collapses cleanly on mobile.

> **Note:** the appointment and newsletter forms are front-end demos. They validate and show success states, but submissions are not persisted or emailed. Connect a backend, form service, or server action before launch.

---

## Tech stack

- **Framework:** Next.js 16 (App Router, Turbopack)
- **UI:** React 19 + TypeScript
- **Styling:** Tailwind CSS v4, custom CSS for motion and SVG scenes
- **Icons:** Lucide React
- **Typography:** Instrument Sans, self-hosted via `next/font/local`
- **Images:** `next/image` with local optimized WebP assets
- **Package manager:** pnpm

No animation library is required. Scroll reveals use `IntersectionObserver`, pointer effects write CSS custom properties directly, and the sticky sections rely on CSS `position: sticky`, keeping the client bundle small.

---

## Getting started

### Requirements

- Node.js 20+
- pnpm 9+

### Install and run

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

### Production build

```bash
pnpm build
pnpm start
```

### Lint

```bash
pnpm lint
```

---

## Project structure

```text
.
├── public/
│   └── images/
│       └── aees/                 # Optimized hero, founder, and CTA poster assets
├── src/
│   ├── app/
│   │   ├── appointment/page.tsx  # Appointment route + metadata
│   │   ├── layout.tsx            # Root layout, font, metadata
│   │   ├── page.tsx              # Home page composition
│   │   ├── icon.svg              # AEES favicon
│   │   └── globals.css           # Design tokens, motion, scene keyframes
│   ├── components/
│   │   ├── about.tsx             # About section + typographic ticker
│   │   ├── appointment-form.tsx  # Client-side appointment form
│   │   ├── brand.tsx             # AEES mark + wordmark
│   │   ├── container.tsx         # 1340px page container
│   │   ├── hero.tsx              # Hero section
│   │   ├── parallax-portrait.tsx # Founder image scroll parallax
│   │   ├── reveal.tsx            # IntersectionObserver reveal wrapper
│   │   ├── section-intro.tsx     # Shared section label/heading/body
│   │   ├── service-scenes.tsx    # Hand-built SVG service illustrations
│   │   ├── services.tsx          # Sticky service card stack
│   │   ├── site-footer.tsx       # Footer
│   │   ├── site-header.tsx       # Navigation + mobile menu
│   │   ├── solutions.tsx         # Interactive solutions index
│   │   ├── subscribe-cta.tsx     # Video-backed newsletter card
│   │   ├── testimonials.tsx      # Testimonial carousel
│   │   └── word-reveal.tsx       # Staggered word animation
│   └── lib/
│       └── utils.ts              # Class merge helper
├── next.config.ts
└── package.json
```

---

## Design system

### Colour

| Token        | Value     | Usage                                      |
| ------------ | --------- | ------------------------------------------ |
| Ink          | `#111111` | Text on light section backgrounds          |
| Paper        | `#EBEFE5` | Light content sections, testimonials, CTA  |
| Navy         | `#0B2546` | Service and active solution panels         |
| Deep navy    | `#071A33` | Panel gradients                            |
| Orange       | `#F7941D` | Brand accent, bullets, focus details       |
| Dark hero    | `#050D0F` | Hero base and page background              |
| Lime         | `#A5E038` | Testimonial carousel controls              |

### Type

- **Instrument Sans** across all text, self-hosted as a variable font.
- Headings use a medium weight with tight tracking (`-0.045em`) and tight leading.
- Body copy sits at 13.5–15px with generous line height for a calm, technical tone.
- Monospace labels are used for indices, metadata, and system-like details.

### Motion

- Hero copy reveals word by word; supporting UI fades upward on a stagger.
- Section headings and cards reveal with `IntersectionObserver` and CSS transitions.
- Service scenes animate continuously (current flow, solar sweep, camera scan, room lighting, diagnostics).
- Desktop services use `position: sticky` stacking; the solutions left column stays pinned while rows expand.
- The about section includes a scroll-linked portrait parallax and a CSS marquee.
- Every effect is disabled or reduced under `prefers-reduced-motion: reduce`.

### Layout

- Shared `1340px` container with responsive gutters (`20px → 32px → 44px`).
- Square corners on editorial panels; pills and circles are reserved for actions and tags.
- Breakpoints follow Tailwind defaults, with layouts verified from 320px to 1440px.

---

## Content and contact

- **Company:** AEES — Electrical · Solar · Security · Automation
- **Slogan:** Powering Smarter Spaces.
- **Founded:** 2026, by Adeleye Eyitayo
- **Phone:** [+234 706 269 2654](tel:+2347062692654)
- **Email:** [aees.services@gmail.com](mailto:aees.services@gmail.com)
- **WhatsApp:** [wa.me/2347062692654](https://wa.me/2347062692654)

To change services, solutions, values, testimonials, or navigation, edit the data arrays at the top of the corresponding component in `src/components/`.

---

## Accessibility and performance

- Semantic landmarks, labelled form fields, visible focus states, and `aria-expanded`/`inert` handling on the solutions accordion.
- Keyboard-accessible mobile navigation with Escape-to-close, body scroll lock, and focus return.
- Decorative SVGs are hidden from assistive technology.
- Reduced-motion support for every animation, including scenes, reveals, ticker, and parallax.
- Local fonts, optimized WebP imagery, and no animation dependency keep the payload lean.
- Layouts checked for horizontal overflow at 320, 390, 768, 1024, and 1440px.

---

## Deployment

The site is built for [Vercel](https://vercel.com). Push the repository to GitHub and import it into Vercel; no environment variables are required for the current front-end-only build.

```bash
pnpm build
```

Vercel should detect Next.js and use the default build settings. If you add a form backend or analytics, add the corresponding environment variables in the project settings.

---

## Ownership

© AEES. All rights reserved. This repository and its content are proprietary to AEES unless stated otherwise.
