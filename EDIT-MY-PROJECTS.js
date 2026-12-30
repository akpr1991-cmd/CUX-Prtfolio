/* ═══════════════════════════════════════════════════════════════
   PORTFOLIO CONTENT REGISTRY
   Everything you'll want to change regularly lives in this one file.
   Edit, save, refresh the page. No other file needs touching.
   ═══════════════════════════════════════════════════════════════ */


/* ───────────────────────────────────────────────────────────────
   0. YOUR LINKS  (used everywhere on the landing page)
   ─────────────────────────────────────────────────────────────── */

window.PROFILE = {
  linkedin: "https://www.linkedin.com/in/ashish-kapoor-18aa5a59/",
  resume: "uploads/Ashish_Kapoor_Resume_2027.pdf",

  // The "Request access" popup opens the visitor's email (Gmail, Outlook,
  // Yahoo or their email app) with a message to this address.
  email: "a.kpr1991@gmail.com",
  // Optional: a form service address, to email requests from the page instead.
  requestUrl: ""
};


/* ───────────────────────────────────────────────────────────────
   1. CASE STUDIES  (the large cards under "The work")
   Add as many as you like. The cards, side list, colors and layout
   adjust by themselves.
     • Add:      copy a block { ... }, paste it, change the text
     • Remove:   delete its block
     • Reorder:  move the block up or down

   Only `title` is required. The rest is optional:
     headline      the big line on the card (default: the title)
     summary       one or two sentences
     facts         label/value pairs for the bottom bar, three fit best
     role, result  one line each, shown under the summary
     picture       a drawing anyone may see, in images/work/
     cover         a photo, used if there is no picture (blurred while locked)
     status        "locked"  needs an access code
                   "open"    anyone can open it
                   "soon"    shows "Coming soon"
     href          the PDF or page the card opens
     passwordHash  SHA-256 of the access code, never the code itself.
                   To change a code, ask Claude for the hash of the new one.
     layout        "center", "left" or "right" (where the picture sits)
     color         any hex color, e.g. "#5ceaff"
     slug          short name for the link; keep it the same once shared
   ─────────────────────────────────────────────────────────────── */

window.CASE_STUDIES = [
  {
    slug: "global-payments",
    title: "Global Payments Network",
    headline: "One place to track product usage and spend",
    picture: "images/work/payments.svg",
    facts: [["Sector", "Financial services"], ["My role", "Led UX"], ["Engagement", "6 months"]],
    org: "Financial services · Payment processing",
    summary: "An internal portal for a global payments company that shows how its products are used and what is spent.",
    tags: ["Product usage", "Dashboards", "Enterprise UX"],
    status: "locked",
    passwordHash: "60b6fddc14d67cf19aeef809e0d6b146dc783f3cc0a2095d4155ec7265750061",
    href: "case-studies/global-payments.pdf",
    cover: "case-studies/global-payments/cover.jpg"
  },
  {
    slug: "vessel-management-portal",
    title: "Vessel Management Portal",
    headline: "One window onto every vessel",
    picture: "images/work/vessel.svg",
    facts: [["Sector", "Maritime"], ["My role", "Senior UX Designer"], ["Result", "4.6/5 client satisfaction"]],
    summary: "Shipowners had to chase five teams to learn how a vessel was doing. One portal now brings it together, and shows each person only the ships that are theirs to see.",
    status: "open",
    href: "case-studies/vessel-management-portal.html",
    cover: "case-studies/vessel-management-portal/cover.jpg"
  },
  {
    slug: "spreadsmart",
    title: "AI-Powered Financial Data Extraction",
    headline: "From manual data entry to automated extraction",
    picture: "images/work/extraction.svg",
    facts: [["Sector", "Lending, credit risk"], ["Product", "Document AI"], ["Focus", "Data entry"]],
    org: "Lending · Credit risk",
    summary: "An AI-powered financial spreading tool that replaces conventional manual data entry processes with automated data extraction to configurable templates.",
    tags: ["Data entry", "Document AI", "Credit"],
    status: "locked",
    passwordHash: "60b6fddc14d67cf19aeef809e0d6b146dc783f3cc0a2095d4155ec7265750061",
    href: "case-studies/spreadsmart.pdf",
    cover: "case-studies/spreadsmart/cover.jpg"
  },
  {
    slug: "conference-solution",
    title: "Conference Solution",
    headline: "Turning medical conference data into insights",
    picture: "images/work/conference.svg",
    facts: [["Sector", "Life sciences"], ["Product", "AI platform"], ["Focus", "Data extraction"]],
    org: "Life sciences · AI platform",
    summary: "AI-enabled platform for extracting data from medical conferences and surfacing insights.",
    tags: ["Data extraction", "Insights", "AI platform"],
    status: "locked",
    passwordHash: "60b6fddc14d67cf19aeef809e0d6b146dc783f3cc0a2095d4155ec7265750061",
    href: "case-studies/conference-solution.pdf",
    cover: "case-studies/conference-solution/cover.jpg"
  },
  {
    slug: "procurement-agents",
    title: "Procurement Solution with AI Agents",
    headline: "Procurement decisions backed by AI agents",
    picture: "images/work/procurement.svg",
    facts: [["Sector", "Procurement"], ["Product", "AI agents"], ["Focus", "Spend intelligence"]],
    summary: "An AI-powered procurement platform that automates sourcing, predicts supply chain risk, and delivers real-time cost intelligence.",
    status: "locked",
    passwordHash: "60b6fddc14d67cf19aeef809e0d6b146dc783f3cc0a2095d4155ec7265750061",
    href: "case-studies/procurement-agents.pdf"
  },
  {
    slug: "credit-risk-platform",
    title: "Credit Risk Platform",
    headline: "Winning users back to a credit risk platform",
    picture: "images/work/credit-risk.svg",
    facts: [["Sector", "Credit risk"], ["My role", "Research and redesign"], ["Result", "~30% more active users"]],
    summary: "I took over a product that was losing users, ran discovery research and redesigned the full flow.",
    status: "soon"
  },
  {
    slug: "financial-services-ethnography",
    title: "Ethnographic Study in Financial Services",
    headline: "Seeing how analysts really work before designing",
    picture: "images/work/ethnography.svg",
    facts: [["Sector", "Financial services"], ["Method", "Ethnography"], ["Participants", "20 analysts across two studies"]],
    summary: "I observed analysts at work in financial services to understand what they really do. It is one of two ethnographic studies I ran. The other was in HR.",
    color: "#a6e05c",
    status: "open",
    href: "case-studies/financial-services-ethnography.html"
  }
];


/* ───────────────────────────────────────────────────────────────
   2. ODDS AND ENDS  (no access code — anyone can open these)
     • image:  images/<name>.jpg
     • href:   extras/<name>.pdf
   ─────────────────────────────────────────────────────────────── */

window.EXTRAS = [
  { caption: "Usage analytics — Global payments",      image: "images/extra-1.jpg", href: "extras/extra-1.pdf" },
  { caption: "Sourcing workflow — Procurement.ai", image: "images/extra-2.jpg", href: "extras/extra-2.pdf" },
  { caption: "Spreading canvas — Spreadsmart",     image: "images/extra-3.jpg", href: "extras/extra-3.pdf" }
];


/* ───────────────────────────────────────────────────────────────
   3. DOMAIN CHIPS  (the pill row in the collection band)
   ─────────────────────────────────────────────────────────────── */

window.DOMAINS = [
  "FinTech",
  "Risk & Quant",
  "Agentic AI",
  "Data Analytics",
  "EdTech",
  "VR",
  "Enterprise Accelerators"
];


/* ───────────────────────────────────────────────────────────────
   4. WELCOME SOUND  (a short chime, played once; the aura glows with it)
   To change it, put your file in the audio/ folder and point this at
   it (mp3 / m4a / wav / ogg all work).
   ─────────────────────────────────────────────────────────────── */

window.INTRO_AUDIO = "audio/welcome.mp3";
