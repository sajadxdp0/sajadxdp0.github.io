export interface Post {
  title: string;
  href: string;
  date: string;
  dateISO: string;
  description: string;
}

export const posts: Post[] = [
  {
    title: "Neurosymbolic AI in Military Systems",
    href: "/blog/neurosymbolic-ai-in-military-systems.html",
    date: "dec 5, 2026",
    dateISO: "2026-12-05",
    description:
      "My college seminar topic. Why the military needs AI that can explain itself, and what happens when neural networks meet rules, logic, and human judgment.",
  },
];
