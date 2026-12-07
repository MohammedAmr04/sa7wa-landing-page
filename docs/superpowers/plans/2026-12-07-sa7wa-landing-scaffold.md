# Sa7wa Landing Scaffold Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Create a working Next.js App Router foundation with TypeScript, Tailwind CSS, shadcn/ui, and a dedicated public asset directory.

**Architecture:** Use a standard `src/app` App Router structure with shadcn/ui primitives under `src/components/ui`. Keep the starter route intentionally minimal and use `public/assets` as the stable location for landing-page media.

**Tech Stack:** Next.js, React, TypeScript, Tailwind CSS, shadcn/ui, npm.

**Spec:** `docs/superpowers/specs/2026-12-07-sa7wa-landing-scaffold-design.md`

## Global Constraints

- Use Next.js App Router with TypeScript.
- Configure Tailwind CSS and shadcn/ui.
- Create `public/assets` for landing-page images and static media.
- Do not add final landing-page visual design, external assets, or invented product claims.

## Review Focus

- Fresh checkout should install cleanly from the generated package manifest.
- The root route should render without missing styles or client/server boundary errors.
- shadcn/ui aliases should resolve from `@/components/ui` and `@/lib/utils`.
- `public/assets` should be available for static media without affecting the root route.
- Repository validation should use only scripts present in the generated project.

### Task 1: Scaffold the application

**Files:**
- Create: generated Next.js project files in the repository root
- Create: `public/assets/.gitkeep`

**Interfaces:**
- Produces: package scripts for development, build, lint, and type checking; App Router entrypoint; Tailwind and shadcn configuration.

- [ ] **Step 1: Generate the Next.js application**

Run `npx create-next-app@latest .` with TypeScript, ESLint, Tailwind CSS, App Router, `src/` directory, and the default import alias `@/*`. Preserve the existing `README.md` and design/planning documents if the CLI prompts about existing files.

- [ ] **Step 2: Initialize shadcn/ui**

Run the shadcn CLI in non-interactive mode using the generated Tailwind and alias configuration. Keep the default component path at `src/components/ui` and utility path at `src/lib/utils.ts`.

- [ ] **Step 3: Add the asset directory marker**

Create `public/assets/.gitkeep` so the image directory is tracked while it is empty.

- [ ] **Step 4: Verify the scaffold**

Run the generated lint and production build scripts. Expected: both complete successfully without adding application-specific content.

- [ ] **Step 5: Review the generated tree and scripts**

Confirm `src/app`, `src/components/ui`, `src/lib/utils.ts`, `components.json`, `public/assets`, and the package scripts are present and consistent with this plan.
