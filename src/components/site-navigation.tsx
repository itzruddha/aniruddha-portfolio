"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Asterisk, DownloadSimple, List, X } from "@phosphor-icons/react";
import { resumeUrl } from "@/data/portfolio";

const links = [["Home", "/"], ["Work", "/work"], ["About", "/about"], ["Contact", "/contact"]];
export function SiteNavigation() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => { if (event.key === "Escape") { setOpen(false); menuButton.current?.focus(); } };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [open]);
  const isActive = (href: string) => href === "/" ? pathname === "/" : pathname.startsWith(href);
  return <header className="site-header" id="top">
    <Link className="wordmark" href="/" aria-label="Aniruddha Mandal home" onClick={() => setOpen(false)}>
      <Asterisk weight="bold" aria-hidden="true" /><span>AM <i>/</i> <span className="wordmark-label">PORTFOLIO</span></span>
    </Link>
    <nav className="desktop-nav" aria-label="Main navigation">{links.map(([text, href]) =>
      <Link key={href} href={href} className={isActive(href) ? "active" : ""} aria-current={isActive(href) ? "page" : undefined}>{text}</Link>
    )}</nav>
    <div className="header-actions"><Link className={pathname === "/resume" ? "header-contact current-page" : "header-contact"} href="/resume">Resume <ArrowUpRight aria-hidden="true" /></Link><a className="quick-download" href={resumeUrl} download aria-label="Download resume PDF"><DownloadSimple /></a></div>
    <button ref={menuButton} className="menu-toggle" type="button" aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} aria-controls={open ? "mobile-navigation" : undefined} onClick={() => setOpen(!open)}>{open ? <X /> : <List />}</button>
    {open && <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation">{[...links, ["Resume", "/resume"]].map(([text,href], index) => <Link key={href} href={href} aria-current={isActive(href) ? "page" : undefined} onClick={() => setOpen(false)}><small>0{index + 1}</small>{text}<ArrowUpRight /></Link>)}<a href={resumeUrl} download onClick={() => setOpen(false)}><small>PDF</small>Download resume<DownloadSimple /></a></nav>}
  </header>;
}

