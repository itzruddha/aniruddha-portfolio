import type { Metadata } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/space-grotesk";
import "./globals.css";
import "./multipage.css";
import { SiteNavigation } from "@/components/site-navigation";
import { SiteFooter } from "@/components/site-footer";
import { PageMotion } from "@/components/motion";

export const metadata: Metadata = {
  title: "Aniruddha Mandal — Full-stack & AI Developer",
  description: "Six years of building useful web applications. Explore Aniruddha Mandal’s work, expertise in Next.js, Python, Laravel and AI, and journey in software development.",
  icons: { icon: { url: "/images/expertise-orbit.png", type: "image/png" } },
  openGraph: { title: "Aniruddha Mandal — Software & AI", description: "Full-stack developer. AI application builder. Based in Kolkata.", type: "website" },
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><a className="skip-link" href="#main">Skip to content</a><SiteNavigation />{children}<SiteFooter /><PageMotion /></body></html>;
}

