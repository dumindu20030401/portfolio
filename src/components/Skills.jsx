import React from "react";
import "./Skills.css";

/**
 * Demo content based on the supplied reference screenshot.
 * IMPORTANT: Replace names, experience, proficiency labels and progress values
 * with your own accurate details before publishing this portfolio.
 * `progress` controls the illustrative meter (0–100). Experience years are not displayed.
 */
export const skillGroups = [
  {
    title: "Frontend Development",
    skills: [
      { name: "React.js", experience: "3+ years", level: "Expert", progress: 95, icon: "code" },
      { name: "JavaScript", experience: "4+ years", level: "Expert", progress: 95, icon: "file" },
      { name: "TypeScript", experience: "2+ years", level: "Advanced", progress: 80, icon: "type" },
      { name: "Next.js", experience: "2+ years", level: "Advanced", progress: 80, icon: "zap" },
      { name: "Tailwind CSS", experience: "3+ years", level: "Expert", progress: 95, icon: "palette" },
    ],
  },
  {
    title: "Backend & APIs",
    skills: [
      { name: "Node.js", experience: "2+ years", level: "Intermediate", progress: 66, icon: "server" },
      { name: "REST APIs", experience: "3+ years", level: "Advanced", progress: 80, icon: "globe" },
    ],
  },
  {
    title: "Tools & Others",
    skills: [
      { name: "Git & GitHub", experience: "4+ years", level: "Advanced", progress: 80, icon: "git" },
      { name: "Responsive Design", experience: "3+ years", level: "Expert", progress: 95, icon: "phone" },
      { name: "Figma", experience: "2+ years", level: "Intermediate", progress: 66, icon: "figma" },
      { name: "Vite", experience: "1+ years", level: "Advanced", progress: 80, icon: "rocket" },
    ],
  },
];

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
    default:
      return <svg {...common}><path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/></svg>;
  }
}


const accents = [
  { label: '01 / INTERFACE', icon: 'code', subtitle: 'Responsive, expressive user interfaces', flow: ['Design', 'Component', 'Interface'] },
  { label: '02 / CONNECTION', icon: 'server', subtitle: 'Connecting applications and data', flow: ['Request', 'API', 'Response'] },
  { label: '03 / WORKFLOW', icon: 'git', subtitle: 'Tools for design, development and delivery', flow: ['Design', 'Build', 'Ship'] },
];
const names = skillGroups.flatMap(group => group.skills.map(skill => skill.name));
const sparks = [[5,17],[12,65],[21,7],[28,84],[36,34],[43,93],[51,12],[62,74],[72,8],[81,48],[92,22],[96,85]];

function pointerGlow(event, tilt = false) {
  if (event.pointerType === 'touch') return;
  const element = event.currentTarget;
  const rect = element.getBoundingClientRect();
  if (!rect.width || !rect.height) return;
  const x = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
  const y = Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height));
  element.style.setProperty('--gx', `${x * 100}%`);
  element.style.setProperty('--gy', `${y * 100}%`);
  if (tilt) {
    element.style.setProperty('--rx', `${(0.5 - y) * 6}deg`);
    element.style.setProperty('--ry', `${(x - 0.5) * 6}deg`);
  }
}
function resetTilt(event) {
  event.currentTarget.style.setProperty('--rx', '0deg');
  event.currentTarget.style.setProperty('--ry', '0deg');
}

function SkillCard({ group, index }) {
  const accent = accents[index];
  return (
    <div className="sg-frame sg-enter" style={{ '--delay': `${index * 100}ms` }} onPointerMove={event => pointerGlow(event, true)} onPointerLeave={resetTilt}>
      <article className="sg-card">
        <div className="sg-card-trace" aria-hidden="true" />
        <div className="sg-card-shine" aria-hidden="true" />
        <div className="sg-card-top">
          <span className="sg-group-icon"><i aria-hidden="true"/><SkillIcon name={accent.icon}/></span>
          <span className="sg-card-index">{accent.label}</span>
          <span className="sg-count" aria-label={`${group.skills.length} technologies`}>{String(group.skills.length).padStart(2,'0')}</span>
        </div>
        <h3>{group.title}</h3>
        <p className="sg-subtitle">{accent.subtitle}</p>
        <div className="sg-items">
          {group.skills.map((skill, i) => (
            <div className="sg-skill" key={skill.name} style={{ '--row-delay': `${index * 110 + i * 85}ms` }}>
              <div className="sg-skill-line">
                <span className="sg-skill-icon"><SkillIcon name={skill.icon}/></span>
                <span className="sg-name">{skill.name}</span>
                <span className="sg-level">{skill.level}</span>
              </div>
              <div className="sg-meter" role="meter" aria-label={`${skill.name} illustrative proficiency`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={skill.progress}>
                <span className="sg-fill" style={{ width: `${skill.progress}%` }}><i aria-hidden="true"/></span>
              </div>
            </div>
          ))}
        </div>
        <div className="sg-workflow" aria-hidden="true">
          <span className="sg-micro">WORKFLOW</span>
          <div className="sg-flow-nodes">{accent.flow.map((node, i) => [i > 0 ? <span key={`${node}-link`} className="sg-flow-link"><i/></span> : null, <span key={node} className="sg-node">{node}</span>])}</div>
        </div>
      </article>
    </div>
  );
}

export default class Skills extends React.Component {
  state = { entered: false, paused: false };
  section = null;
  observer = null;
  setSection = element => { this.section = element; };

  componentDidMount() {
    if (!this.section || typeof IntersectionObserver === 'undefined') return;
    this.observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        this.setState({ entered: true });
        this.observer?.disconnect();
      }
    }, { threshold: 0, rootMargin: '0px 0px 60px 0px' });
    this.observer.observe(this.section);
  }
  componentWillUnmount() { this.observer?.disconnect(); }
  render() {
    const { entered, paused } = this.state;
  return (
    <section id="skills" ref={this.setSection} aria-labelledby="sg-heading" className={`skills-green-v5${entered ? ' sg-entered' : ''}${paused ? ' sg-paused' : ''}`} onPointerMove={event => { if (!paused) pointerGlow(event); }}>
      <div className="sg-scene" aria-hidden="true">
        <div className="sg-orb sg-orb-one"/><div className="sg-orb sg-orb-two"/><div className="sg-grid-bg"/><div className="sg-cursor"/><div className="sg-beam"/>
        <svg className="sg-circuit" viewBox="0 0 1200 800" preserveAspectRatio="none" focusable="false">
          <path d="M0 135 H195 L260 200 H475 L550 125 H900 L955 180 H1200"/><path d="M0 570 H180 L265 485 H540 L625 570 H900 L975 495 H1200"/><path d="M100 0 V90 L155 145 M1050 800 V700 L1120 630 M770 0 V90 L840 160"/>
          <circle cx="260" cy="200" r="4"/><circle cx="625" cy="570" r="4"/><circle cx="955" cy="180" r="4"/>
        </svg>
        {sparks.map(([x,y],i) => <i className="sg-spark" key={i} style={{ left: `${x}%`, top: `${y}%`, '--spark-delay': `${-i * 1.3}s` }}/>) }
      </div>
      <div className="sg-shell">
        <div className="sg-top">
          <span className="sg-kicker"><i/> TECHNICAL TOOLKIT <span> / 03</span></span>
          <button type="button" className="sg-pause" aria-pressed={paused} onClick={() => this.setState(state => ({ paused: !state.paused }))}><span aria-hidden="true">{paused ? '▶' : 'Ⅱ'}</span>{paused ? 'Resume effects' : 'Pause effects'}</button>
        </div>
        <header className="sg-header sg-enter">
          <div className="sg-heading-copy">
            <h2 id="sg-heading">Skills that build.<br/><span>Technologies that connect.</span></h2>
            <p>My toolkit for creating responsive interfaces, connecting applications through APIs, and turning ideas into working software.</p>
            <div className="sg-header-meta"><span><strong>{String(skillGroups.length).padStart(2,'0')}</strong> skill groups</span><span><strong>{names.length}</strong> technologies</span><span className="sg-learning"><i/> Always learning</span></div>
          </div>
          <div className="sg-radar-panel" aria-hidden="true">
            <div className="sg-radar"><div className="sg-radar-sweep"/><div className="sg-ring sg-ring-one"/><div className="sg-ring sg-ring-two"/><div className="sg-ring sg-ring-three"/><div className="sg-radar-center"><SkillIcon name="code"/><span>DEV</span></div><div className="sg-orbit-dot sg-dot-one"><i/></div><div className="sg-orbit-dot sg-dot-two"><i/></div></div>
            <div className="sg-radar-caption"><span className="sg-micro">SKILL SYSTEM</span><strong>Explore · Create · Evolve</strong><div className="sg-signal">{[0,1,2,3,4,5,6,7,8].map(n => <i key={n} style={{ '--signal-delay': `${n * -0.15}s` }}/>)}</div></div>
          </div>
        </header>
        <div className="sg-card-grid">{skillGroups.map((group,index) => <SkillCard key={group.title} group={group} index={index}/>)}</div>
        <p className="sg-note">Illustrative proficiency levels · update these self-assessments before publishing.</p>
        <div className="sg-marquee" aria-hidden="true"><div className="sg-ticker">{[0,1].map(copy => <div className="sg-ticker-loop" key={copy}>{names.map(name => <span key={name}><i/>{name}</span>)}</div>)}</div></div>
        <div className="sg-footer"><span>BUILD / LEARN / IMPROVE</span><div><i/></div><a href="#projects">Explore my projects <span aria-hidden="true">↗</span></a></div>
      </div>
    </section>
  );
}
}
