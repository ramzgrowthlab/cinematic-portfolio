/**
 * Case studies. Each one gets a full-screen panel on the home page and its own
 * page at /work/<slug>. Pick the visual that fits, or use "screenshot" for a
 * real image. If a visual shows invented data, say so in the caption.
 */

export type CaseVisual =
  | { kind: "journey"; title: string; note: string; steps: { label: string; day: string }[]; goal: { label: string; day: string }; models: { name: string; split: number[] }[] }
  | { kind: "matrix"; title: string; note: string; columns: string[]; rows: { name: string; cells: ("ok" | "warn" | "gap")[] }[]; footer: string }
  | { kind: "ranking"; title: string; note: string; input: string; output: string; badge: string; items: { term: string; tag: string; score: number; win?: boolean }[] }
  | { kind: "screenshot"; src: string; address: string };

export type CaseStudy = {
  slug: string;
  title: string;
  shortTitle: string;
  kicker: string;
  badge?: string;
  problem: string;
  did: string;
  summary: string;
  /** What the visual shows, for people who cannot see it. */
  alt: string;
  caption: string;
  visual: CaseVisual;
  context: string[];
  built: string[];
  approach: { heading: string; text: string };
  outcome: string[];
  stack: string[];
  link?: { href: string; label: string };
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "harbour",
    title: "Harbour: a booking journey people finish",
    shortTitle: "Harbour",
    kicker: "Example project",
    badge: "Example",
    problem: "Start with the problem, in one sentence the reader has felt themselves.",
    did: "Then say what you did about it. Save the details for the case study page.",
    summary: "Two or three sentences that explain the whole project to someone who will not read further.",
    alt: "Example customer journey with four steps and a completed booking, above three ways of sharing the credit between the steps",
    caption: "Example journey with fictional data.",
    visual: {
      kind: "journey",
      title: "Journey explorer",
      note: "Fictional data",
      steps: [{ label: "Search", day: "Day 1" }, { label: "Newsletter", day: "Day 6" }, { label: "Open day", day: "Day 15" }, { label: "Reminder", day: "Day 22" }],
      goal: { label: "Booking", day: "Day 24" },
      models: [{ name: "First step", split: [100, 0, 0, 0] }, { name: "Last step", split: [0, 0, 0, 100] }, { name: "Shared", split: [25, 25, 25, 25] }],
    },
    context: ["Describe the situation before you arrived. What was slow, confusing or missing?", "Add who it affected. A real person with a real task is easier to care about than a metric."],
    built: ["The first thing you made, and why it came first.", "The part that was harder than it looked.", "The decision you would defend in an interview."],
    approach: { heading: "What was different", text: "Use this block for the idea that made the project yours: a method, a constraint, or a trade-off you chose on purpose." },
    outcome: ["What changed, in words your old team would agree with.", "Only use numbers you can explain."],
    stack: ["Figma", "User interviews", "Prototyping", "React"],
  },
  {
    slug: "tidewatch",
    title: "Tidewatch: every service at a glance",
    shortTitle: "Tidewatch",
    kicker: "Example project",
    badge: "Example",
    problem: "Problems were spread over four dashboards, so nobody saw the pattern.",
    did: "One grid that shows what is healthy, what needs a look, and what is missing.",
    summary: "A second example, using the grid visual. The cells flip into place while people scroll.",
    alt: "Example status grid for three regions and four services, with healthy, review and gap markers",
    caption: "Example grid with fictional data.",
    visual: {
      kind: "matrix",
      title: "Service status",
      note: "Fictional data",
      columns: ["Search", "Checkout", "Support", "Billing"],
      rows: [{ name: "North", cells: ["ok", "warn", "ok", "gap"] }, { name: "South", cells: ["ok", "ok", "gap", "warn"] }, { name: "West", cells: ["warn", "ok", "gap", "ok"] }],
      footer: "3 drafts ready for review",
    },
    context: ["The words, columns and cells for this visual are in content/case-studies.ts."],
    built: ["A grid with a symbol in every cell, so colour is never the only signal.", "A short legend.", "One clear next step in the footer."],
    approach: { heading: "What was different", text: "Every state has a shape as well as a colour, which keeps it readable for people who see colours differently." },
    outcome: ["Say what people could do afterwards that they could not do before."],
    stack: ["Information design", "Accessibility", "TypeScript"],
  },
  {
    slug: "fieldbook",
    title: "Fieldbook: from notes to a ranked plan",
    shortTitle: "Fieldbook",
    kicker: "Example project",
    badge: "Example",
    problem: "Weeks of research ended up in a document nobody opened.",
    did: "A tool that turns interview notes into a short, ranked list the team can act on.",
    summary: "A third example, using the ranked list visual.",
    alt: "Example ranked list of five findings, with a tag and a score bar for each and two marked as quick wins",
    caption: "Example ranking with fictional findings.",
    visual: {
      kind: "ranking",
      title: "Fieldbook",
      note: "Fictional data",
      input: "Interview notes",
      output: "Ranked findings",
      badge: "Quick win",
      items: [
        { term: "Rename the main button", tag: "Copy", score: 92, win: true },
        { term: "Show the price earlier", tag: "Flow", score: 86, win: true },
        { term: "Save progress by default", tag: "Build", score: 77 },
        { term: "Shorten the sign-up form", tag: "Flow", score: 69 },
        { term: "Add a comparison page", tag: "Content", score: 58 },
      ],
    },
    context: ["Say what the team did before, and what it cost them."],
    built: ["What goes in.", "What comes out.", "How people check that it is right."],
    approach: { heading: "What was different", text: "Every finding links back to the note it came from, so people can question it." },
    outcome: ["Describe the first decision the team made with it."],
    stack: ["Research", "Next.js", "Writing"],
  },
  {
    slug: "this-website",
    title: "This website: an open source portfolio",
    shortTitle: "This website",
    kicker: "Open source",
    problem: "Most portfolio templates look the same after the first screen.",
    did: "A scroll story with a zoom through your name, stacked case studies and a flight through your career.",
    summary: "The fourth example uses a real screenshot. Replace it with a picture of your own live work.",
    alt: "The first screen of this portfolio template, with the name Mira behind a placeholder portrait",
    caption: "The first screen of this template.",
    visual: { kind: "screenshot", src: "/portfolio/work/this-website.webp", address: "example.com" },
    context: ["Portfolios have a few seconds to be remembered, but they still have to be easy to read."],
    built: ["A satellite map with a route that is drawn from your own places.", "A plane that climbs, tilts and lands, and a 3D car if you prefer the road.", "A calm version of every scene for phones and for people who prefer less motion."],
    approach: { heading: "What was different", text: "The page works without the animation. Motion is added on top, only where there is room for it." },
    outcome: ["Free to use, change and share."],
    stack: ["Next.js", "React", "Three.js", "GSAP"],
    link: { href: "https://github.com/ramzgrowthlab/cinematic-portfolio", label: "See the code" },
  },
];

export const getCaseStudy = (slug: string) => caseStudies.find((study) => study.slug === slug);
export const caseNumber = (study: CaseStudy) => String(caseStudies.indexOf(study) + 1).padStart(2, "0");
