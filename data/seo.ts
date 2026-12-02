export const seo = {
  siteName: "Subash Tharu — Backend Engineer & Full Stack Developer",
  siteUrl: "https://subashtharu.com.np",
  siteDescription:
    "Subash Tharu — Backend & Full Stack Engineer in Nepal (3+ yrs). Building NestJS monorepos, GraphQL/REST APIs, PostgreSQL, Azure & Docker systems.",

  defaultKeywords: [
    "Subash Tharu",
    "Subash Chaudhary",
    "Backend Engineer Nepal",
    "Full Stack Developer Nepal",
    "Node.js NestJS Developer",
    "TypeScript Developer",
    "Apollo GraphQL Engineer",
    "PostgreSQL PostGIS Developer",
    "MongoDB Redis Prisma",
    "Azure Container Apps DevOps",
    "Docker Nginx Linux",
    "Go FastAPI Microservices",
    "Next.js React Native Developer",
    "Multi-Tenant SaaS Architect",
    "Remote Backend Engineer",
  ] as string[],

  author: {
    name: "Subash Tharu",
    url: "https://subashtharu.com.np",
    twitter: "@Suv_Aas",
    twitterUrl: "https://x.com/Suv_Aas",
    github: "https://github.com/Subashh-Chaudhary",
    linkedin: "https://www.linkedin.com/in/developer-subash/",
  },

  // OG images and logo paths (Next.js will prepend the base URL from metadataBase)
  ogImage: "/images/og/og-image.jpg",
  twitterImage: "/images/og/twitter-card.jpg",
  logo: "/android-chrome-512x512.png",
  socialBanner: "/images/og/social-banner.jpg",

  pages: {
    home: {
      title: "Subash Tharu — Backend Engineer & Full Stack Developer",
      description:
        "Backend & Full Stack Engineer from Nepal with 3+ years shipping NestJS monorepos, GraphQL/REST APIs, multi-tenant SaaS, Azure & Docker systems.",
      keywords: [
        "subash tharu portfolio",
        "backend engineer nepal",
        "nestjs typescript developer",
        "remote node.js engineer",
        "full stack developer portfolio",
      ] as string[],
    },

    about: {
      title: "About — Backend Engineer",
      description:
        "Learn about Subash Tharu's engineering journey from frontend to distributed backends, NestJS, PostgreSQL, PostGIS, Azure cloud, and AI integrations.",
      keywords: [
        "about subash tharu",
        "backend engineer nepal bio",
        "full stack developer journey",
        "nestjs systems engineer",
      ] as string[],
    },

    work: {
      title: "Projects & Case Studies",
      description:
        "Case studies: AgriVision AI, Nepal GeoSearch (1M+ OSM records, PostGIS), Brain Tumor Detection, ICMS (5,000+ users), and Citizen Charter in Go.",
      keywords: [
        "agrivision ai crop disease detection",
        "nepal geosearch postgis elasticsearch",
        "brain tumor detection yolo nestjs",
        "government cms nestjs nextjs",
        "go react citizen charter platform",
      ] as string[],
    },

    experience: {
      title: "Work Experience",
      description:
        "3+ years across Ebpearls (NestJS monorepo, Apollo GraphQL, Azure), multi-tenant SaaS consulting, and Ninja Infosys government platforms.",
      keywords: [
        "subash tharu work experience",
        "ebpearls node.js developer",
        "freelance nestjs saas engineer",
        "ninja infosys full stack developer",
        "azure container apps nestjs",
      ] as string[],
    },

    skills: {
      title: "Skills & Tech Stack",
      description:
        "Node.js, NestJS, TypeScript, Apollo GraphQL, Go, FastAPI, PostgreSQL, PostGIS, MongoDB, Redis, Prisma, Azure, Docker, Next.js & React Native.",
      keywords: [
        "node.js nestjs graphql skills",
        "postgresql postgis mongodb redis",
        "azure container apps docker",
        "typescript next.js react native",
      ] as string[],
    },

    contact: {
      title: "Contact & Hire",
      description:
        "Open to full-time, remote, and freelance Backend or Full Stack engineering roles. Based in Lalitpur, Nepal — reach out for Node.js, NestJS & APIs.",
      keywords: [
        "hire node.js developer nepal",
        "hire nestjs backend engineer",
        "remote full stack developer nepal",
        "contact subash tharu",
      ] as string[],
    },
  },
};

export type SEOConfig = typeof seo;
