import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Plus, ArrowUpRight, GraduationCap, DownloadSimple } from "@phosphor-icons/react/dist/ssr";
import { PageIntro, NextConversation } from "@/components/page-intro";
import { SkillsExplorer } from "@/components/skills-explorer";
import { experience, resumeUrl } from "@/data/portfolio";
export const metadata: Metadata = { title: "About & experience — Aniruddha Mandal", description: "Six years in software development, from Laravel and Vue.js to full-stack web and AI applications." };
export default function AboutPage() {
  return <main id="main" className="page-shell inner-page">
    <PageIntro number="02 / About" title="A developer." accent="Always curious." description="I’m Aniruddha, a full-stack developer and AI application builder based in Kolkata, India." />
    <section className="about-grid" aria-label="About Aniruddha"><div className="about-portrait"><Image src="/images/portrait-hero.png" alt="Aniruddha Mandal, wearing glasses and a striped shirt" width={1100} height={1430} sizes="(max-width:700px) 90vw, 35vw" /></div><div className="about-story"><p className="eyebrow">Behind the code</p><h2>Useful software.<br />Thoughtful details.</h2><p>My journey started with PHP and Laravel, building e-commerce, CRM and point-of-sale applications. Over six years, I’ve worked with different teams and expanded across frontend interfaces, APIs, data and deployment.</p><p>Today, I’m bringing that foundation into Next.js, Python and AI-enabled applications. I’m interested in the whole experience: what a product needs to do, how its parts fit together, and how it feels to use.</p><div className="about-facts"><div><strong>06</strong><span>Years of experience</span></div><div><strong>04</strong><span>Teams along the way</span></div><div><strong>IN</strong><span>Based in Kolkata</span></div></div><Link className="text-link" href="/resume">View my résumé<ArrowUpRight /></Link></div></section>
    <section className="about-skills" aria-labelledby="skills-title"><div className="section-heading"><div><p className="eyebrow">My toolkit</p><h2 id="skills-title">Across the stack<span className="lime-text">.</span></h2></div></div><SkillsExplorer /></section>
    <section className="experience-section" aria-labelledby="experience-title"><div className="section-heading"><div><p className="eyebrow">The journey / 2020 — now</p><h2 id="experience-title">Built over time<span className="lime-text">.</span></h2></div></div><div className="experience-list">{[...experience].reverse().map((job,index) => <details key={job.company} open={index === 0}><summary><span className="experience-index">0{index+1}</span><div><h3>{job.company}</h3><span>{job.role}</span></div><time>{job.dates}</time><Plus className="expand-icon" /></summary><div className="experience-expanded"><p>{job.description}</p><span>{job.mode} · Full-time</span></div></details>)}</div></section>
    <section className="education-card"><GraduationCap /><div><p className="eyebrow">Education</p><h3>BCA, Computer Science</h3><p>Brainware University · Jun 2017 – Jul 2020 · Grade A+</p></div><a className="text-link" href={resumeUrl} download>Résumé PDF<DownloadSimple /></a></section>
    <NextConversation />
  </main>;
}
