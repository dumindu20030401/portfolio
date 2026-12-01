import React from "react";
import "./Skills.css";

// Suggested self-assessments. Review against your own experience before publishing.
const levels = ["Applied in Projects", "Familiar", "Learning"];
const item = (name, level, detail) => ({ name, level, detail });
export const skillGroups = [
  { id: "languages", title: "Programming Languages", icon: "code", subtitle: "The foundations of application logic and problem solving.", skills: [
    item("JavaScript", levels[0], "React portfolio and local browser-based traffic analysis."),
    item("PHP", levels[0], "CampusStay server-side workflows and MVC development."),
    item("Python", levels[0], "Webots navigation and robotics programming."),
    item("C", levels[1], "Data structures and university programming exercises."),
    item("C++", levels[1], "Object-oriented programming and algorithm exercises."),
    item("Java", levels[1], "Java and compiler practical activities."),
    item("TypeScript", levels[2], "Building familiarity with typed JavaScript.") ] },
  { id: "frontend", title: "Frontend Development", icon: "palette", subtitle: "Responsive, accessible and reusable interfaces.", skills: [
    item("React.js", levels[0], "Reusable components in the personal portfolio."),
    item("HTML & CSS", levels[0], "Responsive layouts and custom styling."),
    item("Responsive Design", levels[0], "Desktop and mobile portfolio layouts."),
    item("Next.js", levels[2], "Exploring React application frameworks."),
    item("Tailwind CSS", levels[2], "Exploring utility-based styling.") ] },
  { id: "backend", title: "Backend & APIs", icon: "server", subtitle: "Application logic, services and communication.", skills: [
    item("Node.js", levels[0], "MERN portfolio backend foundation."),
    item("Express.js", levels[0], "Portfolio API and contact-form backend."),
    item("REST APIs", levels[0], "Frontend and backend integration in web projects.") ] },
  { id: "database", title: "Database Technologies", icon: "database", subtitle: "Organizing, querying and managing application data.", skills: [
    item("MySQL & SQL", levels[0], "CampusStay relational data and queries."),
    item("MongoDB", levels[0], "Document database in the MERN portfolio foundation.") ] },
  { id: "security", title: "Cybersecurity & Networking", icon: "shield", subtitle: "Security-aware development and network analysis.", skills: [
    item("Wireshark", levels[0], "Packet captures and CSV traffic-triage workflows."),
    item("OpenSSL", levels[1], "Certificate authority and cryptography lab activities."),
    item("Network Fundamentals", levels[1], "Computer networks coursework and traffic analysis."),
    item("Cybersecurity Fundamentals", levels[1], "Introductory courses and educational CTF activities."),
    item("Incident Response", levels[2], "Exploring alert investigation and response workflows.") ] },
  { id: "engineering", title: "Software Engineering Practices", icon: "workflow", subtitle: "Structured approaches to building maintainable software.", skills: [
    item("Requirements Analysis", levels[0], "CampusStay requirements documentation."),
    item("UML & System Modeling", levels[0], "Activity diagrams and system design."),
    item("Data Structures & Algorithms", levels[1], "University problem-solving exercises."),
    item("Clean Code & TDD", levels[1], "Software engineering coursework."),
    item("Distributed Systems", levels[1], "Replication, consistency and fault-tolerance coursework.") ] },
  { id: "tools", title: "Operating Systems & Tools", icon: "git", subtitle: "Everyday development, collaboration and testing tools.", skills: [
    item("Git & GitHub", levels[0], "Version control and portfolio deployment."),
    item("VS Code", levels[0], "Development environment for web projects."),
    item("Vite", levels[0], "React portfolio development and production builds."),
    item("Linux", levels[1], "Command-line and operating systems lab work."),
    item("Windows", levels[0], "Local development and testing environment."),
    item("Figma", levels[2], "Exploring interface design workflows.") ] },
];
const descriptions = {
  "Applied in Projects": "Used in a practical, academic or personal project.",
  Familiar: "Practiced through coursework or hands-on exercises.",
  Learning: "Currently exploring; no claim of independent mastery.",
};
const themeKey = "portfolio-home-aurora-theme";
function readTheme() {
  if (typeof window === "undefined") return "night";
  const current = document.getElementById("home")?.getAttribute("data-home-theme");
  if (current === "day" || current === "night") return current;
  try { return localStorage.getItem(themeKey) === "day" ? "day" : "night"; } catch { return "night"; }
}
function SkillIcon({ name }) {
  const common = {
    width: 18,
    height: 18,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.9,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": "true",
  };

  switch (name) {
    case "file":
      return <svg {...common}><path d="M6 3h8l4 4v14H6z"/><path d="M14 3v5h4M9 12l-1.5 2 1.5 2M15 12l1.5 2-1.5 2"/></svg>;
    case "type":
      return <svg {...common}><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 9h8M12 9v9M9 18h6"/></svg>;
    case "zap":
      return <svg {...common}><path d="m13 2-9 12h7l-1 8 10-13h-7z"/></svg>;
    case "palette":
      return <svg {...common}><circle cx="12" cy="12" r="9"/><circle cx="8" cy="10" r="1"/><circle cx="13" cy="7" r="1"/><circle cx="17" cy="12" r="1"/><path d="M12 21c-2-3 2-3 2-6 0-2-3-2-4 0"/></svg>;
    case "server":
      return <svg {...common}><rect x="4" y="3" width="16" height="8" rx="2"/><rect x="4" y="13" width="16" height="8" rx="2"/><path d="M8 7h.01M8 17h.01M12 7h5M12 17h5"/></svg>;
    case "globe":
      return <svg {...common}><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c-5 4-5 14 0 18M12 3c5 4 5 14 0 18"/></svg>;
    case "git":
      return <svg {...common}><circle cx="7" cy="6" r="2"/><circle cx="17" cy="6" r="2"/><circle cx="7" cy="18" r="2"/><path d="M7 8v8M17 8c0 5-10 0-10 8"/></svg>;
    case "phone":
      return <svg {...common}><rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/></svg>;
    case "figma":
      return <svg {...common}><path d="M12 12H8a3 3 0 0 1 0-6h4m0 6H8a3 3 0 0 0 0 6h4m0-6h4a3 3 0 1 0-3-3v9a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3h4a3 3 0 0 1 0 6h-4"/></svg>;
    case "rocket":
      return <svg {...common}><path d="M4 16c2-7 7-12 16-12 0 9-5 14-12 16l-2-4-2-2zM12 12h.01M6 18l-3 3M8 21l-1-4"/></svg>;
    case "database":
      return <svg {...common}><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 4 16 4 16 0V5M4 12c0 4 16 4 16 0"/></svg>;
    case "shield":
      return <svg {...common}><path d="M12 3l8 3v6c0 5-4 8-8 10-4-2-8-5-8-10V6z"/><path d="m8 12 3 3 5-6"/></svg>;
    case "workflow":
      return <svg {...common}><rect x="8" y="2" width="8" height="6" rx="1"/><rect x="2" y="16" width="8" height="6" rx="1"/><rect x="14" y="16" width="8" height="6" rx="1"/><path d="M12 8v4H6v4M12 12h6v4"/></svg>;
    default:
      return <svg {...common}><path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/></svg>;
  }
}

function SkillCard({ group, skills }) {
  return <article className="sk6-card">
    <div className="sk6-card-top"><span className="sk6-icon"><SkillIcon name={group.icon}/></span><span className="sk6-count">{skills.length} skills</span></div>
    <h3>{group.title}</h3><p className="sk6-subtitle">{group.subtitle}</p>
    <ul className="sk6-list">{skills.map(skill => <li key={skill.name}>
      <div className="sk6-row"><strong>{skill.name}</strong><span className="sk6-level" data-level={skill.level}><i aria-hidden="true"/>{skill.level}</span></div>
      <p>{skill.detail}</p>
    </li>)}</ul>
  </article>;
}

export default class Skills extends React.Component {
  state = { theme: readTheme(), category: "all", level: "all", query: "", paused: false };
  syncTheme = event => {
    if (event.type === "storage" && event.key !== themeKey && event.key !== null) return;
    const theme = event.type === "storage" ? (event.newValue === "day" ? "day" : "night") : ["day", "night"].includes(event.detail) ? event.detail : readTheme();
    this.setState({ theme });
  };
  componentDidMount() {
    window.addEventListener("portfolio-theme-change", this.syncTheme);
    window.addEventListener("storage", this.syncTheme);
    this.syncTheme({ type: "mount" });
  }
  componentWillUnmount() {
    window.removeEventListener("portfolio-theme-change", this.syncTheme);
    window.removeEventListener("storage", this.syncTheme);
  }
  reset = () => this.setState({ category: "all", level: "all", query: "" });
  render() {
    const { theme, category, level, query, paused } = this.state;
    const term = query.trim().toLowerCase();
    const all = skillGroups.flatMap(group => group.skills);
    const shown = skillGroups.filter(group => category === "all" || category === group.id).map(group => ({ ...group, skills: group.skills.filter(skill => (level === "all" || level === skill.level) && `${skill.name} ${skill.detail} ${group.title}`.toLowerCase().includes(term)) })).filter(group => group.skills.length);
    const count = shown.reduce((sum, group) => sum + group.skills.length, 0);
    return <section id="skills" className={`skills-toolkit-v6${paused ? " sk6-paused" : ""}`} data-skills-theme={theme} aria-labelledby="sk6-heading">
      <div className="sk6-scene" aria-hidden="true"><div className="sk6-grid"/><div className="sk6-orb"/><svg viewBox="0 0 1200 480" preserveAspectRatio="none"><path d="M0 100H230L300 170H520L600 90H880L940 150H1200"/><path d="M0 370H150L240 290H430L510 370H760L820 310H1200"/></svg></div>
      <div className="sk6-shell">
        <div className="sk6-top"><span className="sk6-kicker"><i/> TECHNICAL TOOLKIT / 03</span><button type="button" className="sk6-small" aria-pressed={paused} onClick={() => this.setState(s => ({ paused: !s.paused }))}>{paused ? "▶ Resume effects" : "Ⅱ Pause effects"}</button></div>
        <header className="sk6-header"><div><h2 id="sk6-heading">Skills that build.<br/><span>Knowledge in practice.</span></h2><p>My technical toolkit, organized around what I have applied, practiced and am continuing to learn. Experience matters more than arbitrary scores.</p></div>
          <div className="sk6-summary"><span className="sk6-kicker">TOOLKIT OVERVIEW</span><div className="sk6-stat-grid"><div><strong>{String(skillGroups.length).padStart(2,"0")}</strong><span>Categories</span></div><div><strong>{all.length}</strong><span>Skills & tools</span></div></div><p>Always learning · Building through practice</p></div></header>
        <div className="sk6-legend" aria-label="Experience level definitions">{levels.map(label => <div key={label}><span className="sk6-level" data-level={label}><i aria-hidden="true"/>{label}</span><p>{descriptions[label]}</p></div>)}</div>
        <div className="sk6-filters"><div className="sk6-filter-top"><div><h3>Explore my toolkit</h3><p>Find a technology or filter by practical experience.</p></div><button className="sk6-small" type="button" onClick={this.reset}>Reset filters</button></div>
          <div className="sk6-inputs"><label>Search skills<input type="search" value={query} onChange={e => this.setState({query:e.target.value})} placeholder="e.g. React, Linux, MySQL"/></label><label>Experience level<select value={level} onChange={e => this.setState({level:e.target.value})}><option value="all">All experience levels</option>{levels.map(label => <option key={label}>{label}</option>)}</select></label></div>
          <div className="sk6-tabs" role="group" aria-label="Skill category">{[{id:"all",title:"All categories"}, ...skillGroups].map(group => <button key={group.id} type="button" aria-pressed={category === group.id} onClick={() => this.setState({category:group.id})}>{group.title}</button>)}</div>
          <p className="sk6-results" role="status">Showing {count} of {all.length} skills across {shown.length} {shown.length === 1 ? "category" : "categories"}</p>
        </div>
        <div className="sk6-card-grid">{shown.map(group => <SkillCard key={group.id} group={group} skills={group.skills}/>)}</div>
        {!count && <div className="sk6-empty"><h3>No matching skills</h3><p>Try a different search or reset the filters.</p><button className="sk6-small" type="button" onClick={this.reset}>Show all skills</button></div>}
        <p className="sk6-note">Experience labels are personal self-assessments, not certifications or measured proficiency scores.</p>
        <div className="sk6-footer"><div><span className="sk6-kicker">FROM KNOWLEDGE TO PRACTICE</span><h3>See the skills in action.</h3><p>Explore the projects behind my learning journey.</p></div><a href="#projects">Explore my projects <span aria-hidden="true">↗</span></a></div>
      </div>
    </section>;
  }
}
