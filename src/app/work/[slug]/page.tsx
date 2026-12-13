import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowUpRight, ArrowLeft, ArrowRight, CheckCircle } from "@phosphor-icons/react/dist/ssr";
import { projects, projectDetails } from "@/data/portfolio";
import { NextConversation } from "@/components/page-intro";
export const dynamicParams = false;
export function generateStaticParams() { return projects.map(project => ({ slug: project.id })); }
export async function generateMetadata({params}: {params: Promise<{slug:string}>}): Promise<Metadata> {
  const {slug} = await params; const project = projects.find(item => item.id === slug);
  return { title: project ? `${project.name} — Aniruddha Mandal` : "Project not found", description: project?.description };
}
export default async function ProjectPage({params}: {params: Promise<{slug:string}>}) {
  const {slug} = await params;
  const project = projects.find(item => item.id === slug);
  if (!project) notFound();
  const detail = projectDetails[project.id];
  const next = projects[(projects.findIndex(item => item.id === project.id) + 1) % projects.length];
  return <main id="main" className="page-shell inner-page project-detail">
    <Link className="back-link" href="/work"><ArrowLeft />All work</Link>
    <header className="project-detail-heading hero-enter"><p className="eyebrow">Project {project.number} / {detail.category}</p><h1>{project.name}<span className="lime-text">.</span></h1><div><p>{project.description}</p><a className="button button-lime" href={project.url} target="_blank" rel="noopener noreferrer">Visit website<ArrowUpRight weight="bold" /></a></div></header>
    <figure className="project-detail-image"><Image src={project.image} alt={`Illustrative ${project.name} interface artwork`} width={1536} height={1024} preload sizes="(max-width:700px) 95vw, 90vw" /><figcaption>Illustrative project artwork · Explore the live site for the current product.</figcaption></figure>
    <div className="project-context"><span>{detail.category}</span><span>Selected website project</span><a href={project.url} target="_blank" rel="noopener noreferrer">Open live site<ArrowUpRight /></a></div>
    <div className="project-story-grid"><div><p className="eyebrow">01 / The idea</p><h2>{detail.headline}</h2><p>{detail.overview}</p></div><div><p className="eyebrow">02 / The focus</p><p>{detail.challenge}</p><ul>{detail.focus.map(item => <li key={item}><CheckCircle />{item}</li>)}</ul></div></div>
    <aside className="project-note">A product snapshot: the live application may evolve beyond the interfaces shown here.</aside>
    <Link className="next-project-link" href={`/work/${next.id}`}><span>Keep exploring<strong>{next.name}</strong></span><ArrowRight /></Link>
    <NextConversation />
  </main>;
}
