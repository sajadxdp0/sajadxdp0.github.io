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
    name: "HookFlow",
    href: "https://github.com/sajadxdp0/hookflow",
    meta: "webhook delivery",
    description:
      "Saves each event before acknowledging it. Workers retry from the database; Redis only wakes them up.",
    links: [
      { label: "Delivery design", href: "https://github.com/sajadxdp0/hookflow/blob/main/docs/architecture.md" },
    ],
  },
  {
    name: "Lexora",
    href: "https://github.com/sajadxdp0/lexora-ai",
    meta: "document q&a",
    description:
      "Answers questions about uploaded documents and cites the passages it used. Each user has a separate search index.",
    links: [
      { label: "Retrieval eval", href: "https://github.com/sajadxdp0/lexora-ai/blob/main/EVAL.md" },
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
  {
    name: "CredLens AI",
    href: "https://github.com/sajadxdp0/credlens-ai",
    meta: "credit memo prototype",
    description:
      "Drafts memos with citations to credit policy. The scoring model is trained on synthetic loan data.",
    links: [
      { label: "Model card", href: "https://github.com/sajadxdp0/credlens-ai/blob/main/reports/MODEL_CARD.md" },
    ],
  },
];

export const featuredProjects = projects.slice(0, 3);
