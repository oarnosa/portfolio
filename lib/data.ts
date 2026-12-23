import type { Role } from "@/lib/types";

export const site = {
  name: "Orlando Arnosa",
  jobTitle: "Solutions Architect",
  url: "https://orlandoarnosa.com",
  description:
    "Orlando Arnosa is a solutions architect and hands-on engineer. For 8+ years he has connected ERPs, CRMs, storefronts and warehouses, both digital and physical.",
  paper: "#fcfcf9",
};

export const links = {
  linkedin: "https://www.linkedin.com/in/oarnosa/",
  github: "https://github.com/oarnosa",
  resume: "/orlando-arnosa-resume.pdf",
  email: "mailto:oarnosa@gmail.com",
};

export const degree = {
  year: "2018",
  name: "B.S. in Computer Science",
  school: "Florida International University",
};

export const roles: Role[] = [
  {
    id: "raftrx",
    tier: "now",
    title: "Solutions Architect",
    employer: "RAFTRx",
    type: "Contract",
    years: "2026 - Present",
    paragraphs: [
      "I designed and built a 40M+ row Azure SQL warehouse as the only engineer.",
      "I built an MCP server that connects Claude to the warehouse. Executives sign in with Microsoft and query live company data.",
      "I shipped 30+ production releases in 5\u00a0months with agentic AI development.",
      "I delivered 6 projects directly with the client's CIO and finance leaders. I wrote the proposals and set the scope and pricing.",
    ],
  },
  {
    id: "artivo",
    tier: "now",
    title: "Tech Lead",
    employer: "Artivo Surfaces",
    type: "Full-time",
    years: "2026 - Present",
    paragraphs: [
      "I own the integration architecture for 18+ storefronts and 3 ERPs. I designed the Boomi iPaaS layer to replace the point-to-point integrations between them.",
      "One of those stores processes $64M a year in payments.",
      "I lead an in-house and offshore team of 12 that launched 8 storefronts.",
      "I architected the C#/.NET middleware and REST APIs that sync pricing and inventory for 250K+ SKUs across 10+ platforms.",
    ],
  },
  {
    id: "artivo-developer",
    tier: "senior",
    title: "Senior Full Stack Developer",
    employer: "Artivo Surfaces",
    type: "Full-time",
    years: "2025 - 2026",
    paragraphs: [
      "I integrated Salsify PIM and HubSpot with the ERPs and storefronts. Content for 20K SKUs syncs in real time.",
      "I eliminated manual entry errors with a .NET integration that sends hundreds of ERP orders a day to 2\u00a0warehouse lifts.",
    ],
  },
  {
    id: "michigan",
    tier: "senior",
    title: "Senior Full Stack Developer",
    employer: "State of Michigan (MDHHS)",
    via: "Palladian Partners / Altarum",
    type: "Contract",
    years: "2025 - 2026",
    paragraphs: [
      "I led frontend engineering on a 12-month program that replaced paper certification for 4,000+ behavioral health professionals.",
      "I architected the Next.js frontend for headless Drupal on OpenShift. It met the contracted 99.99% uptime and sub-200 ms TTFB.",
      "I integrated state single sign-on with field-level permissions for 3 user tiers.",
    ],
  },
  {
    id: "mosaic-senior",
    tier: "senior",
    title: "Senior Full Stack Developer",
    employer: "Mosaic Companies",
    type: "Full-time",
    years: "2024 - 2025",
    paragraphs: [
      "I led ERP integrations for 100K+ SKUs across Amazon, eBay and Wayfair.",
      "I owned development and performance for 12+ ecommerce and marketing sites with 420K+ unique visits a month.",
    ],
  },
  {
    id: "mosaic",
    tier: "mid",
    title: "Full Stack Developer",
    employer: "Mosaic Companies",
    type: "Full-time",
    years: "2023 - 2024",
    paragraphs: [
      "I built a pre-order app that brought in $250K+ in revenue in its first quarter.",
      "I built the ERP and marketplace integrations that synced product, pricing and inventory.",
    ],
  },
  {
    id: "southeast",
    tier: "mid",
    title: "Full Stack Developer",
    employer: "Surfaces Southeast",
    type: "Full-time",
    years: "2021 - 2023",
    paragraphs: [
      "I built RFID and QR inventory tracking for 50+ locations.",
      "I built an installable offline app that sales teams used to present products to Lowe's and Floor & Decor.",
    ],
  },
  {
    id: "magaya",
    tier: "first",
    title: "Software Implementation Engineer",
    employer: "Magaya Corporation",
    type: "Full-time",
    years: "2020 - 2021",
    paragraphs: [
      "I led logistics SaaS rollouts from requirements through go-live.",
    ],
  },
  {
    id: "magaya-support",
    tier: "first",
    title: "Software Support Engineer",
    employer: "Magaya Corporation",
    type: "Full-time",
    years: "2018 - 2020",
    paragraphs: [
      "I supported Magaya's freight, inventory and customer modules. It's\u00a0where it all started.",
    ],
  },
];
