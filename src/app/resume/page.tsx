import type { Metadata } from "next";
import { ArrowUpRight, EnvelopeSimple, GithubLogo, LinkedinLogo } from "@phosphor-icons/react/dist/ssr";
import { PageIntro } from "@/components/page-intro";
import { ResumeActions } from "@/components/resume-actions";
import { email, github, linkedin, experience, skills, projects } from "@/data/portfolio";
export const metadata: Metadata = { title: "Resume — Aniruddha Mandal", description: "View and download Aniruddha Mandal’s resume: full-stack development, AI applications, experience and technical skills." };
export default function ResumePage() {
  return <main id="main" className="page-shell inner-page resume-page"><div className="resume-page-intro"><PageIntro number="03 / Resume" title="The experience," accent="at a glance." description="My background, technical toolkit, and work in one place. Download the PDF or explore the resume below." /><ResumeActions /></div>
    <article className="resume-sheet" aria-label="Aniruddha Mandal resume"><header><div><p className="resume-kicker">SOFTWARE & AI APPLICATIONS</p><h2>Aniruddha Mandal</h2><p>Full-stack Developer & AI Application Developer</p><span>Kolkata, West Bengal, India · 6 years of experience</span></div><div className="resume-contact"><a href={`mailto:${email}`}><EnvelopeSimple />{email}</a><a href={github} target="_blank" rel="noopener noreferrer"><GithubLogo />github.com/itzruddha</a><a href={linkedin} target="_blank" rel="noopener noreferrer"><LinkedinLogo />LinkedIn<ArrowUpRight /></a></div></header>
    <section><h3>Profile</h3><p>Full-stack developer with six years of software industry experience. Background in Laravel, PHP, Vue.js, JavaScript, Node.js, databases and cloud systems, with a current focus on Next.js, Python, PostgreSQL and AI-enabled web applications.</p></section>
    <section><h3>Technical skills</h3><dl className="resume-skills">{skills.map(group => <div key={group.label}><dt>{group.label}</dt><dd>{group.items.join(" · ")}</dd></div>)}</dl></section>
    <section><h3>Professional experience</h3><div className="resume-jobs">{[...experience].reverse().map(job => <div key={job.company}><div className="resume-job-heading"><h4>{job.company}</h4><span>{job.dates}</span></div><p className="resume-job-role">{job.role} · Full-time · {job.mode}</p><p>{job.description}</p></div>)}</div></section>
    <section><h3>Selected projects</h3><div className="resume-project"><h4>Relaydesk</h4><p>AI and human customer support, with knowledge-base answers, a team inbox and human handoff.</p><a href="https://multi-chatbot.vercel.app/" target="_blank" rel="noopener noreferrer">multi-chatbot.vercel.app<ArrowUpRight /></a></div><div className="resume-project"><h4>GlamSheet</h4><p>A platform for salons, spas and beauty businesses, with a dedicated business workspace.</p><a href="https://dev.glamsheet.com/" target="_blank" rel="noopener noreferrer">dev.glamsheet.com<ArrowUpRight /></a></div></section>
    <section><h3>Additional website projects</h3><div className="resume-extra-projects">{projects.slice(2).map(project => <a key={project.id} href={project.url} target="_blank" rel="noopener noreferrer"><strong>{project.name}</strong><span>{project.category.toLowerCase()}</span><ArrowUpRight /></a>)}</div></section>
    <section><h3>Education</h3><h4>Brainware University</h4><p>BCA, Computer Science · Jun 2017 – Jul 2020 · Grade A+</p></section>
    </article>
  </main>;
}
