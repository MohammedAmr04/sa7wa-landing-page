# Sa7wa Landing Page Design

## Purpose

Build an Arabic RTL landing page for مركز الصحوة الجديدة للطب النفسي that explains its care, shows the facility, reassures families, and makes first contact easy. Use the user-provided brief and photos. Do not invent doctors, results, accreditation, testimonials, or treatment guarantees.

## Visual direction

Use the design tokens already in `src/app/globals.css`, derived from the booking site's ivory, deep teal, gold, and IBM Plex Sans Arabic identity. Keep the page calm and spacious. Use real facility photography, with `facility-hero-exterior.jpeg` as the proposed hero image. Use gold sparingly as an accent, and keep text contrast strong.

## Page structure

The following seven sections are the canonical page order. A header and footer frame them but are not counted as sections.

1. **واجهة افتتاحية** (`#home`): «بداية جديدة لحياة أكثر استقرارًا», a short introduction, real facility photo, and call/WhatsApp actions.
2. **عن المركز** (`#about`): a concise version of the center's mission and its care environment.
3. **خدماتنا** (`#services`): the four service groups in the brief, with readable details.
4. **لماذا الصحوة الجديدة؟** (`#why-sa7wa`): individual plans, follow-up, privacy, family support, and facility points from the brief.
5. **الحياة داخل المركز** (`#life-inside`): a selected gallery of the building, garden, shared lounge, dining room, office, and rooms.
6. **رسالتنا إلى الأسرة** (`#families`): the family's role in recovery, using the supplied message.
7. **ابدأ خطوة التغيير** (`#contact`): final invitation for an initial consultation and assessment, with call/WhatsApp actions.

Use the supplied copy as the source. Edit only for length and clarity. Contact targets require confirmed center details before launch; do not silently reuse the booking site's number.
The supplied gallery does not clearly show daily activities or a dedicated session hall. Do not label other photos as those categories; add them if matching photos are supplied later.

## Interaction and accessibility

Use shadcn/ui only where it improves interaction: the existing Button primitive for actions, Accordion for service details, Dialog for full-size gallery photos, and Sheet for mobile navigation. Install only the primitives actually used. Static content may use semantic HTML and project CSS rather than extra components. Ensure keyboard operation, descriptive image alt text, visible focus, mobile layouts, and reduced motion.

## Assets

Use the curated files already copied into `public/assets`. The hero and gallery should reference stable `/assets/...` paths. Avoid photos with conflicting visible branding and avoid captions that claim more than the photo shows.
