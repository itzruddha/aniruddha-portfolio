import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, Asterisk, GraduationCap, MapPin, GithubLogo, DownloadSimple, Plus } from "@phosphor-icons/react/dist/ssr";
import { projects, skills, featuredSkills, experience, email, github, resumeUrl } from "@/data/portfolio";
import { ProjectCard } from "@/components/project-card";
import { CopyEmail } from "@/components/interactive";
import { ExpertiseOrbit } from "@/components/orbit";
import "./career.css";

export default function Home() {
  return <>
    <main id="main">
      <section className="hero page-shell" id="home" aria-labelledby="hero-title">
        <div className="hero-portrait-stage">
          <div className="portrait-panel" aria-hidden="true" />
          <Image className="hero-portrait" src="/images/portrait-hero.png" alt="Aniruddha Mandal wearing glasses and a striped shirt" width={1100} height={1430} preload sizes="(max-width: 700px) 90vw, 48vw" />
        </div>
        <div className="hero-text">
          <p className="eyebrow hero-enter">Hello, I’m</p>
          <h1 id="hero-title" className="hero-name hero-enter"><span>ANIRUDDHA</span><span>MANDAL<span className="name-period">.</span></span></h1>
          <h2 className="hero-role hero-enter">Full-stack developer.<br />AI application builder.</h2>
          <p className="hero-description hero-enter">Six years of building web applications,<br className="desktop-break" /> from Laravel and Vue.js to Python and AI.</p>
          <div className="hero-actions hero-enter">
            <Link className="button button-lime" href="/work">Explore my work <ArrowDownRight weight="bold" /></Link>
            <Link className="text-link" href="/contact">Let’s talk <ArrowUpRight /></Link>
          </div>
          <div className="hero-extra-links hero-enter"><a href={resumeUrl} download><DownloadSimple />Download résumé</a><a href={github} target="_blank" rel="noopener noreferrer"><GithubLogo />GitHub<ArrowUpRight /></a></div>
        </div>
        <div className="portrait-caption"><MapPin weight="bold" /><span>Kolkata, India</span><i>/</i><span>6 years experience</span></div>
      </section>

      <div className="technology-strip page-shell" aria-label="Core technologies">
        {["Laravel", "Next.js", "Python", "Vue.js", "Node.js", "PostgreSQL"].map((item,index) => <span key={item}>{index > 0 && <i aria-hidden="true">/</i>}{item}</span>)}
      </div>

      <section id="work" className="work-section page-shell section-space" aria-labelledby="work-title">
        <div className="section-heading" data-reveal><div><p className="eyebrow"><span>01 /</span> Products & website projects</p><h2 id="work-title">Selected work<span className="lime-text">.</span></h2></div><span className="section-count">({String(projects.length).padStart(2,"0")})</span></div>
        <div className="project-grid">
          {projects.map(project => <ProjectCard key={project.id} project={project} />)}
        </div>
        <div className="work-more"><Link className="text-link" href="/work">Explore all work & code<ArrowUpRight /></Link></div>
        <div className="concept-row" data-reveal><div className="concept-symbol"><Plus aria-hidden="true" /></div><div><h3>Next in the lab: AI Document Assistant <span>Concept</span></h3><p>Exploring document questions, summaries, and more useful answers.</p></div><span className="concept-note">An idea in progress</span></div>
      </section>

      <section id="expertise" className="expertise-section page-shell section-space" aria-labelledby="expertise-title">
        <div className="expertise-intro" data-reveal><div><p className="eyebrow"><span>02 /</span> Expertise</p><h2 id="expertise-title">The tools.<br />The experience<span className="lime-text">.</span></h2></div><ExpertiseOrbit /></div>
        <div className="skill-table">{skills.map((group) => <div className="skill-row" key={group.label} data-reveal><h3><small>{group.number}</small>{group.label}</h3><ul>{group.items.map((skill) => <li className={featuredSkills.includes(skill) ? "featured" : ""} key={skill}>{skill}</li>)}</ul></div>)}</div>
        <div className="about-note" data-reveal><Asterisk weight="bold" aria-hidden="true" /><p>I work across the stack to turn complex requirements into useful applications. My foundation is in web development; my next chapter brings that experience into AI.</p></div>
      </section>

      <section id="journey" className="career-section" aria-labelledby="journey-title">
        <div className="page-shell career-layout">
          <div className="career-intro">
            <p className="career-label">Work experience</p>
            <h2 id="journey-title">Six years in<br />web development</h2>
            <p className="career-summary">I started with Laravel and Vue.js on retail and business software. Today my focus is Next.js, Python and AI applications.</p>
            <div className="career-links">
              <a className="text-link" href={resumeUrl} download>Download résumé <DownloadSimple aria-hidden="true" /></a>
              <Link className="text-link" href="/work">Explore projects <ArrowUpRight aria-hidden="true" /></Link>
            </div>
          </div>
          <ol className="role-history" aria-label="Roles, most recent first">
            {[...experience].reverse().map(job => (
              <li key={job.company} className={job.current ? "present-role" : undefined}>
                <p className="role-dates">{job.dates}</p>
                <h3>{job.company}</h3>
                <p className="role-title">{job.role} <span>· {job.mode}</span></p>
                {!job.current && <p className="role-scope">{job.description}</p>}
              </li>
            ))}
          </ol>
          <p className="career-degree"><GraduationCap aria-hidden="true" /><span>BCA in Computer Science</span><span>Brainware University · 2017–2020</span></p>
        </div>
      </section>

      <section id="contact" className="contact-section page-shell section-space" aria-labelledby="contact-title">
        <div className="contact-top" data-reveal><p className="eyebrow"><span>04 /</span> What’s next?</p><p>A new role. A useful product.<br />A conversation is a good start.</p></div>
        <h2 id="contact-title" data-reveal>Let’s build<br />something <em>useful.</em></h2>
        <div className="contact-actions" data-reveal>
          <Link className="button button-lime" href="/contact">Start a conversation <ArrowUpRight weight="bold" /></Link>
          <span className="contact-caption">For opportunities & collaborations</span>
          <a className="social-link" href={`mailto:${email}`}>{email}<ArrowUpRight /></a>
        </div>
        <CopyEmail compact />
      </section>
    </main>
  </>;
}

