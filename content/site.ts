/**
 * Everything visitors read lives in this folder. Start here, then edit
 * case-studies.ts. You do not need to touch the components to make it yours.
 */

export const site = {
  /** Your final address, with no slash at the end. Used for search engines and share links. */
  url: "https://example.com",
  name: "Mira Halden",
  /** The giant word on the first screen. 3 to 8 letters looks best. */
  heroWord: "MIRA",
  initials: "MH",
  jobTitle: "Product designer",
  city: "Edinburgh, UK",
  email: "hello@example.com",
  /** Full profile links. Set either to "" to hide it everywhere. */
  linkedin: "https://www.linkedin.com/",
  github: "https://github.com/octocat",
  /** Files in the public folder. Set cv to "" to hide the CV buttons. */
  cv: "/portfolio/cv.pdf",
  portrait: "/portfolio/portrait.webp",
  /** "close" for head and shoulders, "full" for a head-to-toe photo. */
  portraitCrop: "close" as "close" | "full",
  /** Picture beside "Let's talk". Leave empty to match your plane or car. */
  contactImage: "",

  title: "Mira Halden - Product designer",
  description: "Replace this with one or two sentences for search results: what you do, who for, and where you are based.",

  status: "Open to the right role",
  headline: "Product designer turning complicated tools into calm ones.",
  intro: "This is placeholder text. Say what you do in one sentence, and what you want people to do next.",
  railIntro: "One line about you that stays on screen while people scroll. Keep it under 25 words.",
  callToAction: "Discuss a role",
  /** What travels your career map: "plane" (a pilot, flying in arcs) or "car" (3D, on a road). */
  vehicle: "plane" as "plane" | "car",
  /** The car's colour. Any CSS hex colour. The plane is a picture: see the README to make your own. */
  carPaint: "#3f12b4",

  /** Two short claims. Keep each title to one word. They fly into the side rail on scroll. */
  headlines: [
    { id: "craft", title: "Designer", text: "of calm, useful products" },
    { id: "build", title: "Builder", text: "of prototypes that ship" },
  ],
};

/** The welcome screen, once per browser tab: [language code, word]. Leave empty to switch it off. */
export const greetings: [string, string][] = [
  ["en", "Hello"],
  ["fr", "Bonjour"],
  ["it", "Ciao"],
  ["es", "Hola"],
  ["de", "Guten Tag"],
  ["ja", "こんにちは"],
  ["ar", "مرحبا"],
  ["hi", "नमस्ते"],
];

/** Section headings. Two-part headings show the second part in the accent colour. */
export const copy = {
  work: ["Products", "I've designed."],
  workIntro: "Four example projects. Each one starts with a real problem, because that is what people remember.",
  moreWork: "Also built",
  approach: ["How I work", "with new tools."],
  approachIntro: "Use this section for what makes your way of working different.",
  gate: "Nothing ships without a human.",
  career: ["Where I've worked,", "and what I did there."],
  careerIntro: "Five jobs in five cities. Keep scrolling to travel through them in order.",
  careerFinish: "Open to the next challenge",
  skills: ["Design, research and code skills,", "backed by certificates."],
  recommendations: ["What people say", "about working with me."],
  contact: ["Hiring?", "Let's talk."],
  faq: "Quick answers",
} as const;

/** Section ids are used by the scroll scenes, so change the labels, not the ids. */
export const navItems = [
  ["hero", "Home"],
  ["projects", "Case studies"],
  ["approach", "How I work"],
  ["about", "Career"],
  ["skills", "Skills"],
  ["recommendations", "Recommendations"],
  ["contact", "Contact"],
] as const;

export type Milestone = {
  year: string;
  period: string;
  role: string;
  jobTitle: string;
  company: string;
  location: string;
  text: string;
  detail: string;
  /** Where the plane or car stops. Find both numbers by right-clicking a place in any online map. */
  lat: number;
  lon: number;
  /** Plane only, optional: how far the flight TO this stop curves. 0 is straight, 0.22 is the default. */
  bend?: number;
  /** Car only, optional: [lat, lon] points to bend the road through on the way TO this stop. */
  via?: [number, number][];
  /** Optional name on the map, and which side of the stop it sits on. */
  label?: { text: string; side: "left" | "right" | "above" | "below" };
};

/** Oldest first. Between 2 and 8 stops works well. */
export const milestones: Milestone[] = [
  {
    year: "2015",
    period: "2015 - 2017",
    role: "First steps",
    jobTitle: "Junior designer",
    company: "Example Studio",
    location: "Bengaluru, India",
    text: "The short version, visible straight away. One sentence is enough.",
    detail: "The longer version, shown when someone presses Read more. Two or three sentences about what you learned and what changed because you were there.",
    lat: 12.97,
    lon: 77.59,
    label: { text: "Bengaluru", side: "below" },
  },
  {
    year: "2017",
    period: "2017 - 2019",
    role: "Finding the craft",
    jobTitle: "Product designer",
    company: "Example Airline",
    location: "Dubai, UAE",
    text: "The route is drawn through your own stops. You only give it latitude and longitude.",
    detail: "Moving to a new city, a new team or a new subject? This is the place to say why. People remember the reason more than the job title.",
    lat: 25.2,
    lon: 55.27,
    via: [[21.5, 71.5]],
    label: { text: "Dubai", side: "below" },
  },
  {
    year: "2019",
    period: "2019 - 2021",
    role: "Leading the work",
    jobTitle: "Senior product designer",
    company: "Example Bank",
    location: "Istanbul, Türkiye",
    text: "Say what you were responsible for, not only what you did.",
    detail: "Numbers help, as long as they are true and you can explain them in an interview.",
    lat: 41.01,
    lon: 28.98,
    via: [[28.5, 43]],
    label: { text: "Istanbul", side: "below" },
  },
  {
    year: "2021",
    period: "2021 - 2023",
    role: "Building the team",
    jobTitle: "Design lead",
    company: "Example Mobility",
    location: "Berlin, Germany",
    text: "Each stop can be pressed too, so people can jump straight to a job.",
    detail: "On phones, and for anyone who prefers less motion, this whole section becomes a simple list of cards.",
    lat: 52.52,
    lon: 13.4,
    via: [[46.8, 18.5]],
    label: { text: "Berlin", side: "right" },
  },
  {
    year: "2023",
    period: "2023 - now",
    role: "Where I am today",
    jobTitle: "Principal designer",
    company: "Example Energy",
    location: "Edinburgh, UK",
    text: "Finish with today, and with what you would like to do next.",
    detail: "This is usually the first job people ask about, so give it the clearest words.",
    lat: 55.95,
    lon: -3.19,
    via: [[55, 5]],
    label: { text: "Edinburgh", side: "below" },
  },
];

/** Smaller things that do not need a case study. Leave empty to hide the list. */
export const moreWork = [
  { title: "Example side project", outcome: "One line about what it does" },
  { title: "Example talk", outcome: "Where you gave it, and the idea behind it" },
  { title: "Example open source", outcome: "Link it from your GitHub profile" },
];

/** Names that slide past between sections. Decorative, so list them under skills too. */
export const marquee = ["Figma", "TypeScript", "React", "Next.js", "Three.js", "GSAP", "Prototyping", "Research", "Accessibility", "Design systems"];

export const approach = [
  { title: "Start with the problem", text: "Four short rows. Each one lights up as it reaches the middle of the screen." },
  { title: "Prototype early", text: "Use plain verbs. If a row could sit on anyone's website, make it more specific." },
  { title: "Test with real people", text: "Link a row to something people can open.", link: { label: "Example link", href: "#projects" } },
  { title: "Leave it easier to change", text: "The best last row says how you hand work over." },
] as { title: string; text: string; link?: { label: string; href: string } }[];

/** Four steps with one that waits for approval. The third step gets the tick. */
export const gate = [
  { title: "Real input", text: "What you start from." },
  { title: "Draft", text: "What gets made first." },
  { title: "Human review", text: "Who checks it, and how." },
  { title: "Goes live", text: "What it takes to ship." },
];

export const skillDisciplines = [
  { name: "Design", skills: ["Product design", "Interaction design", "Design systems", "Prototyping", "Visual design", "Accessibility", "Information architecture"] },
  { name: "Research", skills: ["User interviews", "Usability testing", "Surveys", "Journey mapping", "Workshops"] },
  { name: "Build", skills: ["TypeScript", "React", "Next.js", "Three.js", "GSAP", "CSS", "Git"] },
  { name: "Teamwork", skills: ["Mentoring", "Facilitation", "Roadmaps", "Hiring", "Writing"] },
];

/** Leave empty to hide the certificates. `mark` is the big text on the card. */
export const certifications = [
  { mark: "EX", title: "Example certificate", issuer: "Example Institute, 2025", url: "https://example.com" },
  { mark: "AC", title: "Example accessibility course", issuer: "Example Academy, 2024", url: "https://example.com" },
  { mark: "UX", title: "Example design diploma", issuer: "Example College, 2023", url: "https://example.com" },
];

export type Testimonial = {
  person: string;
  shortRole: string;
  relationship: string;
  quote: string;
  /** Copy a passage out of the quote exactly. It is picked out in bold and lights up. */
  highlight: string;
  image?: string;
  linkedin?: string;
};

/** Ask people before you publish their words, name or photo. */
export const testimonials: Testimonial[] = [
  {
    person: "Ines Varga",
    shortRole: "Example role, Example Studio",
    relationship: "Managed Mira directly",
    highlight: "Paste the full recommendation here and nothing gets cut.",
    quote: "This is placeholder text, not a real recommendation. Paste the full recommendation here and nothing gets cut. All of them share one screen, so visitors never scroll through a long list of quotes.",
  },
  {
    person: "Tomasz Lindqvist",
    shortRole: "Example role, Example Bank",
    relationship: "Worked on the same team",
    highlight: "pick the one sentence you would like people to remember",
    quote: "This is placeholder text, not a real recommendation. For the bold part, pick the one sentence you would like people to remember, and copy it exactly as it appears in the quote.",
  },
  {
    person: "Adaeze Moreau",
    shortRole: "Example role, Example Mobility",
    relationship: "Mira's client",
    highlight: "The arrow keys work too",
    quote: "This is placeholder text, not a real recommendation. Visitors pick a person to read their words. The arrow keys work too, and screen readers announce the names as tabs. Add a photo with the image field, or leave it out to show initials.",
  },
  {
    person: "Kenji Albrecht",
    shortRole: "Example role, Example Energy",
    relationship: "Reported to Mira",
    highlight: "Two to six people is a good number.",
    quote: "This is placeholder text, not a real recommendation. Two to six people is a good number. A mix of managers, teammates and clients says more than six quotes from the same team.",
  },
];

export const contactFacts = [
  ["Looking for", "The role you want, in plain words"],
  ["Based in", "Your city, and where you would move"],
  ["Working model", "Remote, hybrid or on site"],
  ["Right to work", "Save everyone a phone call"],
  ["Notice period", "How soon you could start"],
] as const;

export const faqs = [
  ["What should I put here?", "The three or four questions recruiters always ask you. Answer them once, here."],
  ["Can I remove this section?", "Yes. Empty the faqs list in content/site.ts and it disappears."],
  ["Is this template free?", "Yes, under the MIT licence. The credits for the map, the car and the font are in THIRD_PARTY.md."],
] as const;
