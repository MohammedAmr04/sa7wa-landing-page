# Sa7wa Landing Page Scaffold

## Intent

Create a clean Next.js foundation for the Sa7wa landing page so future sections can be added quickly with reusable shadcn/ui components and a predictable place for image assets.

## Goals

- Use Next.js App Router with TypeScript.
- Configure Tailwind CSS and shadcn/ui.
- Create a reusable `src/components/ui` area for shadcn primitives.
- Create `public/assets` for landing-page images and static media.
- Keep the initial page minimal and ready for the next design/content pass.

## Non-goals

- No final landing-page visual design or brand copy yet.
- No external image assets or invented product claims.
- No backend, CMS, authentication, or deployment setup.

## Approaches

1. **Next.js App Router + TypeScript + Tailwind + shadcn/ui (chosen):** gives the requested component system and a production-ready structure with low setup cost.
2. **Next.js with plain CSS:** lighter initially, but would require rebuilding common UI primitives and does not satisfy the requested shadcn workflow.
3. **Minimal Next.js setup:** fastest scaffold, but leaves styling and component conventions to be decided later.

The first approach is chosen because it matches the requested landing-page direction while keeping the project intentionally free of premature design decisions.

## Implementation calls

- Use `src/` and the App Router.
- Use `public/assets` as the stable URL root for images, referenced as `/assets/...`.
- Initialize shadcn/ui with its default component conventions and add only the base components needed by the scaffold.
- Keep the starter page as a simple placeholder that confirms the app and component setup work.

## Builder notes

The next step is to scaffold the project, initialize shadcn/ui, add the assets directory, and run the repository's available validation commands.
