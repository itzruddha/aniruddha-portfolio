"use client";
import { useState } from "react";
import { skills, featuredSkills } from "@/data/portfolio";
export function SkillsExplorer() {
  const [selected,setSelected] = useState("All");
  const visible = skills.filter(group => selected === "All" || group.label === selected);
  return <div className="skills-explorer"><div className="filter-tabs skill-filters" role="group" aria-label="Explore expertise">{["All",...skills.map(group => group.label)].map(label => <button type="button" key={label} aria-pressed={selected === label} onClick={() => setSelected(label)}>{label}</button>)}</div><div className="skill-table" aria-live="polite">{visible.map(group => <div className="skill-row" key={group.label}><h3><small>{group.number}</small>{group.label}</h3><ul>{group.items.map(skill => <li className={featuredSkills.includes(skill) ? "featured" : ""} key={skill}>{skill}</li>)}</ul></div>)}</div></div>;
}
