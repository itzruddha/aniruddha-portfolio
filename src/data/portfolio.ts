export const linkedin = "https://www.linkedin.com/in/aniruddhamandal01/";
export const github = "https://github.com/itzruddha";
export const email = "aniruddhamandal540@gmail.com";
export const resumeUrl = "/resume/Aniruddha-Mandal-Resume.pdf";
export const projects = [
  { id: "relaydesk", number: "01", name: "Relaydesk", category: "AI + HUMAN SUPPORT", description: "Keeping the conversation going. A customer support workspace that brings AI answers and human conversations together.", image: "/images/relaydesk-cover.png", url: "https://multi-chatbot.vercel.app/", features: ["Knowledge base", "Team inbox", "Human handoff"], color: "lime" },
  { id: "glamsheet", number: "02", name: "GlamSheet", category: "BEAUTY BUSINESS PLATFORM", description: "More space for beautiful business. A web platform for the people behind salons, spas and beauty businesses.", image: "/images/glamsheet-cover.png", url: "https://dev.glamsheet.com/", features: ["Beauty businesses", "Bookings", "Business workspace"], color: "lavender" },
  { id: "hindustan-planet", number: "03", name: "Hindustan Planet", category: "GLOBAL TRADE & BUSINESS", description: "A business website bringing together import, export, market-entry and professional services.", image: "/images/hindustanplanet-cover.png", url: "https://www.hindustanplanet.com/", features: ["International trade", "Business services", "Market entry"], color: "sand" },
  { id: "quackquack", number: "04", name: "QuackQuack", category: "HOME IMPROVEMENT DISCOVERY", description: "A home-improvement discovery and comparison experience connecting homeowners with local professionals.", image: "/images/quackquack-cover.png", url: "https://quackquack.com/", features: ["Home services", "Project discovery", "Quote requests"], color: "yellow" },
  { id: "bestpicksfor", number: "05", name: "Bestpicksfor", category: "WEBSITE PROJECT", description: "A selected website project from my portfolio. Explore Bestpicksfor through its live website.", image: "/images/bestpicksfor-cover.png", url: "https://bestpicksfor.com/", features: ["Website", "Web experience"], color: "blue" },
  { id: "nicobar", number: "06", name: "Nicobar", category: "LIFESTYLE E-COMMERCE", description: "A modern lifestyle shopping experience for India-rooted clothing, home and gifting collections.", image: "/images/nicobar-cover.png", url: "https://www.nicobar.com/", features: ["Lifestyle retail", "Product discovery", "Online shopping"], color: "sage" },
] as const;
export const skills = [
  { label: "Interfaces", number: "01", items: ["Next.js", "Vue.js", "JavaScript"] },
  { label: "Backend & APIs", number: "02", items: ["Laravel", "PHP", "Node.js", "Python", "REST APIs", "PHP Frameworks"] },
  { label: "Data", number: "03", items: ["PostgreSQL", "MySQL", "MongoDB", "phpMyAdmin"] },
  { label: "Cloud & systems", number: "04", items: ["AWS EC2", "Ubuntu", "CentOS", "Cloud Applications"] },
  { label: "AI applications", number: "05", items: ["AI-enabled web applications"] },
];

export const projectDetails: Record<string, { headline: string; overview: string; challenge: string; focus: string[]; category: string }> = {
  relaydesk: {
    headline: "A conversation that keeps its context.",
    category: "AI applications",
    overview: "Relaydesk brings AI assistance and human support into one conversation. The public workspace introduces knowledge-based answers, a team inbox and a website chat widget.",
    challenge: "Customer conversations need continuity. An automated answer should help a visitor move forward, and a human should be able to join with the context already in place.",
    focus: ["Answers grounded in help content", "A shared inbox for customer conversations", "A clear handoff between AI and a support team", "A widget that brings support into a website"],
  },
  glamsheet: {
    headline: "Behind every beautiful business.",
    category: "Web platforms",
    overview: "GlamSheet is a web platform for salons, spas and beauty businesses. Its business workspace gives the product a dedicated home for the people behind the beauty business.",
    challenge: "A business application should make day-to-day work easier to understand. Booking-oriented workflows and a clear business entry point are central to this product’s direction.",
    focus: ["A dedicated workspace for beauty businesses", "Booking-oriented product experience", "Business account registration and sign-in", "A clear visual identity for the beauty industry"],
  },
  "hindustan-planet": {
    headline: "Business connections, beyond borders.",
    category: "Business websites",
    overview: "Hindustan Planet presents global trade and business services, including import, export and market-entry support. Its public website also introduces IT, marketing and consulting services.",
    challenge: "A business-services website needs to make a broad offering understandable and help visitors find a relevant starting point. This project brings those service areas into one public-facing experience.",
    focus: ["Import and export service discovery", "International business and market-entry information", "IT, marketing and consulting service areas", "A public home for business enquiries"],
  },
  quackquack: {
    headline: "A clearer start for home projects.",
    category: "Business websites",
    overview: "QuackQuack.com is a home-improvement comparison and enquiry website. Homeowners can explore services such as roofing, windows, HVAC and bathroom remodelling, then start a quote request.",
    challenge: "Home-improvement decisions begin with understanding what help is needed. The public experience guides visitors from service discovery to a project enquiry and local-professional comparison.",
    focus: ["Home-improvement service discovery", "Project description and search", "Quote-request entry points", "Local-professional comparison"],
  },
  bestpicksfor: {
    headline: "Another part of my work on the web.",
    category: "Web platforms",
    overview: "Bestpicksfor is a website project included in this portfolio. Use the live link to explore the current website.",
    challenge: "This project is presented as a website reference. Its full project story, implementation details and individual contributions will be added as the case study is developed.",
    focus: ["Public website reference", "Live web experience"],
  },
  nicobar: {
    headline: "A considered digital shopping experience.",
    category: "E-commerce",
    overview: "Nicobar is a modern, India-rooted lifestyle brand. Its online store brings together clothing, home and gifting collections in a product-led shopping experience.",
    challenge: "An online retail experience needs to balance brand expression and useful product discovery. Nicobar’s public site brings together collection browsing, product search, filtering and shopping-bag interactions.",
    focus: ["Lifestyle collection discovery", "Product search and filters", "Product browsing and quick-view entry points", "Shopping-bag experience"],
  },
};
export const featuredSkills = ["Next.js", "Python", "PostgreSQL", "AI-enabled web applications"];
export const experience = [
  { company: "Esyacode Software", role: "Junior PHP Developer", dates: "Oct 2020 — Oct 2021", description: "My first PHP role took me from the storefront to the sales counter. I worked with Laravel and Vue.js on online stores, point-of-sale software and the tools businesses use to manage customer relationships.", mode: "Remote", current: false },
  { company: "Ebox Technologies", role: "Web Developer", dates: "Oct 2021 — Feb 2022", description: "Working remotely from Kolkata, I focused on the data side of web development. MySQL and REST APIs were part of my day-to-day work with the Ebox team.", mode: "Kolkata · Remote", current: false },
  { company: "Fusion TechLab", role: "Web Developer", dates: "Feb 2022 — Dec 2023", description: "At Fusion I moved between two backend ecosystems, PHP with Laravel and JavaScript with Node.js. Across those projects I worked with MySQL for application data and REST APIs for exchanging it.", mode: "Kolkata · On-site", current: false },
  { company: "Cybergys Technologies", role: "Web Developer", dates: "Mar 2024 — Present", description: "I joined Cybergys in March 2024 and work on-site with the web development team in Kolkata. I came to this role with a background in retail software, databases and web APIs.", mode: "Kolkata · On-site", current: true },
];

