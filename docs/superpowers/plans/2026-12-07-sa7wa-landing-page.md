# Sa7wa Landing Page Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [x]`) syntax for tracking.

**Goal:** Build the Arabic RTL landing page for مركز الصحوة الجديدة using the approved copy, curated facility photos, and existing design tokens.

**Architecture:** Keep `src/app/page.tsx` as the route composition. Split major sections into focused components under `src/components/landing/`; keep interaction-only components client-side. Reuse `src/app/globals.css` tokens and the existing shadcn configuration.

**Tech Stack:** Next.js App Router, React, TypeScript, Tailwind CSS 4, shadcn/ui, lucide-react.

**Spec:** `docs/superpowers/specs/2026-12-07-sa7wa-landing-design.md`

## Global Constraints

- Arabic copy and RTL layout, with responsive desktop and mobile treatment.
- Use only user-provided center claims and curated images in `public/assets`.
- Do not reuse the booking site's contact details until confirmed for this center.
- Inspect `node_modules/next/dist/docs/` for the relevant Next.js 16 guidance before writing application code, as required by `AGENTS.md`.
- Use existing design tokens and install shadcn components only when the implemented interaction needs them.
- Preserve the spec's seven numbered sections, headings, and order. The header and footer sit outside that sequence.

## shadcn/ui component notes

- `Button` already exists at `src/components/ui/button.tsx`; reuse it for contact actions.
- Install `Accordion` for the four service groups, `Dialog` for the photo lightbox, and `Sheet` for mobile navigation **when those interactions are implemented**. Run `npx shadcn add accordion dialog sheet` from the project root, after checking the local CLI and `components.json` configuration.
- Set `components.json` to RTL before generation and inspect the generated primitives for Arabic keyboard/focus behavior. Add only the primitives actually used; do not install a full component set.
- Build static trust points and section layouts with semantic HTML and Tailwind/CSS. Do not force every section into identical Card components.

## Review Focus

- Arabic text and mixed-direction phone/WhatsApp links remain readable.
- Mobile navigation opens, closes, and returns focus correctly.
- Service accordions and image dialog work with keyboard and screen readers.
- Photos have accurate captions/alt text and stable mobile crops.
- Contact actions use confirmed destinations and do not lead to dead links.

---

### Task 1: Foundation and interactive primitives

**Files:** `components.json`, `src/components/ui/accordion.tsx`, `src/components/ui/dialog.tsx`, `src/components/ui/sheet.tsx`, `package.json`, `package-lock.json`.

- [x] Read the relevant Next.js 16 local docs and inspect the existing Button and shadcn configuration.
- [x] Configure shadcn RTL and run `npx shadcn add accordion dialog sheet`; keep only components used by the page.
- [x] Check generated files for RTL, focus, and close-button behavior.
- [x] Run `npm run lint` and `npm run build`.

### Task 2: Header, hero, and introductory sections

**Files:** `src/app/page.tsx`, `src/components/landing/header.tsx`, `src/components/landing/hero.tsx`, `src/components/landing/about.tsx`.

- [x] Build the RTL header with anchor navigation and mobile Sheet.
- [x] Build the hero with the brief's lead statement and `/assets/facility-hero-exterior.jpeg`; use `next/image` with accurate sizes and alt text.
- [x] Add concise about copy from the brief and wire actions to confirmed destinations.
- [x] Verify desktop/mobile hierarchy and keyboard navigation.

### Task 3: Services, trust, family message, and gallery

**Files:** `src/components/landing/services.tsx`, `src/components/landing/why-sa7wa.tsx`, `src/components/landing/facility-gallery.tsx`, `src/components/landing/family-message.tsx`.

- [x] Present the four service groups with Accordion; preserve their meaningful details from the brief.
- [x] Present trust points without unsupported promises or invented metrics.
- [x] Build the facility gallery from curated assets and a keyboard-accessible Dialog for enlarged photos; do not describe an office or lounge photo as an activity or session-hall photo.
- [x] Add the family message and verify alt text, captions, responsive crops, and focus behavior.

### Task 4: Contact, footer, and final verification

**Files:** `src/components/landing/contact.tsx`, `src/components/landing/footer.tsx`, `src/app/page.tsx`.

- [x] Add the closing invitation and consistent phone/WhatsApp actions using confirmed details.
- [x] Verify section anchors, mobile layout, RTL, reduced motion, and visible focus.
- [x] Run the repository's existing lint and build scripts; inspect the rendered page on desktop and mobile.
- [x] Use the `frontend-reviewer` and `frontend-test-runner` subagents as required by the user's React/Next.js workflow, then fix actionable findings.

