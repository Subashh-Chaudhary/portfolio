# Portfolio Website

A modern, animated portfolio website built with Next.js 14, featuring smooth animations and a clean, scalable architecture.

## 🚀 Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **3D Graphics:** Three.js, React Three Fiber, Drei
- **Language:** TypeScript
- **Icons:** Lucide React, React Icons

## 📁 Project Structure

```
portfolio/
├── app/                    # Next.js App Router pages, routes, SEO (sitemap/robots)
├── components/             # Reusable components
│   ├── common/            # Loader, terminal modal, shared particle/glitch primitives
│   ├── layout/            # Navigation, footer, page wrapper
│   ├── sections/          # Modular page sections
│   ├── seo/               # JSON-LD structured data helpers
│   ├── three/             # 3D binary voxel portrait components
│   └── ui/                # TextRoll UI primitive
├── data/                   # Typed portfolio datasets (projects, experience, skills, seo, etc.)
├── hooks/                  # Re-exported device & performance hooks
├── lib/                    # Animation variants, site config, 3D image/perf helpers, SEO utils
├── types/                  # TypeScript type definitions
└── public/                 # Static assets, OG images, favicons, resume.pdf
```

## 🛠️ Getting Started

### Prerequisites

- Node.js 18+ 
- npm or pnpm

### Installation

1. Clone the repository
```bash
git clone <your-repo-url>
cd portfolio
```

2. Install dependencies
```bash
pnpm install
```

3. Run the development server
```bash
pnpm dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📝 Customization

### Update Personal Information

Edit the constants in `/data/personal.ts`:
- Personal details
- Social links

### Add Projects

Add your projects to `/data/projects.ts`

### Update Experience

Modify your work history in `/data/experience.ts`

### Adjust Skills

Update your tech stack in `/data/skills.ts`

### Education & Certifications

Edit academic background in `/data/education.ts`

## 🎨 Features

- ✅ Fully responsive design
- ✅ Smooth page transitions
- ✅ Animated components with Framer Motion
- ✅ SEO optimized with metadata
- ✅ TypeScript for type safety
- ✅ Clean and scalable architecture
- ✅ Dark mode support (via Tailwind)
- ✅ Accessibility-focused

## 📦 Build for Production

```bash
pnpm build
pnpm start
```

## 📄 License

MIT License - feel free to use this template for your own portfolio!

## 🤝 Contributing

Contributions are welcome! Feel free to open issues or submit pull requests.

---

Made with ❤️ by Subash Tharu
