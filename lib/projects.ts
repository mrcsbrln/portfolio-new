export type Tech =
  | "Next.js"
  | "TypeScript"
  | "Supabase"
  | "n8n"
  | "Mistral AI"
  | "SQLite"
  | "Tailwind"
  | "Prisma"
  | "Stripe";

export type Project = {
  name: string;
  description: string;
  tags: Tech[];
  github: string;
  live: string;
  image: string;
  // Light interface, dimmed slightly on the dark page
  lightImage?: boolean;
};

export const projects: Project[] = [
  {
    name: "Join",
    description:
      "Kanban-based issue tracker with email-to-ticket automation. Send an email and n8n with Mistral AI automatically creates a ticket on the board.",
    tags: ["Next.js", "TypeScript", "Supabase", "n8n", "Mistral AI"],
    github: "https://github.com/mrcsbrln/join-issue-collector",
    live: "https://join.marcus-hartmann.net/",
    image: "/images/projects/join.webp",
    lightImage: true,
  },
  {
    name: "Printforge",
    description:
      "A mock web platform designed for browsing, filtering, and sharing 3D printing STL models based on NextJS, Tailwind and better-sqlite3.",
    tags: ["Next.js", "TypeScript", "SQLite", "Tailwind"],
    github: "https://github.com/mrcsbrln/printforge",
    live: "https://printforge.marcus-hartmann.net/",
    image: "/images/projects/printforge.png",
    lightImage: true,
  },
  {
    name: "E-Commerce",
    description:
      "Fullstack e-commerce application with Stripe checkout, built with Next.js, TypeScript and Prisma ORM.",
    tags: ["Next.js", "TypeScript", "Prisma", "Stripe"],
    github: "https://github.com/mrcsbrln/next-ecommerce",
    live: "https://next-ecommerce.marcus-hartmann.net/",
    image: "/images/projects/ecommerce.png",
  },
  {
    name: "CoinPulse",
    description:
      "A cryptocurrency dashboard built with NextJS, Typescript, Tradingview, Shadcn UI and coingecko demo API.",
    tags: ["Next.js", "TypeScript"],
    github: "https://github.com/mrcsbrln/coinpulse",
    live: "https://coinpulse.marcus-hartmann.net/",
    image: "/images/projects/coinpulse.png",
  },
];
