import type {
  CaseStudy,
  Education,
  Profile,
  Role,
  Service,
  SideProject,
  ToolkitGroup,
} from "@/types";

export const profile: Profile = {
  name: "Ankit Mangal",
  role: "Senior Frontend Engineer",
  headline: "I build the checkouts and storefronts behind global retail brands.",
  intro:
    "Senior experience engineer at Publicis Sapient, shipping Apple Pay, Shop Pay and gift-card payments for Lululemon. React, Next.js and TypeScript in production since 2021, for Victoria's Secret, H&M, Alo Yoga, Verizon and AI products.",
  careerStart: "2021-07-01",
  availability: "Open to freelance projects and full-time roles",
  location: "Pune, Maharashtra",
  address: { locality: "Pune", region: "Maharashtra", country: "IN" },
  timezone: "IST (UTC+5:30), overlapping with EU mornings and US evenings",
  responseTime: "I reply within two working days.",
  email: "m8ankitmangal@gmail.com",
  github: "https://github.com/ankit-mangal",
  linkedin: "https://www.linkedin.com/in/ankit-0725/",
  resumeUrl:
    "https://drive.google.com/file/d/1KL-bY37JYHDp0YIa7WxepeYgtTn3NBjX/view?usp=drive_link",
};

export const brands = {
  names: ["Lululemon", "Verizon", "Victoria's Secret", "H&M", "Alo Yoga"],
  note: "Retail and telecom brands I've shipped for, through Publicis Sapient and EPAM Systems.",
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "lululemon-checkout-payments",
    title: "Turning Lululemon's shipping page into its biggest Shop Pay entry point",
    client: "Lululemon Athletica, via Publicis Sapient",
    role: "Senior experience engineer, checkout and payments",
    summary:
      "I built an account listener on the checkout shipping page that recognises a Shop Pay email as the customer types it and opens the paysheet on the spot, with Buy Online, Pick Up In Store support. It extends the Shop Pay express checkout I shipped for guests in the US and Canada, alongside Apple Pay for North America and Australia and Givex gift cards with split tender. Every wallet sits behind a hook, adapter and strategy layer over GraphQL, so new providers never touch the checkout flow.",
    outcomes: [
      { value: "+212%", label: "successful Shop Pay orders week over week (3,009 to 9,383)" },
      { value: "+119%", label: "Shop Pay submits week over week (6,027 to 13,216)" },
      { value: "44%", label: "of Shop Pay volume now starts on the shipping page, up from zero" },
    ],
    stack: ["React", "Next.js", "TypeScript", "GraphQL", "Aurus SDK", "Zustand", "TanStack Query", "Jest"],
  },
  {
    slug: "verizon-promotions",
    title: "Promotion frameworks for Verizon's device store",
    client: "Verizon, via Publicis Sapient",
    role: "Frontend engineer",
    summary:
      "Built reusable promotion components for buy-one-get-one offers, trade-in credits, bundles and plan incentives, then used them across landing pages for smartwatches, tablets, laptops and accessories with clear pricing and savings breakdowns.",
    outcomes: [],
    stack: ["React", "Next.js", "TypeScript", "TanStack Query", "Jest"],
  },
  {
    slug: "fashion-storefronts",
    title: "Faster storefronts for global fashion brands",
    client: "Victoria's Secret, H&M and Alo Yoga, via EPAM Systems",
    role: "Frontend engineer",
    summary:
      "Profiled and optimised brand storefronts, shipped features and fixes across fashion, luxury, education and insurance apps, and added Arabic font support for right-to-left markets.",
    outcomes: [
      { value: "30%", label: "faster load times on brand sites" },
      { value: "6+", label: "client-facing apps" },
      { value: "2", label: "major product releases" },
    ],
    stack: ["React", "Next.js", "TypeScript", "Redux", "GraphQL", "Node.js"],
  },
  {
    slug: "heartfocus-portal",
    title: "A health-tech customer portal with Stripe licensing",
    client: "HeartFocus by Deski, via Quoppo Ventures",
    role: "Sole frontend engineer",
    summary:
      "Rebuilt the customer portal in React and Tailwind CSS, integrated Stripe for licence purchases, and tightened form validation for edge cases alongside the backend developer.",
    outcomes: [
      { value: "50%", label: "shorter onboarding for new users" },
      { value: "30%", label: "faster delivery with backend" },
      { value: "25%", label: "fewer user-data issues" },
    ],
    stack: ["React", "TypeScript", "Zustand", "Tailwind CSS", "Stripe"],
  },
];

export const services: Service[] = [
  {
    title: "Checkout and payments",
    description:
      "Apple Pay, Shop Pay, Stripe, gift cards and split payments, with wallet SDKs wired in and every failure path tested.",
  },
  {
    title: "Storefront performance",
    description:
      "Find out why product and checkout pages feel slow, then fix it: Core Web Vitals, bundle size and rendering strategy.",
  },
  {
    title: "Next.js builds and migrations",
    description:
      "Start a product on the App Router, or move an existing React app over without pausing feature work.",
  },
  {
    title: "Design systems and component libraries",
    description:
      "Accessible, translatable components in Tailwind CSS and Radix, so new screens take days rather than weeks.",
  },
  {
    title: "AI features and AI-assisted delivery",
    description:
      "LLM and RAG features in the frontend, and spec-driven workflows that let your team ship faster with AI coding agents.",
  },
  {
    title: "Frontend leadership and reviews",
    description:
      "Code reviews, architecture guidance and sprint process for teams of two to ten developers.",
  },
];

export const topics = [
  "New website or web app",
  "Checkout or payments integration",
  "Storefront performance audit",
  "Next.js migration",
  "Design system or component library",
  "AI feature or LLM integration",
  "Code review or frontend consulting",
  "Contract or team augmentation",
  "Full-time role",
  "Something else",
];

export const roles: Role[] = [
  {
    company: "Publicis Sapient",
    companyUrl: "https://www.linkedin.com/company/publicis-sapient/",
    position: "Senior Experience Engineer, React",
    start: "2025-10",
    period: "Oct 2025 to present",
    location: "Pune, India",
    summary: "Checkout, payments and promotions for Lululemon and Verizon.",
    highlights: [
      "Grew successful Shop Pay orders 211.8% week over week (3,009 to 9,383) by adding a Shop Pay account listener and pickup-in-store support to the checkout shipping page, which went from zero to 44.2% of all Shop Pay submits.",
      "Built Shop Pay express checkout for guests in the US and Canada, taking customers from the paysheet straight to order confirmation without the review step.",
      "Implemented Apple Pay across bag and checkout for North America and Australia, from merchant validation and payment sessions to authorization and failure recovery.",
      "Wrapped the Aurus wallet SDK in a useShopPaySession hook and extended the adapter and strategy layer to keep every provider isolated behind GraphQL.",
      "Delivered Givex gift-card and split-tender flows, including Shop Pay with gift cards in North America and credit cards with gift cards in Australia.",
      "Worked onsite at Lululemon in a four-person team to finish Australian checkout and support pre-launch integration testing.",
      "Held test coverage at 100% against a 95% bar, reviewed pull requests across the team, and used spec-driven development with AI agents to turn requirements into specs and test cases.",
      "Built reusable promotion components and landing pages for Verizon device campaigns, from buy-one-get-one offers to trade-in credits.",
    ],
  },
  {
    company: "Quoppo Ventures",
    companyUrl: "https://www.linkedin.com/company/quoppo/",
    position: "Frontend Developer",
    start: "2024-12",
    period: "Dec 2024 to Aug 2025",
    location: "Pune, India",
    summary: "AI and health-tech products for startup clients.",
    highlights: [
      "Led three developers migrating the Menyala AI copilot from React to Next.js, with server rendering, image optimisation and cleaner routing.",
      "Introduced Agile sprints, regular code reviews and performance profiling.",
      "Sole frontend engineer on the HeartFocus portal and its Stripe integration.",
    ],
  },
  {
    company: "EPAM Systems",
    companyUrl: "https://www.linkedin.com/company/epam-systems/",
    position: "Software Engineer, Frontend",
    start: "2022-02",
    period: "Feb 2022 to Dec 2024",
    location: "Pune, India",
    summary: "Client-facing apps for fashion, luxury, education and insurance.",
    highlights: [
      "Cut load times by up to 30% on Victoria's Secret, H&M and Alo Yoga storefronts.",
      "Added Arabic font support with Base64-embedded fonts for faster rendering.",
      "Contributed to two major releases across six client apps using React, Next.js, Redux and GraphQL.",
    ],
  },
  {
    company: "Capgemini",
    companyUrl: "https://www.linkedin.com/company/capgemini/",
    position: "Analyst",
    start: "2021-07",
    period: "Jul 2021 to Jan 2022",
    location: "Bangalore, India",
    summary: "Four-month programme in JavaScript, React, AWS and cloud architecture.",
    highlights: ["Earned AWS Cloud Practitioner certification with a score of 85%."],
  },
];

export const sideProjects: SideProject[] = [
  {
    name: "Wisepenny",
    description: "Income and expense tracker with charts.",
    stack: ["React", "Redux", "Chart.js"],
    url: "https://wisepenny.netlify.app/",
  },
  {
    name: "Weather App",
    description: "City weather search on the OpenWeatherMap API.",
    stack: ["React", "TypeScript"],
    url: "https://weather-app-sigmadev.vercel.app/",
  },
];

export const toolkit: ToolkitGroup[] = [
  { label: "Languages", items: ["TypeScript", "JavaScript (ES6+)", "HTML5", "CSS3", "SCSS"] },
  {
    label: "Frameworks and UI",
    items: ["React", "Next.js", "Tailwind CSS", "Radix UI", "Material UI", "Server-side rendering"],
  },
  {
    label: "State and data",
    items: ["Zustand", "Redux", "TanStack Query", "GraphQL", "REST APIs"],
  },
  {
    label: "Payments",
    items: ["Apple Pay", "Shop Pay", "Stripe", "Givex gift cards", "Aurus wallet SDK"],
  },
  {
    label: "Testing and quality",
    items: ["Jest", "React Testing Library", "Cypress", "Nightwatch", "Accessibility", "i18n"],
  },
  {
    label: "Architecture",
    items: ["Component architecture", "Hooks", "Adapter and Strategy patterns", "Performance profiling"],
  },
  {
    label: "Tooling and platform",
    items: ["Node.js", "Webpack", "Vite", "Babel", "Docker", "Vercel", "Netlify", "AWS", "Sentry", "Splunk"],
  },
  {
    label: "AI-assisted development",
    items: ["Spec-driven development", "AI-DLC", "AI coding agents", "LLM integration", "RAG", "LangChain"],
  },
];

export const education: Education = {
  degree: "B.Tech, Computer Engineering",
  institution: "Bharati Vidyapeeth Deemed University College of Engineering, Pune",
  period: "2017 to 2021",
  certifications: ["AWS Certified Cloud Practitioner (85%)"],
};

export const formEndpoint = "https://formspree.io/f/mjkrnegj";
