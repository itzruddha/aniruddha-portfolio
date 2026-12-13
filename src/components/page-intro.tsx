import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
export function PageIntro({number,title,accent,description}: {number:string;title:string;accent:string;description:string}) {
  return <header className="page-intro hero-enter"><p className="eyebrow"><Link href="/">Portfolio</Link><span>/ {number}</span></p><h1>{title}<br /><em>{accent}</em></h1><p className="page-intro-description">{description}</p></header>;
}
export function NextConversation() {
  return <aside className="next-conversation" data-reveal><div><p className="eyebrow">An idea or an opportunity?</p><h2>Let’s make it useful.</h2></div><Link className="button button-lime" href="/contact">Start a conversation<ArrowUpRight weight="bold" /></Link></aside>;
}
