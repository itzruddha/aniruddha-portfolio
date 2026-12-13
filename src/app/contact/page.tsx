import type { Metadata } from "next";
import { ArrowUpRight, GithubLogo, LinkedinLogo, EnvelopeSimple, MapPin } from "@phosphor-icons/react/dist/ssr";
import { PageIntro } from "@/components/page-intro";
import { CopyEmail, ContactForm } from "@/components/interactive";
import { email, github, linkedin } from "@/data/portfolio";
export const metadata: Metadata = { title: "Start a conversation — Aniruddha Mandal", description: "Get in touch about a role, a project or a collaboration. Connect with Aniruddha Mandal by email, GitHub or LinkedIn." };
export default function ContactPage() {
  return <main id="main" className="page-shell inner-page"><PageIntro number="04 / Contact" title="Good things start" accent="with a hello." description="Have a role in mind, a product to build, or a problem worth solving? I’d like to hear about it." />
    <div className="contact-page-grid"><aside className="contact-info"><p className="eyebrow">Direct is good, too</p><a className="direct-email" href={`mailto:${email}`}>{email}<ArrowUpRight /></a><CopyEmail compact /><div className="contact-socials"><a href={github} target="_blank" rel="noopener noreferrer"><GithubLogo />GitHub<span>@itzruddha</span><ArrowUpRight /></a><a href={linkedin} target="_blank" rel="noopener noreferrer"><LinkedinLogo />LinkedIn<span>Let’s connect</span><ArrowUpRight /></a><a href={`mailto:${email}`}><EnvelopeSimple />Email<span>Say hello</span><ArrowUpRight /></a></div><div className="contact-location"><MapPin /><div>Kolkata, India<small>India Standard Time · UTC +05:30</small></div></div><p className="contact-footnote">For opportunities, thoughtful collaborations, and useful applications.</p></aside><ContactForm /></div>
  </main>;
}
