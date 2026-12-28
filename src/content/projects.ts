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
  headerLine?: string;
  insight: string;
  keyNumber?: string;
  problem: string;
  decision: string;
  notes: ProjectNote[];
  liveUrl: string;
  caseStudyUrl: string;
  image: string;
  accentColor?: string;
  kind?: string;
  year?: string;
  role: string;
  timeline: string;
  tools: string[];
  label?: string;
  whatsNext: string[];
};

export const projects: Project[] = [
  {
    slug: "margin",
    title: "Margin",
    oneLiner: "A launch site for a phone designed to be put down.",
    headerLine: "Seven tools. Sold on what it leaves out.",
    insight:
      "Margin One has seven tools and no app store. The page sells that restraint directly, with a whole section on what the phone won't do.",
    keyNumber: "7",
    problem:
      "Phones are built to hold attention. Minimalist phones sell the opposite, but their launch pages usually look like every other gadget launch: dark, glossy and loud, which undercuts the product before you read a word.",
    decision:
      "I built the page to behave like the phone: paper colour instead of black glass, an e-ink refresh on every screen change instead of slick transitions, one honest demo of the real OS, and a screen-time calculator as the only interactive moment. I dropped a scroll-driven manifesto because it felt cheap, and replaced a CSS-drawn phone with real renders.",
    notes: [
      {
        n: 1,
        title: "The lock screen is the hero",
        body: "No app grid, no widgets. The first screen anyone sees is the time and the date in plain type, the same lock screen used on every phone across the page. It tells you what the product is before any copy does.",
        pos: { x: 50, y: 80 },
      },
      {
        n: 2,
        title: "A headline about a habit",
        body: "\"Your life, in the margins.\" sells what changes for you, not a spec. The specs are there, further down in The details, for anyone who wants them.",
        pos: { x: 71, y: 13 },
      },
      {
        n: 3,
        title: "One price, said once",
        body: "Pre-order · $449. No tiers, no subscription, and the same price in the pre-order section, so nobody meets a different number halfway down the page.",
        pos: { x: 85, y: 54 },
      },
    ],
    liveUrl: "https://margin-rho-virid.vercel.app/",
    caseStudyUrl: "#",
    image: "/projects/margin.jpg",
    kind: "Fictional product",
    year: "2026",
    role: "Solo: concept, brand, UX and build",
    timeline: "Dec 2026",
    tools: ["Cursor", "Next.js", "TypeScript", "Tailwind CSS", "GSAP"],
    label: "Margin One is a fictional product. No orders are taken. The lifestyle photo is AI-generated.",
    whatsNext: [
      "Make the OS demo list clickable, so you can jump straight to a tool",
      "A second lifestyle photo, showing the phone left alone",
      "Test whether the screen-time number actually changes how people feel about their phone",
    ],
  },
  {
    slug: "tokenscope",
    title: "Tokenscope",
    oneLiner: "What an LLM prompt costs per month, for people about to ship.",
    headerLine: "The reply, not the prompt, drives most of the bill.",
    insight:
      "On the support-bot sample, 83.3% of a ₹67,276.80 monthly bill is the model's reply. Trimming the prompt helps, but it is usually not the main lever.",
    keyNumber: "83.3%",
    problem:
      "If you ship an LLM feature, the price list is per million tokens, which is hard to feel. A 400-token support prompt looks cheap until you run it 5,000 times a day for a month, and most playgrounds only show a token count or a cost per request.",
    decision:
      "I led with the monthly cost at a set volume, and broke the request into system, examples, user, and reply, instead of stopping at a token count. I left out quality scores and charts I could not honestly stand behind. The product has one job: show what this costs.",
    notes: [
      {
        n: 1,
        title: "The monthly number first",
        body: "The first thing on the screen is ₹67,276.80 a month on GPT-6.2 Sol at 5,000 requests a day, not a token count or a cost per call. A 400-token prompt only becomes a decision once you see it at production volume.",
        pos: { x: 20, y: 18 },
      },
      {
        n: 2,
        title: "The reply drives the bill",
        body: "The Reply card is 400 tokens and 83.3% of the cost: ₹56,064 a month. On this support-bot sample, shortening the system prompt helps less than people expect, because the model's answer is the part that actually dominates the bill.",
        pos: { x: 90, y: 56 },
      },
      {
        n: 3,
        title: "Cutting an example helps",
        body: "\"Cut this example · save ₹2,999/mo\" sits on the few-shot block it would remove, so the saving is tied to something you can see. It is a real cut, and still a fraction of the ₹56,064 tied to the reply, which is why both numbers belong on the same screen.",
        pos: { x: 38, y: 66 },
      },
    ],
    liveUrl: "https://tokenscope-murex.vercel.app/",
    caseStudyUrl: "#",
    image: "/projects/tokenscope.jpg",
    kind: "Self-initiated",
    year: "2026",
    role: "Solo: product, UX and build",
    timeline: "Nov 2026",
    tools: ["Cursor", "Next.js", "TypeScript", "Tailwind CSS"],
    whatsNext: [
      "Pull live model pricing so costs never go stale",
      "Share a comparison as a link, so a team can discuss one setup",
      "Test with a few developers to see if the monthly-cost view changes which model they pick",
    ],
  },
  {
    slug: "needfire",
    title: "Needfire",
    oneLiner: "A Monday brief for SaaS founders with no customer-success hire.",
    headerLine: "A score she can check, and re-weight, herself.",
    insight:
      "A founder will not email a customer because a model said 82. Risk is a rule-based score, built from signals she can check and re-weight herself.",
    keyNumber: "82",
    problem:
      "Most early SaaS founders find out a customer is leaving after the decision is already made. Payments, renewal dates, and support tickets live in different tools, and the platforms that try to join them up are built for customer-success teams they do not have.",
    decision:
      "The obvious alternative was a predicted churn score from a model. I rejected that. A founder will not email a customer because a model said 82 and offered no reason she can check, so Needfire uses a weighted, rule-based score from signals she already understands: a login drop, unused seats, support sentiment, a failed payment, a champion leaving, and a renewal inside 30 days. In Settings she can re-weight those signals and move the Critical and Watch thresholds, and a Who moves panel shows which accounts change tier as she drags.",
    notes: [
      {
        n: 1,
        title: "A brief, not a dashboard",
        body: "The Brief is a few KPIs, three Can't wait cards, and a short at-risk table beside the sidebar. I cut trends, playbooks, and a wall of charts so a founder can name who needs her, and why, before standup.",
        pos: { x: 52, y: 22 },
      },
      {
        n: 2,
        title: "A reason she can check",
        body: "In the sample workspace, Northshore Legal is scored 87 because the champion left, not because a model said so. The same reason sits on the Can't wait card and in the table below, where she can open the account drawer and check the signals behind the number.",
        pos: { x: 40, y: 46 },
      },
      {
        n: 3,
        title: "Drafts she sends herself",
        body: "Each Can't wait card shows a draft preview and Open draft. Needfire writes the message in three tones, and she copies it into her own inbox. A button that sent the mail for her would have been faster, and a trust problem.",
        pos: { x: 36, y: 64 },
      },
    ],
    liveUrl: "https://needfire.vercel.app/",
    caseStudyUrl: "https://needfire.vercel.app/case-study",
    image: "/projects/needfire.jpg",
    kind: "Self-initiated",
    year: "2026",
    role: "Solo: product, UX and build",
    timeline: "Nov 2026",
    tools: ["Cursor", "Next.js", "TypeScript", "Tailwind CSS"],
    label: "Sample workspace. Northshore Legal is fictional data.",
    whatsNext: [
      "Connect live sources, starting with Stripe and Intercom, so the brief is about a real customer book, not a seeded one",
      "A Monday email of the brief, and a record of which drafts were actually sent",
      "Tighten the account drawer so signal history is as easy to scan as the brief",
    ],
  },
  {
    slug: "adsgpt-command-center",
    title: "AdsGPT Command Center",
    oneLiner: "A morning brief for agency leads running 20+ ad accounts.",
    headerLine: "Overspend is a day at 4× the 90-day high.",
    insight:
      "Overspend is flagged when a day's spend passes 4× the 90-day high.",
    keyNumber: "4×",
    problem:
      "Agency leads managing 20+ accounts across Google, Meta, DV360, and Amazon spend Monday piecing together platform tabs and pacing sheets, then still walk into client stand-ups blind. Overspend and tired creatives often show up after the budget is already gone, or after CTR has been sliding for days.",
    decision:
      "Overspend is a rule the lead can check: today's spend is more than 4× the highest daily spend in the last 90 days, not a model score. The brief ranks every client by severity in one table. It does not replace the ad platforms, and it does not apply budget changes on its own. Suggested actions are reviewable, and the last one can be undone.",
    notes: [
      {
        n: 1,
        title: "The 4× overspend line",
        body: "The Overspend alerts card counts accounts whose spend today is more than 4× their highest daily spend in the last 90 days. That is a line the lead can check against Today's spend in the table, instead of trusting a score with no workings.",
        pos: { x: 53, y: 50 },
      },
      {
        n: 2,
        title: "Filter to what needs you",
        body: "The pills show All 20, then Overspend 3, Watch 5, and Healthy 12. A media planner can hide the healthy accounts and only work the ones that broke a rule this morning.",
        pos: { x: 22, y: 65 },
      },
      {
        n: 3,
        title: "Worst accounts rise first",
        body: "BigBasket and Swiggy Instamart sit at the top with Overspend tags and today's spend of ₹5,00,000 and ₹3,10,000. The table is sorted by severity, so the lead starts where the money is breaking, not in alphabetical order across four platforms.",
        pos: { x: 76, y: 85 },
      },
    ],
    liveUrl: "https://adsgpt-command-center.vercel.app/",
    caseStudyUrl: "#",
    image: "/projects/adsgpt-command-center.jpg",
    kind: "Unofficial concept",
    year: "2026",
    role: "Solo: product, UX and build",
    timeline: "Nov 2026",
    tools: ["Cursor", "Next.js", "TypeScript", "Tailwind CSS"],
    label: "Unofficial concept. Not affiliated with AdsGPT or Venxr.",
    whatsNext: [
      "Test the dashboard with a few real advertisers to find which numbers they check first",
      "Add alerts when a campaign starts wasting spend, so nobody has to watch the dashboard",
      "Measure whether the AI suggestions get applied, the real test of whether they help",
    ],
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