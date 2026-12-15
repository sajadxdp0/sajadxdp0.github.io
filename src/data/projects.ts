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
      "an android browser i've been building for a while now. rust handles the browser logic, GeckoView renders the pages, and the ui is all material 3 expressive. no account, no feed, just a browser.",
    tags: ["rust", "kotlin", "gecko view", "android"],
    links: [
      { label: "Latest release", href: "https://github.com/sajadxdp0/osmium-android/releases/latest" },
    ],
    featured: true,
  },
  {
    name: "neuDB",
    href: "https://github.com/sajadxdp0/neudb",
    meta: "creator · embedded database",
    description:
      "a tiny embedded database for python. your tables are just json files you can actually read with cat, writes happen atomically, and it searches both text and vectors.",
    tags: ["python"],
    links: [
      { label: "Website", href: "https://sajadxdp0.github.io/neudb/" },
    ],
    featured: true,
  },
  {
    name: "Keepsake",
    href: "https://github.com/sajadxdp0/keepsake",
    meta: "creator · image editor",
    description:
      "a little image editor that runs in your browser. drop in a photo, put a name on it in whatever style you like, then download a full size png. your original file never gets changed.",
    tags: ["typescript", "astro", "react"],
    links: [{ label: "Live site", href: "https://buildathon-keepsake.vercel.app" }],
    featured: true,
  },
  {
    name: "Tuxport",
    href: "https://github.com/sajadxdp0/tuxport",
    meta: "creator · linux terminal for android",
    description:
      "a proper linux terminal right on your android phone. alpine linux is bundled inside the app, so there is no rooting and no setup. you open it and start typing.",
    tags: ["rust", "android", "alpine linux"],
    links: [{ label: "Website", href: "https://sajadxdp0.github.io/tuxport/" }],
    featured: true,
  },
  {
    name: "HookFlow",
    href: "https://github.com/sajadxdp0/hookflow",
    meta: "creator · webhook delivery",
    description:
      "webhook delivery for apps that cannot afford to lose an event. it saves everything to the database first, then sends signed payloads with retries, and anything that keeps failing ends up in a dead letter queue you can replay.",
    tags: ["python", "fastapi", "postgresql", "redis"],
  },
  {
    name: "Lexora",
    href: "https://github.com/sajadxdp0/lexora-ai",
    meta: "creator · document q&a",
    description:
      "upload your documents and ask questions about them. you get an answer with the sources it used right next to it, and everything is kept separate per user.",
    tags: ["python", "fastapi", "faiss", "openai"],
  },
  {
    name: "EsenceLab",
    href: "https://github.com/sajadxdp0/esencelab",
    meta: "creator · hiring platform",
    description:
      "a hiring platform built as three small services. it reads pdf resumes, scores how well people match a job, and hands recruiters a shortlist with the reasons spelled out.",
    tags: ["next.js", "express", "fastapi", "postgresql"],
    links: [{ label: "Live site", href: "https://esencelab.vercel.app" }],
  },
  {
    name: "CredLens AI",
    href: "https://github.com/sajadxdp0/credlens-ai",
    meta: "creator · credit-risk platform",
    description:
      "a credit memo assistant for loan officers. it scores an applicant with a calibrated model, pulls the relevant sections of the lender's credit policy, and drafts a memo where every citation points at a real passage. the officer still makes the call; the agent just does the paperwork.",
    tags: ["python", "fastapi", "scikit-learn", "rag"],
  },
];

export const featuredProjects = projects.filter((project) => project.featured);
