"use client";
import { useState, useRef, useEffect, type ReactNode, type FormEvent } from "react";
import { Check, Copy, ArrowUpRight, EnvelopeSimple } from "@phosphor-icons/react";
import { email } from "@/data/portfolio";

export function CopyEmail({ compact = false }: { compact?: boolean }) {
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  async function copy() {
    try { await navigator.clipboard.writeText(email); setStatus("copied"); if (timer.current) clearTimeout(timer.current); timer.current = setTimeout(() => setStatus("idle"), 3000); }
    catch { setStatus("error"); }
  }
  return <span className="copy-email-wrap"><button className={compact ? "copy-email compact" : "copy-email"} type="button" onClick={copy} aria-label={status === "copied" ? "Email address copied" : "Copy email address"}>{status === "copied" ? <Check /> : <Copy />}<span>{status === "copied" ? "Email copied" : compact ? "Copy email" : email}</span></button><span className="copy-status" role="status">{status === "error" ? "Copy unavailable. You can select the email address or use the email link." : status === "copied" ? "Email address copied to clipboard." : ""}</span></span>;
}

export function TiltCard({children, className = ""}: {children: ReactNode; className?: string}) {
  const ref = useRef<HTMLDivElement>(null);
  function reset() { ref.current?.style.setProperty("--rx", "0deg"); ref.current?.style.setProperty("--ry", "0deg"); }
  return <div ref={ref} className={`tilt-card ${className}`} onPointerMove={(event) => {
    if (event.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--rx", `${-(event.clientY - rect.top - rect.height / 2) / rect.height * 5}deg`);
    event.currentTarget.style.setProperty("--ry", `${(event.clientX - rect.left - rect.width / 2) / rect.width * 5}deg`);
  }} onPointerLeave={reset}>{children}</div>;
}

export function ContactForm() {
  const [intent, setIntent] = useState("A role");
  const [status, setStatus] = useState("");
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") || "").trim();
    const address = String(data.get("email") || "").trim();
    const message = String(data.get("message") || "").trim();
    if (!name || !message || !address) { setStatus("Please complete your name, email and message."); return; }
    const subject = `${intent === "A role" ? "Role opportunity" : intent === "A project" ? "Project conversation" : "Hello"} — ${name}`;
    const body = `Hi Aniruddha,\n\n${message}\n\n${name}\n${address}`;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setStatus("Your email app has been requested. Review and send the draft there. If it does not open, use the email address alongside this form.");
  }
  return <form className="contact-form" onSubmit={submit}>
    <fieldset><legend>I’d like to talk about</legend><div className="intent-options">{["A role","A project","Something else"].map(item => <label className={intent === item ? "selected" : ""} key={item}><input type="radio" name="intent" value={item} checked={intent === item} onChange={() => setIntent(item)} />{item}</label>)}</div></fieldset>
    <div className="form-pair"><label>Your name<input name="name" autoComplete="name" placeholder="What should I call you?" required maxLength={100} /></label><label>Your email<input name="email" type="email" autoComplete="email" placeholder="you@company.com" required maxLength={254} /></label></div>
    <label>A little about it<textarea name="message" placeholder="The opportunity, the idea, or what you have in mind…" required minLength={10} maxLength={4000} rows={5} /></label>
    <button className="button button-lime" type="submit"><EnvelopeSimple />Create email draft<ArrowUpRight weight="bold" /></button>
    <p className="form-note">Opens your email app with a draft for you to review and send.</p><p className="form-status" role="status">{status}</p>
  </form>;
}
