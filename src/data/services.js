export const SERVICES = [
  {
    title: "Product Designing",
    slug: "product-designing",
    description: "Shaping ideas into clear, usable products",
    icon: "product",
    summary:
      "I turn a rough idea into a product people can understand, use, and build. The work starts with the problem, not the screen.",
    overview:
      "Product design here means deciding what the product is for, who it serves, and what belongs in the first version. I map the jobs people are trying to get done, cut the scope to what matters, and shape the flows before visual design locks in. The result is a product direction a team can actually follow.",
    includes: [
      {
        title: "Problem framing",
        text: "A clear statement of the user, the job to be done, and the constraint the product has to respect.",
      },
      {
        title: "Flows and structure",
        text: "Task flows, information structure, and the path from first open to the outcome that matters.",
      },
      {
        title: "Scope and priority",
        text: "What ships now, what waits, and why — so the first version stays focused.",
      },
      {
        title: "Product wireframes",
        text: "Low-fidelity screens that show the product working, before time goes into visual polish.",
      },
    ],
    process: [
      { title: "Listen", text: "Goals, users, and the limits of time, team, and technology." },
      { title: "Frame", text: "The problem in one sentence and the outcome the product must deliver." },
      { title: "Shape", text: "Flows, structure, and a wireframe of the core path." },
      { title: "Align", text: "A shared plan the design and build can follow." },
    ],
    deliverables: [
      "Problem and audience brief",
      "User and task flows",
      "Feature priority",
      "Product wireframes",
      "Scope notes for the build",
    ],
    tools: ["Figma", "Miro", "Framer", "Notion", "NotebookLM"],
  },
  {
    title: "UX/UI Design",
    slug: "ux-ui-design",
    description: "Creating intuitive and visually compelling interfaces",
    icon: "ux",
    summary:
      "Interfaces that feel obvious and look considered. Research, structure, and visual design stay in one thread.",
    overview:
      "I design screens people can move through without a guide. That covers how a task is organized, how the interface looks, and how it behaves when someone taps, types, or gets stuck. Prototypes are used to test the path, and the final files are prepared so development can build what was designed.",
    includes: [
      {
        title: "Experience structure",
        text: "Journeys, wireframes, and the states a screen needs: empty, loading, success, and error.",
      },
      {
        title: "Interface design",
        text: "Layout, type, color, and components that match the product and stay consistent across screens.",
      },
      {
        title: "Interactive prototypes",
        text: "Clickable flows for testing a task before it is built.",
      },
      {
        title: "Design handoff",
        text: "Specs, components, and notes so engineering can match the design.",
      },
    ],
    process: [
      { title: "Understand", text: "The task, the user, and where the current experience breaks." },
      { title: "Structure", text: "Wireframes of the path and the decisions on each screen." },
      { title: "Design", text: "Visual UI, components, and the states around the main flow." },
      { title: "Prove", text: "A prototype and a handoff the team can build from." },
    ],
    deliverables: [
      "User flows",
      "Wireframes",
      "High-fidelity UI",
      "Clickable prototype",
      "Component and handoff notes",
    ],
    tools: ["Figma", "Adobe XD", "Framer", "Miro", "Photoshop"],
  },
  {
    title: "Graphic Design",
    slug: "graphic-design",
    description: "Crafting stunning visual identities and brand assets",
    icon: "graphic",
    summary:
      "Visual identity and brand assets that stay recognizable from a logo to a campaign, a deck, or a social post.",
    overview:
      "I design the visual layer around a product or a brand: marks, color, type, and the assets people actually see. The goal is a set of pieces that feel like one voice, whether they show up on a website, a presentation, or a post. Files are delivered in a form that can be reused, not just looked at once.",
    includes: [
      {
        title: "Identity",
        text: "Logo, color, and type choices that can live on a product and on marketing at the same time.",
      },
      {
        title: "Brand assets",
        text: "Social graphics, covers, and campaign visuals built from the same system.",
      },
      {
        title: "Marketing layouts",
        text: "Posters, one-pagers, and presentation slides with a clear hierarchy.",
      },
      {
        title: "Production files",
        text: "Organized source files and exports ready to publish or hand to a printer.",
      },
    ],
    process: [
      { title: "Brief", text: "What the brand has to say, and where the work will be seen." },
      { title: "Direction", text: "A visual route: mood, type, and color, before the final pieces." },
      { title: "Design", text: "The identity and the assets that use it." },
      { title: "Package", text: "Exports, source files, and simple rules for reuse." },
    ],
    deliverables: [
      "Logo and mark variations",
      "Color and type direction",
      "Social and marketing assets",
      "Presentation layouts",
      "Source and export files",
    ],
    tools: ["Illustrator", "Photoshop", "After Effects", "Premiere Pro", "Figma"],
  },
  {
    title: "AI Development",
    slug: "ai-development",
    description: "Building with AI tools and vibe coding",
    icon: "ai",
    summary:
      "Working product surfaces built with AI tools — from a designed idea to something you can open, click, and use.",
    overview:
      "I use AI as part of the build, not as a slide in the deck. With tools like Cursor, Claude, Gemini, NotebookLM, and Lovable, I turn a design into a working interface: pages, flows, and small products that can be tried with real content. The design still leads. The tools speed up the path from a screen to a build.",
    includes: [
      {
        title: "Design to a working build",
        text: "A Figma or product direction implemented as pages people can click through.",
      },
      {
        title: "AI-assisted product work",
        text: "Interfaces, copy structure, and flows shaped with AI and then edited by hand.",
      },
      {
        title: "Prototypes that hold content",
        text: "More than a static mock: screens with real states, navigation, and sample data.",
      },
      {
        title: "Iteration",
        text: "Fast changes when the flow, the copy, or the layout needs another pass.",
      },
    ],
    process: [
      { title: "Start from the design", text: "The product intent and the screens that matter." },
      { title: "Build", text: "A working version with AI tools, checked against the design." },
      { title: "Correct", text: "Layout, states, and content cleaned up by hand." },
      { title: "Hand over", text: "A preview you can use, plus the files behind it." },
    ],
    deliverables: [
      "Working web prototype",
      "Designed pages in code",
      "Core flows and empty states",
      "A preview link",
      "Notes on what is ready to extend",
    ],
    tools: ["Cursor", "Claude", "Gemini", "Lovable AI", "NotebookLM"],
  },
  {
    title: "Product Management",
    slug: "product-management",
    description: "Guiding a product from the problem to a clear plan",
    icon: "office",
    summary:
      "I keep the product pointed at the outcome: what to build, what to leave out, and how the team stays aligned while it ships.",
    overview:
      "Product management here sits next to the design work. I frame the problem, order the work, and keep scope honest so design and build are solving the same thing. That means a clear priority, a plan the team can follow, and decisions written down before they get lost in the next meeting.",
    includes: [
      {
        title: "Problem and outcome",
        text: "Who the product is for, the job it has to do, and the result that counts as success.",
      },
      {
        title: "Priority and scope",
        text: "What ships now, what waits, and the tradeoffs behind that order.",
      },
      {
        title: "Roadmap",
        text: "A simple sequence of releases the team can plan against, not a pile of ideas.",
      },
      {
        title: "Alignment",
        text: "Decisions, notes, and updates so design, build, and stakeholders stay on the same plan.",
      },
    ],
    process: [
      { title: "Frame", text: "The user, the problem, and the outcome in plain language." },
      { title: "Order", text: "A priority the first version can actually hold." },
      { title: "Plan", text: "The roadmap and the scope for the next release." },
      { title: "Steer", text: "Check the work against the plan and adjust when it drifts." },
    ],
    deliverables: [
      "Problem and outcome brief",
      "Prioritized scope",
      "Release roadmap",
      "Decision notes",
      "Stakeholder updates",
    ],
    tools: ["Notion", "Miro", "NotebookLM", "Figma", "Perplexity"],
  },
];

export function getService(slug) {
  return SERVICES.find((service) => service.slug === slug) || null;
}
