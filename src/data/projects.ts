export interface ProjectLink {
  label: string;
  href: string;
}

export interface Project {
  name: string;
  href: string;
  /** Short role/category line shown under the project name. */
  meta: string;
  description: string;
  tags: string[];
  links?: ProjectLink[];
  /** Shown in the featured section on the home page. */
  featured?: boolean;
}

export const projects: Project[] = [
  {
    name: "Osmium Android",
    href: "https://github.com/sajadxdp0/osmium-android",
    meta: "creator · android browser",
    description:
      "A privacy-minded Android browser with a Material 3 Expressive interface, a Rust-owned browser core, and Mozilla GeckoView.",
    tags: ["rust", "kotlin", "gecko view", "android"],
    links: [
      { label: "Latest release", href: "https://github.com/sajadxdp0/osmium-android/releases/latest" },
    ],
    featured: true,
  },
  {
    name: "FreightPilot AI",
    href: "https://github.com/sajadxdp0/FreightPilot-AI",
    meta: "creator · applied ai sandbox",
    description:
      "A local, human-supervised freight-booking sandbox with evidence-linked fields, deterministic validation, and second-person approval.",
    tags: ["python", "fastapi", "sqlite", "playwright"],
    links: [{ label: "Project notes", href: "/freightpilot-ai.html" }],
    featured: true,
  },
  {
    name: "neuDB",
    href: "https://github.com/sajadxdp0/neudb",
    meta: "creator · embedded database",
    description:
      "Inspectable embedded Python storage with atomic JSON tables, text search, and vector search.",
    tags: ["python"],
    links: [
      { label: "PyPI", href: "https://pypi.org/project/neudb/" },
      { label: "Website", href: "https://sajadxdp0.github.io/neudb/" },
    ],
    featured: true,
  },
  {
    name: "Keepsake",
    href: "https://github.com/sajadxdp0/keepsake",
    meta: "creator · image editor",
    description:
      "A browser-based image editor for adding styled names to an image and exporting a full-resolution PNG.",
    tags: ["typescript", "astro", "react"],
    links: [{ label: "Live site", href: "https://buildathon-keepsake.vercel.app" }],
  },
  {
    name: "Tuxport",
    href: "https://github.com/sajadxdp0/tuxport",
    meta: "creator · linux terminal for android",
    description:
      "A high-performance Linux terminal for Android with Alpine Linux bundled and no root required.",
    tags: ["rust", "android", "alpine linux"],
    links: [{ label: "Website", href: "https://sajadxdp0.github.io/tuxport/" }],
    featured: true,
  },
  {
    name: "HookFlow",
    href: "https://github.com/sajadxdp0/hookflow",
    meta: "creator · webhook delivery",
    description:
      "Persist-first webhook delivery with signed payloads, retries, idempotency, and a dead-letter queue.",
    tags: ["python", "fastapi", "postgresql", "redis"],
  },
  {
    name: "Lexora",
    href: "https://github.com/sajadxdp0/lexora-ai",
    meta: "creator · document q&a",
    description:
      "Document Q&A with cited sources, per-user retrieval, and streaming answers.",
    tags: ["python", "fastapi", "faiss", "openai"],
  },
  {
    name: "EsenceLab",
    href: "https://github.com/sajadxdp0/esencelab",
    meta: "creator · hiring platform",
    description:
      "Hiring platform with resume parsing, deterministic skill matching, and recruiter shortlists.",
    tags: ["next.js", "express", "fastapi", "postgresql"],
    links: [{ label: "Live site", href: "https://esencelab.vercel.app" }],
  },
];

export const featuredProjects = projects.filter((project) => project.featured);
