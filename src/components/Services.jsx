import React, { useState, useRef, useEffect } from "react";
import "./ServicesAnimations.css";

// Review the scope and technology list before publishing; tailor each engagement to your experience.
const services = [
  {
    id: "web-development", title: "Web Development", icon: "code", category: "BUILD / 01",
    description: "Build responsive websites and small web applications with clear navigation, reusable components and maintainable code.",
    deliverables: ["Portfolio and informational websites", "Responsive pages and reusable components", "Static-site builds and deployment guidance"],
    tags: ["React", "JavaScript", "HTML", "CSS", "Vite", "GitHub Pages"],
  },
  {
    id: "graphic-design", title: "Digital Graphics & UI Assets", icon: "pen", category: "CREATE / 02",
    description: "Create simple digital graphics and interface assets that fit a website's visual style, with a focus on clarity and consistency.",
    deliverables: ["Website banners and simple visual assets", "Color and typography guidelines", "Basic interface layout concepts"],
    tags: ["SVG", "CSS", "Figma (learning)"],
  },
  {
    id: "data-visualization", title: "Data Dashboards & Visualization", icon: "chart", category: "ANALYZE / 03",
    description: "Turn structured data into readable browser-based summaries and dashboards, using practical approaches from educational analytics and network traffic projects.",
    deliverables: ["CSV-based data summaries and filters", "Charts and dashboard interfaces", "Local network-traffic analysis prototypes"],
    tags: ["JavaScript", "HTML", "CSS", "SVG", "CSV", "Wireshark"],
  },
  {
    id: "ui-ux-design", title: "UI/UX & Responsive Design", icon: "layout", category: "DESIGN / 04",
    description: "Improve the structure and usability of web interfaces with responsive layouts, clear visual hierarchy and accessible interaction patterns.",
    deliverables: ["Mobile, tablet and desktop layouts", "Navigation and component refinements", "Basic keyboard and readability checks"],
    tags: ["React", "CSS Grid", "Flexbox", "HTML", "Figma (learning)"],
  },
  {
    id: "backend-databases", title: "Backend & Database Integration", icon: "database", category: "CONNECT / 05",
    description: "Connect web interfaces to APIs and databases for small applications, with an emphasis on understandable data models and maintainable application logic.",
    deliverables: ["CRUD workflows and REST API integration", "Relational or document data models", "Form validation and basic access-control workflows"],
    tags: ["PHP", "Node.js", "Express.js", "MySQL", "MongoDB", "REST APIs"],
  },
  {
    id: "maintenance-optimization", title: "Website Maintenance & Optimization", icon: "tools", category: "REFINE / 06",
    description: "Help improve existing small websites by investigating reproducible issues, updating components and checking responsiveness and frontend performance.",
    deliverables: ["Bug fixes and interface updates", "Responsive layout and accessibility checks", "Build troubleshooting and deployment support"],
    tags: ["Browser DevTools", "VS Code", "Git", "Vite", "JavaScript", "CSS"],
  },
];

function ServiceIcon({ type }) {
  const common = {
    viewBox: "0 0 48 48",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    width: 40,
    height: 40,
    "aria-hidden": true,
  };

  switch (type) {
    case "code":
      return (
        <svg {...common}>
          <polyline points="16,11 4,24 16,37" />
          <line x1="29" y1="8" x2="19" y2="40" />
          <polyline points="32,11 44,24 32,37" />
        </svg>
      );
    case "pen":
      return (
        <svg {...common}>
          <path d="M31 6 42 17 16 43 5 44 6 33Z" />
          <path d="M27 10 38 21" />
        </svg>
      );
    case "chart":
      return (
        <svg {...common}>
          <rect x="5" y="28" width="8" height="14" rx="1" />
          <rect x="20" y="18" width="8" height="24" rx="1" />
          <rect x="35" y="7" width="8" height="35" rx="1" />
        </svg>
      );
    case "layout":
      return (
        <svg {...common}>
          <rect x="5" y="6" width="38" height="36" rx="4" />
          <path d="M5 16h38M18 16v26" />
          <path d="M24 24h12M24 31h9" />
        </svg>
      );
    case "database":
      return (
        <svg {...common}>
          <ellipse cx="24" cy="10" rx="17" ry="6" />
          <path d="M7 10v12c0 3.5 7.6 6 17 6s17-2.5 17-6V10" />
          <path d="M7 22v12c0 3.5 7.6 6 17 6s17-2.5 17-6V22" />
        </svg>
      );
    case "tools":
      return (
        <svg {...common}>
          <path d="M27 10a12 12 0 0 0-15 15L5 32a5 5 0 0 0 7 7l8-8a12 12 0 0 0 15-15l-7 7-9-2-2-9Z" />
        </svg>
      );
    default:
      return null;
  }
}

// Each card has its own decorative technical illustration. No live metrics are implied.
function TechnicalVisual({ type }) {
  return (
    <svg className="sv4-visual" viewBox="0 0 280 100" fill="none" aria-hidden="true" focusable="false">
      <g className="sv4-v-grid"><path d="M0 25H280M0 50H280M0 75H280M35 0V100M70 0V100M105 0V100M140 0V100M175 0V100M210 0V100M245 0V100" /></g>
      {type === "code" && <g>
        <rect x="55" y="9" width="170" height="82" rx="7" className="sv4-v-panel"/><path d="M55 26H225"/><circle cx="66" cy="18" r="2"/><circle cx="75" cy="18" r="2"/><circle cx="84" cy="18" r="2"/>
        <path className="sv4-v-bright" d="M89 43L80 51L89 59M106 41L99 62M116 43L125 51L116 59"/>
        {[0,1,2].map(i=><g key={i} style={{"--step":i}}><path className="sv4-v-code" d={`M143 ${42+i*13}h${54-i*9}`} /><path d={`M143 ${46+i*13}h${28+i*6}`} className="sv4-v-muted"/></g>)}
        <path d="M64 79H114" className="sv4-v-flow"/>
      </g>}
      {type === "pen" && <g>
        <rect x="81" y="10" width="118" height="80" rx="5" strokeDasharray="4 5"/>
        <path d="M101 74L140 22L179 74Z" className="sv4-v-bright"/><path d="M101 74Q140 38 179 74M101 74H179M140 22V74" className="sv4-v-muted"/>
        {[[101,74],[140,22],[179,74]].map(([x,y],i)=><rect key={i} x={x-3} y={y-3} width="6" height="6" className="sv4-v-node" style={{"--step":i}}/>)}
        <path d="M25 30H69M211 70H255" className="sv4-v-flow"/>
        <g className="sv4-v-pen"><path d="M173 33l10 10-21 21-12 2 2-12zM176 36l4 4" className="sv4-v-panel"/></g>
      </g>}
      {type === "chart" && <g>
        <path d="M45 13V85H239" className="sv4-v-muted"/>
        {[22,35,29,48,61,70].map((h,i)=><rect key={i} x={60+i*29} y={85-h} width="15" height={h} rx="3" className="sv4-v-bar" style={{"--step":i}}/>)}
        <path d="M67 56L96 44L125 48L154 28L183 20L212 10" className="sv4-v-flow sv4-v-bright"/>
        <circle cx="212" cy="10" r="4" className="sv4-v-node"/>
      </g>}
      {type === "layout" && <g>
        <rect x="37" y="13" width="144" height="70" rx="6" className="sv4-v-panel"/><path d="M37 26H181M49 35H169M49 44H101M49 53H101M49 62H101"/>
        <rect x="111" y="42" width="58" height="29" rx="3" className="sv4-v-bar"/>
        <rect x="192" y="29" width="46" height="62" rx="6" className="sv4-v-panel"/><path d="M200 40H230M200 49H230M200 72H230M208 83H222"/><rect x="200" y="55" width="30" height="12" rx="2" className="sv4-v-bar"/>
        <path d="M181 50H192" className="sv4-v-flow"/><path d="M90 89H130M110 83V89"/>
      </g>}
      {type === "database" && <g>
        <rect x="18" y="30" width="52" height="40" rx="5" className="sv4-v-panel"/><path d="M28 43H60M28 51H52M28 59H57"/>
        <rect x="113" y="34" width="54" height="32" rx="5" className="sv4-v-panel"/><text x="140" y="54" textAnchor="middle" className="sv4-v-label">API</text>
        <path d="M70 50H113M167 50H210" className="sv4-v-flow sv4-v-bright"/>
        <ellipse cx="237" cy="30" rx="25" ry="10" className="sv4-v-panel"/><path d="M212 30V70C212 83 262 83 262 70V30M212 44C212 57 262 57 262 44M212 57C212 70 262 70 262 57" className="sv4-v-bright"/>
      </g>}
      {type === "tools" && <g>
        <path d="M46 77A43 43 0 0 1 132 77" strokeWidth="7" className="sv4-v-muted"/><path d="M46 77A43 43 0 0 1 132 77" strokeWidth="4" className="sv4-v-gauge"/>
        <path d="M89 77L110 44" strokeWidth="2.5" className="sv4-v-needle"/><circle cx="89" cy="77" r="4" className="sv4-v-node"/>
        <path d="M150 30H241M150 51H241M150 72H241" className="sv4-v-muted"/>
        {[0,1,2].map(i=><g key={i} style={{"--step":i}}><path d={`M155 ${30+i*21}h${52+i*10}`} className="sv4-v-code"/><circle cx="246" cy={30+i*21} r="3" className="sv4-v-node"/></g>)}
      </g>}
    </svg>
  );
}

function ServiceCard({service, index, paused}) {
  function move(e) {
    if (paused || e.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r=e.currentTarget.getBoundingClientRect();
    const x=Math.max(0,Math.min(1,(e.clientX-r.left)/r.width));
    const y=Math.max(0,Math.min(1,(e.clientY-r.top)/r.height));
    const s=e.currentTarget.style;
    s.setProperty("--px", `${x*100}%`); s.setProperty("--py", `${y*100}%`);
    s.setProperty("--rx", `${(0.5-y)*5}deg`); s.setProperty("--ry", `${(x-0.5)*6}deg`);
  }
  function reset(e) { for(const key of ["--px","--py","--rx","--ry"]) e.currentTarget.style.removeProperty(key); }
  return <article className="sv4-card" style={{"--order":index}} onPointerMove={move} onPointerLeave={reset} onPointerCancel={reset}>
    <div className="sv4-card-top"><span>{service.category}</span><span className="sv4-card-dot" aria-hidden="true"/></div>
    <div className="sv4-art" aria-hidden="true"><TechnicalVisual type={service.icon}/><span className="sv4-scan"/><span className="sv4-art-corner"/></div>
    <div className="sv4-icon"><ServiceIcon type={service.icon}/></div>
    <h3>{service.title}</h3><p className="sv5-description">{service.description}</p>
    <div className="sv5-deliverables">
      <h4>What I can deliver</h4>
      <ul>{service.deliverables.map(item=><li key={item}><span aria-hidden="true">✓</span><span>{item}</span></li>)}</ul>
    </div>
    <div className="sv5-stack">
      <h4>Technologies & tools</h4>
      <ul className="sv4-tags" aria-label={`${service.title} technologies and tools`}>{service.tags.map(tag=><li key={tag}>{tag}</li>)}</ul>
    </div>
    <a className="sv4-link" href="#contact">Let's discuss <span aria-hidden="true">↗</span><span className="sv4-sr"> {service.title}</span></a>
  </article>;
}

const phases = [
  ["01", "Discover", "Understand your goals, users, requirements and constraints. Agree on a realistic scope before starting.", "Output: agreed requirements and scope"],
  ["02", "Design", "Plan the layout, user flows and data structure. Choose suitable tools and review the proposed design.", "Output: design or implementation plan"],
  ["03", "Develop", "Implement the agreed features in small, reviewable steps, with version control and basic validation.", "Output: working implementation"],
  ["04", "Refine & hand over", "Check key workflows, responsive layouts and known issues. Address agreed feedback and provide setup or deployment notes.", "Output: reviewed build and handover notes"],
];

// Use the same storage key and event as the Home / About / Skills theme switch.
const portfolioThemeKey = "portfolio-home-aurora-theme";
function readPortfolioTheme() {
  if (typeof window === "undefined") return "night";
  const current = document.getElementById("home")?.getAttribute("data-home-theme");
  if (current === "day" || current === "night") return current;
  try { return window.localStorage.getItem(portfolioThemeKey) === "day" ? "day" : "night"; }
  catch { return "night"; }
}
function usePortfolioTheme() {
  const [theme, setTheme] = useState(readPortfolioTheme);
  useEffect(() => {
    const sync = event => {
      if (event.type === "storage") {
        if (event.key !== portfolioThemeKey && event.key !== null) return;
        setTheme(event.newValue === "day" ? "day" : "night");
      } else {
        setTheme(event.detail === "day" || event.detail === "night" ? event.detail : readPortfolioTheme());
      }
    };
    window.addEventListener("portfolio-theme-change", sync);
    window.addEventListener("storage", sync);
    setTheme(readPortfolioTheme());
    return () => {
      window.removeEventListener("portfolio-theme-change", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);
  return theme;
}

export default function Services() {
  const theme = usePortfolioTheme();
  const ref=useRef(null);
  const [paused,setPaused]=useState(false);
  const [entered,setEntered]=useState(false);
  useEffect(()=>{
    if (!ref.current || typeof IntersectionObserver === "undefined") return;
    const observer=new IntersectionObserver(entries=>{ if(entries.some(e=>e.isIntersecting)){setEntered(true);observer.disconnect();} },{threshold:0,rootMargin:"0px 0px -8% 0px"});
    observer.observe(ref.current); return ()=>observer.disconnect();
  },[]);
  return <section ref={ref} id="services" data-services-theme={theme} className={`page-section service-section sv4${paused?" sv4-paused":""}${entered?" sv4-entered":""}`} aria-labelledby="services-title">
    <div className="sv4-backdrop" aria-hidden="true"><div className="sv4-grid"/><div className="sv4-aurora"/><svg className="sv4-circuits" viewBox="0 0 1200 800" preserveAspectRatio="none"><path d="M0 90H140L220 170H380L430 220H530M1200 125H1080L990 215H830M0 680H180L260 600H390M1200 710H1010L930 630H760"/><path d="M0 90H140L220 170H380L430 220H530M1200 125H1080L990 215H830M0 680H180L260 600H390M1200 710H1010L930 630H760" className="sv4-packets"/></svg>{Array.from({length:12},(_,i)=><i key={i} className="sv4-particle" style={{left:`${(i*37+7)%100}%`,top:`${(i*23+11)%100}%`,"--delay":`${-i*.7}s`}}/>)}</div>
    <div className="sv4-shell">
      <header className="sv4-header"><div><div className="sv4-kicker"><i/> WHAT I OFFER / SERVICES</div><h2 id="services-title">Design with intention.<br/><span>Build with precision.</span></h2><p>I bring design and development together to build practical websites, small web applications and useful technical interfaces. Explore what I can deliver, the tools I use, and how I approach each engagement.</p><a className="sv4-primary" href="#contact">Discuss your project <span aria-hidden="true">↗</span></a></div>
      <div className="sv4-console"><div className="sv4-console-top"><span><i/> SERVICE SYSTEM</span><span>{String(services.length).padStart(2,"0")} MODULES</span></div><div className="sv4-core" aria-hidden="true"><span className="sv4-ring sv4-ring-a"/><span className="sv4-ring sv4-ring-b"/><span className="sv4-ring sv4-ring-c"/><span className="sv4-core-chip"><ServiceIcon type="code"/></span></div><div className="sv4-console-foot"><div><small>APPROACH</small><strong>Design + Engineering</strong></div><div className="sv4-wave" aria-hidden="true">{Array.from({length:12},(_,i)=><i key={i} style={{"--step":i,"--h":`${12+(i*13)%25}px`}}/>)}</div></div></div></header>
      <div className="sv4-sectionbar"><div><span>01 — CAPABILITIES</span><h3>How I can help</h3></div><button type="button" className="sv4-pause" aria-pressed={paused} onClick={()=>setPaused(p=>!p)}>{paused?"▶ Resume effects":"Ⅱ Pause effects"}</button></div>
      <div className="sv4-cards">{services.map((service,index)=><ServiceCard key={service.id} service={service} index={index} paused={paused}/>)}</div>
      <div className="sv5-scope"><div><span className="sv5-eyebrow">PRACTICAL SCOPE</span><h3>Good work starts with a clear agreement.</h3><p>As a developing software engineer, I focus on manageable projects that match my current skills. We can discuss the requirements, deliverables and limitations before committing to the work.</p></div><a className="sv4-primary" href="#contact">Discuss requirements <span aria-hidden="true">↗</span></a></div>
      <div className="sv4-process"><div className="sv4-process-head"><span>02 — WORKFLOW</span><h3>From concept to creation</h3></div><ol>{phases.map(([number,title,desc,output],i)=><li key={number} style={{"--step":i}}><span className="sv4-step">{number}</span><strong>{title}</strong><small>{desc}</small><span className="sv5-output">{output}</span></li>)}</ol></div>
    </div>
  </section>;
}
