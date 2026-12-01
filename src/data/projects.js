export const PAGE_SIZE = 6;
export const FILTERS = ["All", "Website Design", "Mobile App Design", "Game Design", "Branding"];

/**
 * productType (for future edits):
 * - "saas" or "both" → list under Website Design + Mobile App Design
 * - "website" → Website Design only
 * - "app" → Mobile App Design only
 * - omit and set `categories` manually for Game Design / Branding / custom mixes
 */
export function getProjectCategories(project) {
  if (Array.isArray(project.categories) && project.categories.length > 0) {
    return project.categories;
  }

  if (project.productType === "saas" || project.productType === "both") {
    return ["Website Design", "Mobile App Design"];
  }
  if (project.productType === "website") return ["Website Design"];
  if (project.productType === "app") return ["Mobile App Design"];

  if (project.category) return [project.category];
  return [];
}

export function projectMatchesFilter(project, filter) {
  if (filter === "All") return true;
  return getProjectCategories(project).includes(filter);
}

export function getProjectByPath(path) {
  return PROJECTS.find((project) => project.links?.caseStudy === path) || null;
}

export function getProjectBadge(project, activeFilter = "All") {
  const categories = getProjectCategories(project);
  if (activeFilter !== "All" && categories.includes(activeFilter)) {
    return activeFilter;
  }
  if (categories.length <= 1) return categories[0] || "";
  return categories.map((name) => name.replace(" Design", "")).join(" · ");
}

export const PROJECTS = [
  {
    id: 9,
    title: "Auto Plaza",
    subtitle: "Website Design",
    description: "E-commerce · AutoPlaza.ch",
    productType: "website",
    categories: ["Website Design"],
    image: "/images/autoplaza.jpg",
    summary:
      "A vehicle marketplace for Switzerland, designed as a website where people search, compare, and list cars.",
    overview:
      "The work covers the path from the homepage into a result: choose a vehicle type, filter by brand and model, then browse what is available. The same product exists as a live site and as design files.",
    highlights: [
      {
        title: "Website",
        text: "A marketplace website for buying and selling vehicles.",
      },
      {
        title: "Search",
        text: "Cars, trucks, boats, commercial vehicles, campers, and motorcycles, with brand, model, and advanced search.",
      },
      {
        title: "Live product",
        text: "The shipped site is autoplaza.ch. The Figma file and Behance case study sit beside it.",
      },
    ],
    links: {
      website: "https://autoplaza.ch/",
      figma:
        "https://www.figma.com/design/d3IXu2O4xcRKYab6CAlWBB/maaholi-car-selling-website-app?node-id=0-1&t=n5ZIxY3RK4YFYIiK-1",
      behance: "https://www.behance.net/gallery/256234413/Luggage-Tracking-Appfor-travelers",
      caseStudy: "/projects/auto-plaza",
    },
  },
  {
    id: 3,
    title: "Dokter For You",
    subtitle: "SaaS · Website / App",
    description: "Health & Medical platform",
    productType: "saas",
    categories: ["Website Design", "Mobile App Design"],
    image: "/images/dokter.jpg",
    summary: "A health and medical platform designed as a website and an app.",
    overview:
      "The product covers care on both web and mobile. The live site, Figma file, and Behance case study are linked on this page.",
    highlights: [
      { title: "Website and app", text: "One healthcare product across a website and a mobile app." },
      { title: "Platform", text: "A health and medical platform for patients and the care around them." },
      { title: "Files", text: "Open the live site, the Figma file, or the Behance case study." },
    ],
    links: {
      figma:
        "https://www.figma.com/design/UWOebS5VoH1SANwcA4E5jJ/Healthcare-Platform-Website?node-id=0-1&t=j31GsDVMnBtL7mMW-1",
      behance:
        "https://www.behance.net/gallery/239235413/Dokter-For-You-Health-care-(website-app)-project",
      website: "https://www.dokterforyou.com/en",
      caseStudy: "/projects/dokter-for-you",
    },
  },
  {
    id: 1,
    title: "Luggage Tracking App for travelers",
    subtitle: "MVP / SaaS · Mobile App",
    description: "Trkli — tracking device app",
    productType: "app",
    categories: ["Mobile App Design"],
    image: "/images/trkli.jpg",
    summary: "Trkli is a mobile app for travelers who want to track their luggage.",
    overview:
      "The design is a mobile MVP for a tracking device. The App Store listing, Figma file, and Behance case study are linked on this page.",
    highlights: [
      { title: "Mobile app", text: "An MVP for tracking luggage while traveling." },
      { title: "Product", text: "Trkli, a tracking-device app." },
      { title: "Files", text: "Open the app listing, the Figma file, or the Behance case study." },
    ],
    links: {
      figma:
        "https://www.figma.com/design/ujb90RccE3ypavkWbp5Lz3/Luggage-Tracking-App?node-id=0-1&t=crt7wZWSUXmtOGim-1",
      behance: "https://www.behance.net/gallery/256234413/Luggage-Tracking-Appfor-travelers",
      app: "https://apps.apple.com/il/app/trkli/id6749178737",
      caseStudy: "/projects/luggage-tracking",
    },
  },
  {
    id: 2,
    title: "Freewater RPG Game",
    subtitle: "UX/UI Case Study",
    description: "RPG mobile game",
    categories: ["Game Design"],
    image: "/images/freewater.jpg",
    summary: "A UX/UI case study for Freewater, an RPG mobile game.",
    overview: "The work is a game interface case study. The Figma file and Behance case study are linked on this page.",
    highlights: [
      { title: "Game", text: "An RPG designed for mobile." },
      { title: "Case study", text: "Interface design for the game, documented as a UX/UI case study." },
      { title: "Files", text: "Open the Figma file or the Behance case study." },
    ],
    links: {
      figma:
        "https://www.figma.com/design/UrACttMBiq4PCiMspElTty/Learning-Renaissance-vr-mobile-game?node-id=0-1&t=MBi3FBGfAblDEWFL-1",
      behance: "https://www.behance.net/gallery/257345143/Freewater-RPG-Game-Case-Study",
      caseStudy: "/projects/freewater",
    },
  },
  {
    id: 4,
    title: "CareerMate AI",
    subtitle: "Smart Career Companion",
    description: "UI/UX Case Study",
    productType: "website",
    categories: ["Website Design"],
    image: "/images/careermate.png",
    imagePosition: "object-top",
    summary: "CareerMate AI is a smart career companion, presented as a UI/UX case study.",
    overview: "The page shows the project cover and the Behance case study for the career companion.",
    highlights: [
      { title: "Product", text: "A companion for career decisions and next steps." },
      { title: "Case study", text: "A UI/UX case study of the product." },
      { title: "Behance", text: "The full case study is published on Behance." },
    ],
    links: {
      behance:
        "https://www.behance.net/gallery/243778937/CareerMate-AI-Smart-Career-Companion-UIUX-Case-Study",
      caseStudy: "/projects/careermate-ai",
    },
  },
  {
    id: 5,
    title: "CareBox",
    subtitle: "Give New Life to Unused Essentials",
    description: "A Social Impact UX Case Study",
    productType: "app",
    categories: ["Mobile App Design"],
    image: "/images/carebox.png",
    summary: "CareBox is a social-impact app for giving unused essentials a new life.",
    overview: "The page shows the project cover and the Behance case study.",
    highlights: [
      { title: "App", text: "A mobile concept for passing on unused essentials." },
      { title: "Impact", text: "A social-impact UX case study." },
      { title: "Behance", text: "The full case study is published on Behance." },
    ],
    links: {
      behance:
        "https://www.behance.net/gallery/229055999/CareBox-Give-New-Life-to-Unused-Essentials",
      caseStudy: "/projects/carebox",
    },
  },
  {
    id: 6,
    title: "Dragon Quest",
    subtitle: "Fantasy RPG",
    description: "Epic Adventure Gaming Experience",
    categories: ["Game Design"],
    image: "/images/carebox.png",
    summary: "A fantasy RPG game design.",
    overview: "The Figma file and Behance case study are linked on this page.",
    links: {
      figma: "https://figma.com/dragonquest",
      behance: "https://behance.net/dragonquest",
      caseStudy: "/projects/dragon-quest",
    },
  },
  {
    id: 7,
    title: "Dragon Quest",
    subtitle: "Fantasy RPG",
    description: "Epic Adventure Gaming Experience",
    categories: ["Game Design"],
    image: "/images/carebox.png",
    summary: "A fantasy RPG game design.",
    overview: "The Figma file and Behance case study are linked on this page.",
    links: {
      figma: "https://figma.com/dragonquest",
      behance: "https://behance.net/dragonquest",
      caseStudy: "/projects/dragon-quest-2",
    },
  },
];
