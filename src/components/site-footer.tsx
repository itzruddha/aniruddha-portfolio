import Link from "next/link";
import { ArrowUp, ArrowUpRight, GithubLogo, LinkedinLogo, EnvelopeSimple } from "@phosphor-icons/react/dist/ssr";
import { github, linkedin, email, resumeUrl } from "@/data/portfolio";
export function SiteFooter() {
  return <footer className="site-footer page-shell">
    <div className="footer-upper"><Link className="footer-brand" href="/">Aniruddha Mandal<span>Full-stack & AI development</span></Link><div className="footer-links"><a href={github} target="_blank" rel="noopener noreferrer"><GithubLogo />GitHub<ArrowUpRight /></a><a href={linkedin} target="_blank" rel="noopener noreferrer"><LinkedinLogo />LinkedIn<ArrowUpRight /></a><a href={`mailto:${email}`}><EnvelopeSimple />Email<ArrowUpRight /></a><a href={resumeUrl} download>Resume PDF<ArrowUpRight /></a></div></div>
    <div className="footer-lower"><span>Kolkata, India / © {new Date().getFullYear()}</span><a className="back-top" href="#top">Back to top <ArrowUp weight="bold" /></a></div>
  </footer>;
}
