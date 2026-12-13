"use client";
import { useEffect, useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Code, MagnifyingGlass, ArrowCounterClockwise } from "@phosphor-icons/react";
import { projects, projectDetails, github } from "@/data/portfolio";
import { ProjectCard } from "./project-card";

const categories = ["All work", "AI applications", "Web platforms", "Business websites", "E-commerce"];
const repositories = [
  {name:"AI image generation", description:"A PHP experiment turning prompts into images with the Nebius API.", url:"https://github.com/itzruddha/ai-image-generate-php", tag:"PHP · AI"},
  {name:"Laravel + React commerce", description:"An e-commerce project built with Laravel, React and Inertia.js.", url:"https://github.com/itzruddha/laravel-react-ecom", tag:"Laravel · React"},
  {name:"Laravel CLI application", description:"Exploring application workflows through a Laravel command-line project.", url:"https://github.com/itzruddha/my-first-laravel-cli-app", tag:"Laravel · CLI"},
];
export function WorkExplorer() {
  const [category,setCategory] = useState("All work");
  const [query,setQuery] = useState("");
  useEffect(() => { const frame = requestAnimationFrame(() => ScrollTrigger.refresh()); return () => cancelAnimationFrame(frame); }, [category, query]);
  const visible = projects.filter(project => (category === "All work" || projectDetails[project.id].category === category) && `${project.name} ${project.description} ${project.features.join(" ")}`.toLowerCase().includes(query.toLowerCase().trim()));
  return <>
    <div className="work-toolbar"><div className="filter-tabs" role="group" aria-label="Filter projects">{categories.map(item => <button type="button" key={item} aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>)}</div><label className="project-search"><MagnifyingGlass /><input aria-label="Search projects" type="search" placeholder="Find a project…" value={query} onChange={event => setQuery(event.target.value)} /></label></div>
    <p className="results-label" role="status">{visible.length} {visible.length === 1 ? "project" : "projects"}{query && ` matching “${query}”`}</p>
    <div className="project-grid">{visible.map(project => <ProjectCard key={project.id} project={project} />)}</div>
    {visible.length === 0 && <div className="empty-projects"><MagnifyingGlass size={30} /><h2>No projects match that yet.</h2><p>Try another search or explore all the work.</p><button className="text-link" onClick={() => {setQuery("");setCategory("All work");}} type="button">Reset filters<ArrowCounterClockwise /></button></div>}
    <section className="code-lab"><div className="section-heading"><div><p className="eyebrow">Elsewhere in the code</p><h2>From my GitHub<span className="lime-text">.</span></h2></div><a className="text-link" href={github} target="_blank" rel="noopener noreferrer">All repositories<ArrowUpRight /></a></div><div className="repo-grid">{repositories.map(repo => <a className="repo-card" key={repo.url} href={repo.url} target="_blank" rel="noopener noreferrer"><div><Code /><span>{repo.tag}</span><ArrowUpRight /></div><h3>{repo.name}</h3><p>{repo.description}</p><span className="repo-action">View source</span></a>)}</div></section>
  </>;
}
