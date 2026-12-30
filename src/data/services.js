export const SERVICES = [
  {
    title: "Product Designing",
    slug: "product-designing",
    description: "Shaping ideas into clear, usable products",
    icon: "product",
    perspective: {
      paragraphs: [
        "To me, product design is the work of deciding what deserves to exist. Before any screen, I want to know who the product is for, what they are trying to get done, and what gets in their way today. If that part is fuzzy, no amount of polish will save the result.",
        "I see a good product as a set of honest choices. It does a few things very well instead of many things halfway. My job is to find those few things, shape the path around them, and keep the team from adding what nobody asked for.",
        "I measure success by what people can do, not by how the design looks in a presentation. When someone opens the product for the first time and reaches their goal without help, that is the moment the design worked.",
      ],
    },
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
    title: "UX/UI Engineering",
    slug: "ux-ui-design",
    description: "Designing interfaces and building them into working screens",
    icon: "ux",
    perspective: {
      paragraphs: [
        "UX/UI engineering is where design meets the working product. I plan the experience, design the interface, and then help turn it into screens people can open, click, and use. The design does not stop at a picture, and the build does not lose the idea behind it.",
        "I design with the build in mind from the first wireframe. Spacing, color, and type become reusable styles. Buttons, forms, and cards become components with clear states. That keeps the product consistent and makes each new screen faster to add.",
        "I also care about what happens between the perfect screens: the slow load, the empty list, the error, the small phone. A layout can look right in a design file and still fail in a browser, so I check it where people will really use it.",
      ],
    },
    includes: [
      {
        title: "UX structure",
        text: "User flows and wireframes that settle what each screen has to do before it is styled.",
      },
      {
        title: "UI and design system",
        text: "Colors, type, spacing, and reusable components, with their states, kept in one place.",
      },
      {
        title: "Front-end build",
        text: "Approved designs turned into responsive, working screens with the help of AI coding tools.",
      },
      {
        title: "Testing and polish",
        text: "Layout, interactions, and readability checked on phone and desktop, then corrected.",
      },
    ],
    process: [
      { title: "Understand", text: "The user, the task, and the limits of the product and platform." },
      { title: "Design", text: "Flows, wireframes, and the interface built from reusable components." },
      { title: "Build", text: "Responsive screens in code, matched against the design." },
      { title: "Refine", text: "States, interactions, and layout tested and corrected." },
    ],
    deliverables: [
      "User flows and wireframes",
      "High-fidelity UI",
      "Design system and components",
      "Clickable prototype",
      "Responsive front-end screens",
      "Preview link and handoff notes",
    ],
    tools: ["Figma", "Framer", "Miro", "Cursor", "Claude"],
  },
  {
    title: "Graphic Design",
    slug: "graphic-design",
    description: "Crafting stunning visual identities and brand assets",
    icon: "graphic",
    perspective: {
      paragraphs: [
        "For me, graphic design is how a brand speaks before anyone reads a word. Shape, color, and type set the tone in a second, so I treat every visual choice as part of the message, not decoration on top of it.",
        "I believe a strong identity is a system, not a single logo. It should feel the same on a website, a social post, a slide, or a printed page. When the pieces share one voice, people start to recognize the brand without seeing its name.",
        "I keep my graphic work simple and intentional. A design that tries to say everything says nothing. I would rather find the one idea that fits the brand and carry it with confidence across every asset.",
      ],
    },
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
    perspective: {
      paragraphs: [
        "I see AI as the fastest bridge between a design and a real product. As a designer, I no longer have to stop at a picture of an idea. With the right tools, I can turn it into something people can open, click, and use, and learn from it much sooner.",
        "But I believe the tools only work when taste and judgment lead them. AI can write code and suggest layouts in seconds, yet it does not know what the user needs or what the brand should feel like. That part is still the designer's job, and I check and refine everything it produces.",
        "For me, vibe coding is not about cutting corners. It is about spending less time on repetition and more time on the decisions that matter, so a product can be tested with real people while the idea is still fresh.",
      ],
    },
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
    perspective: {
      paragraphs: [
        "To me, product management is about keeping everyone pointed at the same outcome. Designers, developers, and stakeholders all bring good ideas, but a product can only hold so many at once. My role is to decide, clearly and early, what matters most right now.",
        "I believe saying no is one of the most useful things a product person does. Every feature has a cost in time, focus, and complexity. A focused first version that ships and teaches you something is worth more than a perfect plan that never leaves the meeting room.",
        "Because I come from design, I manage with the user in mind. A roadmap is only useful if it leads to a product people actually want to use, so I keep checking the plan against real needs and adjust when it drifts.",
      ],
    },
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
