// Everything on your site comes from this file.
// Replace every "TODO" value. Set a field to "" to leave it off the site.
export default {
  name: "Dhruthidhar V",
  headline: ["AI Agent Builder", "Full-Stack Developer"], // the two big lines at the top
  intro: "I'm a Computer Science student at Amrita Vishwa Vidyapeetham, Chennai. I build AI agents that check their work, and the web apps around them.",
  status: "Looking for a developer internship", // "" once you have one
  siteUrl: "", // your live address, e.g. "https://yourname.me"

  // This is published for anyone to read, so choose an address you are happy to share.
  email: "dhruthidhar2@gmail.com",
  github: "https://github.com/Dhruthidhar",
  linkedin: "https://www.linkedin.com/in/dhruthidhar-v",
  resume: "", // put resume.pdf in public/ and set this to "resume.pdf"

  // The black strip under the intro
  strip: ["Python", "TypeScript", "JavaScript", "C", "Node.js", "MCP", "Docker"],

  aboutTitle: "I like software that can prove it's right",
  about: [
    "My recent work is about trusting AI agents with real jobs. One project blocks hijacked agents before they can leak data. Another reconciles tax records and won't save a figure it can't trace back to its source.",
    "I also like going down to the basics, which is why I wrote a URL shortener in plain C with its own web server and hash map.",
  ],
  // Exactly two, shown as overlapping circles. Use numbers you can back up.
  stats: [
    { value: "5,700", label: "attack runs, none succeeded" },
    { value: "14/14", label: "test cases passed" },
  ],
  facts: [
    ["Studying", "Computer Science and Engineering, class of 2029"],
    ["College", "Amrita Vishwa Vidyapeetham, Chennai"],
    ["Interests", "AI agents, security, web apps"],
    ["Looking for", "Developer internship"],
  ],

  // icon: "agent", "web" or "systems". usedIn: project titles from the lists below.
  skillsTitle: "What I work with",
  skills: [
    { icon: "agent", title: "AI agents", text: "Tool-using agents over MCP, with human approval, test sets and defences against prompt injection.", tools: ["Python", "TypeScript", "MCP"], usedIn: ["ZeroTrust AI Broker", "ReconForge"] },
    { icon: "web", title: "Web apps", text: "Servers and interfaces, from Express back ends to front ends in plain JavaScript.", tools: ["Node.js", "Express", "JavaScript", "HTML and CSS"], usedIn: ["ReconForge", "FormFlow", "ClipAI"] },
    { icon: "systems", title: "Systems and tooling", text: "Sockets and data structures in C, plus containers and automated checks.", tools: ["C", "Docker", "GitHub Actions", "Git"], usedIn: ["URL Shortener", "ZeroTrust AI Broker"] },
  ],

  // Large projects. Those with draft: true appear in the preview but never on the live site.
  projects: [
    {
      title: "ZeroTrust AI Broker",
      summary: "A security checkpoint between AI agents and company tools. It tracks where every value came from, and blocks an action when untrusted text chose the target.",
      points: [
        "0 of 5,700 replayed attacks succeeded, across 20 injection styles",
        "No false blocks on 45 normal tasks",
        "Adds about 10 ms to a typical tool call",
      ],
      context: "Built with Team Sentinel for Techfest, IIT Bombay × Zscaler",
      // Opens when a visitor clicks "Full details". Each line is [heading, text].
      details: [
        ["The problem", "An AI agent can be hijacked by text it reads, such as an invoice or a ticket. The broker sits between five company agents and their 26 tools, and checks every call."],
        ["Four outcomes", "Each call is allowed, allowed and logged for review, sent to a person to confirm, or blocked. Every decision comes with a reason in plain language."],
        ["Tracks the source of every value", "It remembers where each account, address and target came from, so rewording an attack doesn't get it through."],
        ["Stops data leaks", "Confidential data is fingerprinted and recognised even when it is Base64, hex or URL encoded."],
        ["Cleans what agents read", "Hidden instructions are removed from tool results, and text written by outsiders is marked as data."],
        ["Tamper-evident audit log", "Records are hash-chained and signed with Ed25519, so edits, deletions and reordering are detected."],
        ["Live controls", "Policy changes apply within a second without a restart. Invalid ones are rejected. A dashboard shows decisions as they happen."],
        ["Testing", "89 broker tests, a live AI model run where 0 of 90 attacks succeeded, and an end-to-end demo that runs on every push. Attacks were scored with the organisers' own checking tool."],
      ],
      stack: ["Python", "MCP", "Docker", "GitHub Actions"],
      code: "https://github.com/Dhruthidhar/zerotrust-ai-broker",
      live: "",
      image: "zerotrust.jpg",
      imageAlt: "Architecture diagram: AI agents on the left, the broker in the middle, company tools on the right",
      color: "lime",
    },
    {
      title: "ReconForge",
      summary: "An agent that does a business's monthly GST credit check. It matches purchases against supplier filings, cites the source row for every figure, and asks before it emails anyone.",
      points: [
        "Passed all 14 cases in its test set, checked by a separate Python program",
        "Amounts are calculated by code, never by the AI model",
        "Ignores instructions hidden in the uploaded files",
      ],
      context: "I built the whole project, for our three-person team in the Forge-a-thon finale",
      details: [
        ["The problem", "Indian businesses can only claim tax credit on invoices their suppliers have filed. Accountants often check this by hand in Excel every month."],
        ["Matching engine", "It compares up to 500 rows per file and sorts every invoice into a category, catching typos, duplicates, invalid tax numbers and mismatched amounts."],
        ["Every figure is traceable", "Each item links to its exact source row. A report is refused if it contains an amount that isn't in the reconciliation."],
        ["People stay in control", "Supplier emails and journal entries wait for approval. In this version both go to a mock outbox and ledger."],
        ["Refuses bad input", "A missing column stops the run with a clear message, and unreadable values are flagged instead of guessed."],
        ["Testing", "14 cases with answers worked out by a separate Python program that shares no code with the agent."],
      ],
      stack: ["TypeScript", "Node.js", "Express", "MCP"],
      code: "https://github.com/Dhruthidhar/reconforge",
      live: "",
      image: "reconforge.jpg",
      imageAlt: "ReconForge title slide describing the GST reconciliation agent",
      color: "blue",
    },
  ],

  // Smaller projects, shown three to a row.
  more: [
    { title: "URL Shortener", summary: "Front end, web server and hash map in one C file, with no libraries. Runs on Linux, macOS and Windows.", stack: ["C", "Sockets"], code: "https://github.com/Dhruthidhar/url-shortener", live: "", image: "shortener.svg", imageAlt: "Diagram of a short code being looked up in a hash map" },
    { title: "FormFlow", summary: "A quiz builder with automatic grading and result charts, all inside a single HTML file.", stack: ["JavaScript", "Chart.js"], code: "https://github.com/Dhruthidhar/FormFlow", live: "", image: "formflow.jpg", imageAlt: "FormFlow sign-in screen" },
    { title: "ClipAI", summary: "A front-end prototype for turning long videos into short clips. The AI processing is simulated.", stack: ["JavaScript", "HTML and CSS"], code: "https://github.com/Dhruthidhar/ClipAi", live: "", image: "clipai.jpg", imageAlt: "ClipAI landing page" },
  ],

  // Newest first.
  events: [
    { when: "Dec 2026", what: "ZeroTrust AI: Securing the Agentic Enterprise", where: "Techfest 2026-27, IIT Bombay × Zscaler", note: "Round 1 entry with Team Sentinel" },
    { when: "Dec 2026", what: "Forge-a-thon", where: "Techfest, built on TrueForge", note: "Reached the finale with Team Domino" },
  ],

  contactTitle: "Have a role or a project in mind?",
};
