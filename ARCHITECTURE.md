# Portfolio Website Architecture

> **Modular Next.js 14 App Router architecture for an interactive 3D & terminal-themed developer portfolio**
>
> Tech Stack: Next.js 14 (App Router), TypeScript, Tailwind CSS, Framer Motion, Three.js / React Three Fiber / Drei, Lucide React & React Icons

---

## 📁 Actual Folder Structure

```
portfolio/
├── app/
│   ├── (routes)/
│   │   ├── about/
│   │   │   ├── layout.tsx               # About SEO metadata
│   │   │   └── page.tsx                 # About page + Breadcrumb JSON-LD
│   │   ├── contact/
│   │   │   ├── layout.tsx               # Contact SEO metadata
│   │   │   └── page.tsx                 # Contact page + Breadcrumb JSON-LD
│   │   ├── experience/
│   │   │   ├── layout.tsx               # Experience SEO metadata
│   │   │   └── page.tsx                 # Experience page + Breadcrumb JSON-LD
│   │   ├── skills/
│   │   │   ├── layout.tsx               # Skills SEO metadata
│   │   │   └── page.tsx                 # Skills page + Breadcrumb JSON-LD
│   │   └── work/
│   │       ├── [slug]/
│   │       │   └── page.tsx             # SSG project case study + CreativeWork JSON-LD
│   │       ├── layout.tsx               # Work SEO metadata
│   │       └── page.tsx                 # Work page + Breadcrumb JSON-LD
│   ├── voxel-demo/
│   │   └── page.tsx                     # Interactive Binary Voxel Portrait playground
│   ├── apple-icon.png
│   ├── error.tsx                        # Global error boundary
│   ├── globals.css                      # Tailwind base + CSS variables + terminal cursor
│   ├── icon.png
│   ├── layout.tsx                       # Root layout, Syne font, global JSON-LD
│   ├── loading.tsx                      # Global loading fallback
│   ├── not-found.tsx                    # Custom 404 page
│   ├── page.tsx                         # Home page + Breadcrumb JSON-LD
│   ├── robots.ts                        # Dynamic robots.txt
│   └── sitemap.ts                       # Dynamic sitemap.xml (static + /work/[slug])
│
├── components/
│   ├── common/
│   │   ├── floating-particles.tsx       # Client-mounted ambient particles
│   │   ├── glitch-text.tsx              # Chromatic hover glitch text
│   │   ├── loader.tsx                   # Animated cyber loader
│   │   └── terminal-modal.tsx           # Interactive `su_bash` terminal modal
│   ├── layout/
│   │   ├── conditional-nav.tsx          # Hides nav on error/404 pages
│   │   ├── footer.tsx                   # Fixed bottom status/social bar
│   │   ├── page-wrapper.tsx             # Consistent page container with footer clearance
│   │   └── vertical-nav.tsx             # Responsive/scroll-adaptive navigation
│   ├── sections/
│   │   ├── about/                       # AboutHeroSection, EducationSection, InterestsSection
│   │   ├── contact/                     # ContactHeroSection, ContactInfoSection, ContactFormSection
│   │   ├── experience/                  # ExperienceConsoleSection (split-pane career console)
│   │   ├── home/                        # HeroSection
│   │   ├── skills/                      # SkillsHeroSection, SkillsShowcaseSection
│   │   └── work/                        # WorkHeroSection, FeaturedWorkSection, ProjectDetailView
│   ├── seo/
│   │   └── SEOJsonLd.tsx                # Schema.org JSON-LD helpers
│   ├── three/
│   │   ├── BinaryVoxelPortrait.tsx      # Interactive voxel demo with controls
│   │   ├── HeroVoxelPortrait.tsx        # Adaptive-tier hero voxel portrait + WebGL fallback
│   │   ├── INTEGRATION.md
│   │   └── VoxelScene.tsx               # InstancedMesh voxel renderer with GPU cleanup
│   └── ui/
│       └── text-roll.tsx                # Hover roll text animation
│
├── data/                                # Strongly-typed static portfolio content
│   ├── about.ts
│   ├── education.ts
│   ├── experience.ts
│   ├── personal.ts
│   ├── projects.ts
│   ├── seo.ts
│   └── skills.ts
│
├── hooks/
│   └── index.ts                         # Re-exports device & performance monitor hooks
│
├── lib/
│   ├── animations/framer/variants.ts
│   ├── config/site.ts                   # Navigation links
│   ├── hooks/
│   │   ├── use-device-capabilities.ts
│   │   └── use-performance-monitor.ts
│   ├── three/
│   │   ├── imageProcessor.ts
│   │   └── performance-config.ts        # Tier budgets (high / medium / low)
│   ├── utils/
│   │   ├── breadcrumbs.ts
│   │   └── seo.ts
│   └── utils.ts                         # `cn` Tailwind class merge helper
│
├── public/
│   ├── images/
│   │   ├── logos/                       # Education & certification logos
│   │   ├── og/                          # 1200x630 Open Graph & Twitter images
│   │   ├── projects/                    # Project thumbnails & gallery screenshots
│   │   ├── profile.jpg
│   │   └── profile.webp
│   ├── resume.pdf
│   └── site.webmanifest
│
├── scripts/
│   └── convert-image.js
├── styles/
│   └── voxel-slider.css
├── types/
│   ├── education.ts
│   ├── experience.ts
│   ├── index.ts
│   ├── personal.ts
│   ├── project.ts
│   ├── skill.ts
│   └── three.ts
├── .eslintrc.json
├── components.json
├── next.config.js
├── package.json
├── pnpm-lock.yaml
├── pnpm-workspace.yaml
├── postcss.config.js
├── tailwind.config.ts
└── tsconfig.json
```

---

## 🚀 Getting Started

```bash
pnpm install
pnpm dev
```

### Production Verification

```bash
pnpm exec tsc --noEmit
pnpm lint
pnpm build
pnpm start
```
