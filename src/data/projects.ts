export interface ProjectLink {
  label: string;
  href: string;
}

export interface Project {
  name: string;
  href: string;
  meta: string;
  description: string;
  links?: ProjectLink[];
}

export const projects: Project[] = [
  {
    name: "Lexora",
    href: "https://github.com/sajadxdp0/lexora-ai",
    meta: "document q&a",
    description:
      "Celery workers parse and embed uploads. Queries use a per-user FAISS index and return answers with citations.",
    links: [
      { label: "Retrieval smoke test", href: "https://github.com/sajadxdp0/lexora-ai/blob/main/EVAL.md" },
    ],
  },
  {
    name: "CredLens AI",
    href: "https://github.com/sajadxdp0/credlens-ai",
    meta: "credit memo prototype",
    description:
      "Checks LLM drafts against a risk model's recommendation. The model is trained on synthetic loan data.",
    links: [
      { label: "Model card", href: "https://github.com/sajadxdp0/credlens-ai/blob/main/reports/MODEL_CARD.md" },
    ],
  },
  {
    name: "HookFlow",
    href: "https://github.com/sajadxdp0/hookflow",
    meta: "webhook delivery",
    description:
      "Commits webhook events and deliveries before returning HTTP 201. Workers poll the database; Redis is a wake-up hint.",
    links: [
      { label: "Delivery design", href: "https://github.com/sajadxdp0/hookflow/blob/main/docs/architecture.md" },
    ],
  },
  {
    name: "Tuxport",
    href: "https://github.com/sajadxdp0/tuxport",
    meta: "linux terminal",
    description:
      "Runs bundled Alpine Linux on ARM64 devices with Android 11 or newer. No root required.",
    links: [
      { label: "APK release", href: "https://github.com/sajadxdp0/tuxport/releases/latest" },
      { label: "Screenshots", href: "https://github.com/sajadxdp0/tuxport#screenshots" },
    ],
  },
  {
    name: "neuDB",
    href: "https://github.com/sajadxdp0/neudb",
    meta: "embedded database",
    description:
      "A Python store with plain JSON tables, atomic writes, and local text and vector search.",
    links: [
      { label: "Wheel and source", href: "https://github.com/sajadxdp0/neudb/releases/latest" },
    ],
  },
  {
    name: "Osmium Android",
    href: "https://github.com/sajadxdp0/osmium-android",
    meta: "android browser",
    description:
      "GeckoView renders pages, Rust handles browser state, and Jetpack Compose draws the interface. No account or sync.",
    links: [
      { label: "APKs", href: "https://github.com/sajadxdp0/osmium-android/releases/latest" },
    ],
  },
  {
    name: "Keepsake",
    href: "https://github.com/sajadxdp0/keepsake",
    meta: "image editor",
    description:
      "Adds text to a photo and exports a full-resolution PNG. The image never leaves the browser.",
    links: [{ label: "Open editor", href: "https://buildathon-keepsake.vercel.app" }],
  },
  {
    name: "EsenceLab",
    href: "https://github.com/sajadxdp0/esencelab",
    meta: "hiring platform",
    description:
      "Parses PDF résumés and ranks matches for recruiter shortlists using skill overlap and text similarity.",
    links: [{ label: "Live site", href: "https://esencelab.vercel.app" }],
  },
];

export const featuredProjects = projects.slice(0, 3);
