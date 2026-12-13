import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { projects } from "@/data/portfolio";
import { TiltCard } from "./interactive";
export function ProjectCard({project}: {project: (typeof projects)[number]}) {
  return <article className={`project project-${project.color}`}>
    <TiltCard><Link className="project-visual" href={`/work/${project.id}`} aria-label={`Explore ${project.name}`}>
      <Image src={project.image} alt={`Illustrative ${project.name} interface artwork`} width={1536} height={1024} sizes="(max-width: 700px) 95vw, 48vw" />
      <span className="project-number">{project.number} / SELECTED PROJECT</span><span className="project-visit"><ArrowUpRight weight="bold" /></span><span className="artwork-label">Illustrative preview</span>
    </Link></TiltCard>
    <div className="project-heading"><h3><Link href={`/work/${project.id}`}>{project.name}</Link></h3><ArrowUpRight aria-hidden="true" /></div>
    <p className="project-category">{project.category}</p><p className="project-description">{project.description}</p>
    <ul className="project-tags" aria-label={`${project.name} focus`}>{project.features.map(tag => <li key={tag}>{tag}</li>)}</ul>
  </article>;
}
