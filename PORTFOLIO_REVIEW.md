# Portfolio Codebase Review & Architecture Assessment

This document tracks the architecture, design system, performance patterns, and resolved issues for this Next.js 14 portfolio website.

---

## 1. 💡 Developer & Portfolio Context
* **Developer:** Subash Tharu (Backend Engineer & Full Stack Developer) based in Lalitpur, Nepal.
* **Background:** 2.5 years of professional experience (Node.js, NestJS, TypeScript, Go, FastAPI, PostgreSQL, PostGIS, Elasticsearch, and Docker), including government platforms serving 5,000+ citizens and geospatial normalization across 1M+ OpenStreetMap records.
* **Portfolio Goal:** Pair backend/systems engineering case studies and an interactive `su_bash` terminal simulator with a 3D Three.js voxel portrait and Framer Motion UI.

---

## 2. 📁 Codebase Architecture
Built on **Next.js 14 (App Router)** using `pnpm`:
* **`app/(routes)/`**: Grouped routes (`about`, `contact`, `experience`, `skills`, `work`, and `work/[slug]`) plus standalone `/voxel-demo`.
* **`components/`**: Modular separation across `common/`, `layout/`, `sections/`, `seo/`, `three/`, and `ui/`.
* **`data/`**: Strongly typed static datasets (`about.ts`, `education.ts`, `experience.ts`, `personal.ts`, `projects.ts`, `seo.ts`, `skills.ts`) consumed by both pages and `TerminalModal`.
* **`lib/` & `hooks/`**: Framer Motion variants, device/FPS performance monitoring, 3D image processing & tier budgets, SEO metadata builders, and `cn` utility.

---

## 3. ⚙️ Core Interactivity Patterns
* **3D Voxel Engine (`components/three/*`):** Samples portrait pixels into a binary matrix and renders via `<instancedMesh>` with `count` clamped to active instances, GPU resource disposal on unmount, and adaptive `pixelStep`/`dpr` driven by `PERFORMANCE_BUDGETS` and WebGL capability fallback.
* **Interactive `SU_BASH_TERMINAL` (`components/common/terminal-modal.tsx`):** Dracula-themed virtual filesystem backed by live `@/data/*` modules, tab autocomplete, command history, Escape-key closing, and relative/home path resolution.
* **Conditional Navigation (`components/layout/conditional-nav.tsx`):** Hides navigation overlays on error (`error.tsx`) and 404 (`not-found.tsx`) routes via `MutationObserver`.

---

## 4. ✅ Resolved Issues & Improvements
* **ESLint & pnpm v11 setup:** Configured `.eslintrc.json` (`eslint@8` + `eslint-config-next@14`) and `pnpm-workspace.yaml`; `tsc --noEmit`, `pnpm lint`, and `pnpm build` pass cleanly.
* **3D Voxel rendering & adaptive budgets:** Fixed missing `instancedMesh.count` assignment, buffer-overflow guard for high-res portraits, duplicate `<meshStandardMaterial>` resource leak, and connected `PERFORMANCE_BUDGETS` (`high`/`medium`/`low`) to `HeroVoxelPortrait`.
* **Hydration mismatches:** Moved random particle generation into client-only `FloatingParticles` (`useEffect`) across all route hero sections and guarded `Loader` orbiting particles with `isMounted`.
* **Dynamic `/work/[slug]` & filtering:** Split `/work/[slug]` into an SSG Server Component (`generateStaticParams`, `generateMetadata`, `CreativeWork` + `BreadcrumbList` JSON-LD) + `ProjectDetailView` (with gallery support), added `/work` project category filters so non-featured projects are accessible, and added `/work/[slug]` entries to `app/sitemap.ts`.
* **SEO & missing assets:** Generated `1200×630` OG/Twitter card images under `public/images/og/`, fixed X/Twitter URL vs `@handle` in `data/seo.ts` and `app/layout.tsx`, fixed `personalInfo.avatar` path, and added `BreadcrumbList` JSON-LD to all route pages.
* **UI, accessibility & config cleanup:** Fixed `TerminalModal` `z-index`, Escape key, minimize action, and data sync; fixed `TextRoll` HTML nesting and screen-reader duplication; fixed SVG icon hover visibility and Contact card theme consistency; rendered `exp.responsibilities` and inclusive durations on `/experience`; consolidated `next.config.js` / `postcss.config.js` / `lib/utils.ts`; and removed unused files, empty directories, and unused dependencies (`gsap`, `@radix-ui/react-slot`, `class-variance-authority`).
