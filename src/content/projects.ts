export type ProjectNote = {
  n: number;
  title: string;
  body: string;
  pos?: { x: number; y: number };
};

export type Project = {
  slug: string;
  title: string;
  oneLiner: string;
  insight: string;
  keyNumber?: string;
  problem: string;
  decision: string;
  notes: ProjectNote[];
  liveUrl: string;
  caseStudyUrl: string;
  image: string;
  accentColor?: string;
};

export const projects: Project[] = [
  {
    slug: "tokenscope",
    title: "Tokenscope",
    oneLiner: "TODO",
    insight:
      "On the support-bot sample, 83.3% of a ₹67,276 monthly bill is the model's reply. Trimming the prompt helps, but it is usually not the main lever.",
    keyNumber: "83.3%",
    problem: "TODO",
    decision: "TODO",
    notes: [{ n: 1, title: "TODO", body: "TODO", pos: { x: 20, y: 25 } }],
    liveUrl: "https://tokenscope-murex.vercel.app/",
    caseStudyUrl: "#",
    image: "/projects/tokenscope.jpg",
  },
  {
    slug: "needfire",
    title: "Needfire",
    oneLiner: "TODO",
    insight:
      "A founder won't email a customer because a model said 82. So risk is a rule-based score built from signals she can check, and re-weight herself.",
    keyNumber: "82",
    problem: "TODO",
    decision: "TODO",
    notes: [{ n: 1, title: "TODO", body: "TODO", pos: { x: 65, y: 40 } }],
    liveUrl: "https://needfire.vercel.app/",
    caseStudyUrl: "https://needfire.vercel.app/case-study",
    image: "/projects/needfire.jpg",
  },
  {
    slug: "adsgpt-command-center",
    title: "AdsGPT Command Center",
    oneLiner: "TODO",
    insight: "Flags overspend when a day's spend passes 4× the 90-day high.",
    keyNumber: "4×",
    problem: "TODO",
    decision: "TODO",
    notes: [{ n: 1, title: "TODO", body: "TODO", pos: { x: 40, y: 75 } }],
    liveUrl: "https://adsgpt-command-center.vercel.app/",
    caseStudyUrl: "#",
    image: "/projects/adsgpt-command-center.jpg",
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getAdjacentProjects(slug: string): {
  prev: Project | null;
  next: Project | null;
} {
  const index = projects.findIndex((project) => project.slug === slug);
  if (index === -1) {
    return { prev: null, next: null };
  }
  return {
    prev: index > 0 ? projects[index - 1]! : null,
    next: index < projects.length - 1 ? projects[index + 1]! : null,
  };
}