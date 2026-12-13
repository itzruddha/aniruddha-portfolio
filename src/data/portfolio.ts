export const linkedin = "https://www.linkedin.com/in/aniruddhamandal01/";
export const github = "https://github.com/itzruddha";
export const email = "aniruddhamandal540@gmail.com";
export const resumeUrl = "/resume/Aniruddha-Mandal-Resume.pdf";
export const projects = [
  { id: "relaydesk", number: "01", name: "Relaydesk", category: "AI + HUMAN SUPPORT", description: "Keeping the conversation going. A customer support workspace that brings AI answers and human conversations together.", image: "/images/relaydesk-cover.png", url: "https://multi-chatbot.vercel.app/", features: ["Knowledge base", "Team inbox", "Human handoff"], color: "lime" },
  { id: "glamsheet", number: "02", name: "GlamSheet", category: "BEAUTY BUSINESS PLATFORM", description: "More space for beautiful business. A web platform for the people behind salons, spas and beauty businesses.", image: "/images/glamsheet-cover.png", url: "https://dev.glamsheet.com/", features: ["Beauty businesses", "Bookings", "Business workspace"], color: "lavender" },
] as const;
export const skills = [
  { label: "Interfaces", number: "01", items: ["Next.js", "Vue.js", "JavaScript"] },
  { label: "Backend & APIs", number: "02", items: ["Laravel", "PHP", "Node.js", "Python", "REST APIs", "PHP Frameworks"] },
  { label: "Data", number: "03", items: ["PostgreSQL", "MySQL", "MongoDB", "phpMyAdmin"] },
  { label: "Cloud & systems", number: "04", items: ["AWS EC2", "Ubuntu", "CentOS", "Cloud Applications"] },
  { label: "AI applications", number: "05", items: ["AI-enabled web applications"] },
];

export const projectDetails: Record<string, { overview: string; challenge: string; focus: string[]; category: "AI applications" | "Web platforms" }> = {
  relaydesk: {
    category: "AI applications",
    overview: "Relaydesk brings AI assistance and human support into one conversation. The public workspace introduces knowledge-based answers, a team inbox and a website chat widget.",
    challenge: "Customer conversations need continuity. An automated answer should help a visitor move forward, and a human should be able to join with the context already in place.",
    focus: ["Answers grounded in help content", "A shared inbox for customer conversations", "A clear handoff between AI and a support team", "A widget that brings support into a website"],
  },
  glamsheet: {
    category: "Web platforms",
    overview: "GlamSheet is a web platform for salons, spas and beauty businesses. Its business workspace gives the product a dedicated home for the people behind the beauty business.",
    challenge: "A business application should make day-to-day work easier to understand. Booking-oriented workflows and a clear business entry point are central to this product’s direction.",
    focus: ["A dedicated workspace for beauty businesses", "Booking-oriented product experience", "Business account registration and sign-in", "A clear visual identity for the beauty industry"],
  },
};
export const featuredSkills = ["Next.js", "Python", "PostgreSQL", "AI-enabled web applications"];
export const experience = [
  { company: "Esyacode Software", role: "Junior PHP Developer", dates: "Oct 2020 — Oct 2021", description: "E-commerce, CRM and POS projects with Laravel and Vue.js.", mode: "Remote", current: false },
  { company: "Ebox Technologies", role: "Web Developer", dates: "Oct 2021 — Feb 2022", description: "Building for the web, working remotely from Kolkata.", mode: "Remote", current: false },
  { company: "Fusion TechLab", role: "Web Developer", dates: "Feb 2022 — Dec 2023", description: "Web development across Laravel and Node.js projects.", mode: "Kolkata · On-site", current: false },
  { company: "Cybergys Technologies", role: "Web Developer", dates: "Mar 2024 — Present", description: "Continuing my journey in software development.", mode: "Kolkata · On-site", current: true },
];

