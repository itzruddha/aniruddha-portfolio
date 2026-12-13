import type { Metadata } from "next";
import { PageIntro, NextConversation } from "@/components/page-intro";
import { WorkExplorer } from "@/components/work-explorer";
export const metadata: Metadata = { title: "Selected work — Aniruddha Mandal", description: "Explore six selected projects across AI, business websites and e-commerce, plus public code experiments." };
export default function WorkPage() {
  return <main id="main" className="page-shell inner-page"><PageIntro number="01 / Work" title="Ideas into" accent="applications." description="A closer look at the products I’m building and the experiments that keep me curious." /><WorkExplorer /><NextConversation /></main>;
}
