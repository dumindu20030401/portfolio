import React, { useEffect, useMemo, useRef, useState } from "react";
import { fallbackProjects } from "../data/fallbackProjects";
import "./Projects.css";
import "./ProjectsAnimations.css";

// Project data is provided by the API when available, with local fallback.
// Legacy template records are ignored so generic or unsupported claims do not reappear.
// Use the API during local development or when a production API URL is configured.
// GitHub Pages hosts static files only, so use fallbackProjects when no API is set.
const apiRoot = import.meta.env.VITE_API_URL || (import.meta.env.DEV ? "/api" : "");
const filters = ["All", "Web Apps", "Full Stack", "Distributed Systems", "Cybersecurity", "Digital Credentials", "UI Components"];
const retiredSlugs = new Set(["mern-portfolio", "react-portfolio-components", "html-css-portfolio"]);
const retiredTitles = new Set(["Personal Portfolio — React & MERN", "Responsive React UI Components", "Responsive Portfolio — HTML & CSS"]);

function isRetiredProject(project) {
  return retiredSlugs.has(project.slug) || retiredTitles.has(project.title);
}

function isUneditedTemplate(project) {
  return (
    (project.slug === "project-1" && project.title === "Frontend Web App") ||
    (project.slug === "project-2" && project.title === "Backend & Data System") ||
    (project.slug === "ui-component-example" && project.title === "UI Component Library (Sample)") ||
    (project.slug === "mern-portfolio-example" && project.title === "MERN Portfolio Website")
  );
}

function tagsFor(project) {
  if (Array.isArray(project.tags) && project.tags.length) return project.tags;
  return (project.stack || "").split(",").map(tag => tag.trim()).filter(Boolean);
}

function categoryFor(project) {
  return filters.includes(project.category) ? project.category : "Web Apps";
}

function normalizeProjects(apiProjects) {
  // Curated local records are authoritative. Older API records must not
  // restore the three retired portfolio entries or replace the supplied screenshots.
  const projectMap = new Map(fallbackProjects.map(project => [project.slug, project]));
  (Array.isArray(apiProjects) ? apiProjects : []).forEach(project => {
    if (!project || !project.slug || isUneditedTemplate(project) || isRetiredProject(project)) return;
    const knownProject = projectMap.get(project.slug);
    projectMap.set(project.slug, knownProject ? {
      ...project,
      ...knownProject,
      githubUrl: knownProject.githubUrl || project.githubUrl || "",
      demoUrl: knownProject.demoUrl || project.demoUrl || "",
    } : project);
  });
  return [...projectMap.values()]
    .map(project => ({ ...project, category: categoryFor(project), tags: tagsFor(project) }))
    .sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
}

function imageLabel(project) {
  return project.imageKind === "screenshot" ? "Project screenshot" : project.imageKind === "concept" ? "Concept artwork" : "";
}

function Icon({ name, size = 19 }) {
  const common = {
    width: size, height: size, viewBox: "0 0 24 24", fill: "none",
    stroke: "currentColor", strokeWidth: 1.9,
    strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true,
  };
  switch (name) {
    case "globe": return <svg {...common}><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c-5 4-5 14 0 18M12 3c5 4 5 14 0 18"/></svg>;
    case "grid": return <svg {...common}><rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/></svg>;
    case "network": return <svg {...common}><rect x="9" y="2" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="16" y="16" width="6" height="6" rx="1"/><path d="M12 8v5M5 16v-3h14v3"/></svg>;
    case "shield": return <svg {...common}><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/></svg>;
    case "bolt": return <svg {...common}><path d="m13 2-9 12h7l-1 8L20 9h-7z"/></svg>;
    case "target": return <svg {...common}><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/></svg>;
    case "arrowUp": return <svg {...common}><path d="m4 17 6-6 4 4 6-7M15 8h5v5"/></svg>;
    case "external": return <svg {...common}><path d="M13 5h6v6M19 5l-9 9"/><path d="M19 13v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h5"/></svg>;
    case "github": return <svg {...common} fill="currentColor" stroke="none"><path d="M12 .75a11.25 11.25 0 0 0-3.56 21.93c.56.1.77-.24.77-.54v-2.12c-3.14.68-3.8-1.33-3.8-1.33-.52-1.31-1.27-1.67-1.27-1.67-1.03-.7.08-.68.08-.68 1.14.08 1.74 1.17 1.74 1.17 1.02 1.74 2.68 1.24 3.33.95.11-.75.4-1.25.73-1.53-2.51-.28-5.14-1.26-5.14-5.56 0-1.23.44-2.24 1.16-3.03-.12-.29-.5-1.43.11-2.99 0 0 .95-.31 3.1 1.15a10.83 10.83 0 0 1 5.64 0c2.15-1.46 3.1-1.15 3.1-1.15.61 1.56.23 2.7.11 2.99.72.79 1.16 1.8 1.16 3.03 0 4.31-2.63 5.28-5.15 5.56.41.36.77 1.08.77 2.17v3.22c0 .3.21.65.78.54A11.25 11.25 0 0 0 12 .75Z"/></svg>;
    case "left": return <svg {...common}><path d="m15 18-6-6 6-6"/></svg>;
    case "right": return <svg {...common}><path d="m9 18 6-6-6-6"/></svg>;
    case "close": return <svg {...common}><path d="M18 6 6 18M6 6l12 12"/></svg>;
    default: return null;
  }
}

function MockPreview({ variant = "dashboard" }) {
  return (
    <div className={`showcase-mock showcase-mock--${variant}`} aria-hidden="true">
      <div className="showcase-mock-window">
        <div className="showcase-mock-side"><i/><i/><i/><i/><i/></div>
        <div className="showcase-mock-main">
          <div className="showcase-mock-top"><span/><span/><span/></div>
          {variant === "components" ? (
            <>
              <div className="showcase-mock-bars"><b/><b/><b/></div>
              <div className="showcase-mock-tiles"><i/><i/><i/><i/></div>
              <div className="showcase-mock-lines"><span/><span/><span/></div>
            </>
          ) : (
            <>
              <div className="showcase-mock-stats"><i/><i/><i/></div>
              <div className="showcase-mock-chart"><span/><span/><span/><span/><span/><span/><span/></div>
              <div className="showcase-mock-lines"><span/><span/><span/></div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function ProjectCard({ project, onDetails, paused, index = 0, number }) {
  // Move the decorative spotlight only; do not rerender React on mouse movement.
  function handlePointerMove(event) {
    if (paused || event.pointerType === "touch" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
    card.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
    const x = (event.clientX - rect.left) / rect.width - .5;
    const y = (event.clientY - rect.top) / rect.height - .5;
    card.style.setProperty("--tilt-x", `${-y * 5}deg`);
    card.style.setProperty("--tilt-y", `${x * 5}deg`);
    card.style.setProperty("--image-x", `${x * -7}px`);
    card.style.setProperty("--image-y", `${y * -7}px`);
  }

  function resetPointer(event) {
    ["--tilt-x", "--tilt-y", "--image-x", "--image-y"].forEach(name => event.currentTarget.style.removeProperty(name));
  }

  const image = project.image;
  const category = categoryFor(project);
  const tags = tagsFor(project);
  const visualLabel = imageLabel(project);
  return (
    <article
      className="showcase-card"
      style={{ "--card-order": index }}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
    >
      <div className={`showcase-media ${project.imageKind === "screenshot" ? "pv4-screenshot" : ""}`}>
        <span className="pv3-image-scan" aria-hidden="true" />
        <span className="pv3-corners" aria-hidden="true"><i/><i/><i/><i/></span>
        {image ? (
          <>
            <img src={image} alt={project.imageAlt || project.title} loading="lazy" decoding="async" />
            {visualLabel && (
              <span className="showcase-visual-note">{visualLabel}</span>
            )}
          </>
        ) : (
          <><MockPreview variant={project.visual || "dashboard"}/><span className="showcase-visual-note">Concept illustration</span></>
        )}
        <span className="showcase-category">{category}</span>
        <span className="pv3-card-number" aria-hidden="true">{String(number).padStart(2, "0")}</span>
        <div className="showcase-media-actions">
          <button type="button" className="showcase-action" onClick={() => onDetails(project)} aria-label={`View details about ${project.title}`} title="Project details"><Icon name="external"/></button>
          {project.githubUrl && <a href={project.githubUrl} className="showcase-action" target="_blank" rel="noopener noreferrer" aria-label={`${project.title} GitHub repository`} title="GitHub source code"><Icon name="github"/></a>}
          {project.demoUrl && <a href={project.demoUrl} className="showcase-action" target="_blank" rel="noopener noreferrer" aria-label={`${project.title} live demo`} title="Live demo"><Icon name="globe"/></a>}
        </div>
      </div>
      <div className="showcase-card-body">
        <h3>{project.title}</h3>
        <p className="showcase-description">{project.description}</p>
        <div className="showcase-tags" aria-label="Technologies">
          {tags.slice(0, 5).map(tag => <span key={tag}>{tag}</span>)}
        </div>
        <div className="showcase-card-footer">
          <Icon name="arrowUp" size={17}/>
          <span>{project.status || "Project overview"}</span>
        </div>
        <button className="pv3-details-button" type="button" onClick={() => onDetails(project)}>Explore project <Icon name="right" size={16}/></button>
      </div>
    </article>
  );
}

export default function Projects() {
  const [projects, setProjects] = useState(fallbackProjects);
  const [selectedFilter, setSelectedFilter] = useState("All");
  const [startIndex, setStartIndex] = useState(0);
  const [cardsPerPage, setCardsPerPage] = useState(3);
  const [detailProject, setDetailProject] = useState(null);
  const [inView, setInView] = useState(false);
  const [paused, setPaused] = useState(false);
  const dialogRef = useRef(null);
  const returnFocusRef = useRef(null);
  const sectionRef = useRef(null);

  // Scroll animations are optional decoration. Nothing is hidden when the
  // observer is unsupported or has not yet fired.
  useEffect(() => {
    const node = sectionRef.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        setInView(true);
        observer.disconnect();
      }
    }, { threshold: 0, rootMargin: "0px 0px -20px 0px" });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    // No backend on GitHub Pages: the five local projects remain visible.
    if (!apiRoot) return;
    const controller = new AbortController();
    fetch(`${apiRoot}/projects`, { signal: controller.signal })
      .then(response => {
        if (!response.ok) throw new Error("Projects API unavailable");
        return response.json();
      })
      .then(data => { if (Array.isArray(data) && data.length) setProjects(data); })
      .catch(error => { if (error.name !== "AbortError") console.info("Showing portfolio projects without API."); });
    return () => controller.abort();
  }, []);

  useEffect(() => {
    const updateColumns = () => setCardsPerPage(window.innerWidth <= 650 ? 1 : window.innerWidth <= 980 ? 2 : 3);
    updateColumns();
    window.addEventListener("resize", updateColumns);
    return () => window.removeEventListener("resize", updateColumns);
  }, []);

  useEffect(() => {
    if (!detailProject) return;
    const dialog = dialogRef.current;
    if (!dialog) return;
    dialog.showModal();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      if (dialog.open) dialog.close();
      document.body.style.overflow = previousOverflow;
      returnFocusRef.current?.focus();
    };
  }, [detailProject]);

  function openDetails(project) {
    returnFocusRef.current = document.activeElement;
    setDetailProject(project);
  }

  const allProjects = useMemo(() => normalizeProjects(projects), [projects]);
  const availableFilters = filters.filter(filter => filter === "All" || allProjects.some(project => categoryFor(project) === filter));
  const filtered = useMemo(() => selectedFilter === "All" ? allProjects : allProjects.filter(project => categoryFor(project) === selectedFilter), [allProjects, selectedFilter]);
  const visibleCount = Math.min(cardsPerPage, filtered.length);
  const offset = filtered.length ? startIndex % filtered.length : 0;
  const shown = useMemo(() => Array.from({ length: visibleCount }, (_, i) => filtered[(offset + i) % filtered.length]), [filtered, offset, visibleCount]);
  const canMove = filtered.length > visibleCount;

  function selectFilter(filter) {
    setSelectedFilter(filter);
    setStartIndex(0);
  }

  function move(step) {
    if (canMove) setStartIndex(index => (index + step + filtered.length) % filtered.length);
  }

  return (
    <section
      ref={sectionRef}
      id="projects"
      className={`showcase-section showcase-motion showcase-v3 ${inView ? "is-inview" : ""} ${paused ? "pv3-paused" : ""}`}
      aria-labelledby="showcase-heading"
    >
      <div className="showcase-motion-scene" aria-hidden="true">
        <span className="showcase-motion-orb showcase-motion-orb--one" />
        <span className="showcase-motion-orb showcase-motion-orb--two" />
        <span className="showcase-motion-grid" />
        <span className="showcase-motion-beam" />
        <svg className="pv3-circuits" viewBox="0 0 1440 800" preserveAspectRatio="none">
          <path d="M0 180 H190 L290 80 H560 M1440 255 H1190 L1080 365 H850 M0 710 H245 L375 580 H660 M1440 630 H1270 L1140 500 H950" />
          <path className="pv3-circuit-signal" d="M0 180 H190 L290 80 H560 M1440 255 H1190 L1080 365 H850 M0 710 H245 L375 580 H660 M1440 630 H1270 L1140 500 H950" />
        </svg>
        {Array.from({length: 12}, (_, i) => <i key={i} className="pv3-particle" style={{"--px": `${(i*37+9)%100}%`, "--py": `${(i*23+13)%100}%`, "--delay": `${-i*1.3}s`}}/>)}
      </div>
      <div className="showcase-container">
        <div className="showcase-header">
          <div className="pv3-intro">
            <span className="showcase-eyebrow"><span className="pv3-live-dot"/> SELECTED WORK / PROJECT ARCHIVE</span>
            <h2 id="showcase-heading">Ideas in motion.<br/><span>Projects with purpose.</span></h2>
            <p>Explore the software, interfaces, and technical experiments behind my journey as a developer. Each project is an opportunity to learn, solve problems, and build something useful.</p>
          </div>
          <div className="pv3-archive">
            <div className="pv3-radar" aria-hidden="true"><div className="pv3-radar-sweep"/><i/><i/><span><Icon name="grid" size={29}/></span><b/><b/></div>
            <div className="pv3-archive-info"><small>PROJECT COLLECTION</small><strong>{String(allProjects.length).padStart(2,"0")}</strong><span>Projects to explore</span><div className="pv3-wave" aria-hidden="true">{Array.from({length: 12}, (_, i) => <i key={i} style={{"--i":i}}/>)}</div></div>
          </div>
        </div>
        <div className="pv3-toolbar">
          <span className="pv3-toolbar-caption"><Icon name="target" size={16}/> Browse by category</span>
          <button type="button" className="pv3-pause" aria-pressed={paused} onClick={() => setPaused(value => !value)}><span aria-hidden="true">{paused ? "▶" : "Ⅱ"}</span> {paused ? "Resume effects" : "Pause effects"}</button>
        </div>

        <div className="showcase-filterbar" role="group" aria-label="Filter projects by category">
          {availableFilters.map(filter => (
            <button type="button" key={filter}
              className={`showcase-filter ${selectedFilter === filter ? "is-selected" : ""}`}
              aria-pressed={selectedFilter === filter}
              onClick={() => selectFilter(filter)}>
              <Icon name={filter === "All" ? "target" : filter === "Web Apps" ? "globe" : filter === "UI Components" || filter === "Digital Credentials" ? "grid" : filter === "Distributed Systems" ? "network" : filter === "Cybersecurity" ? "shield" : "bolt"} size={15}/>
              <span>{filter}</span>
            </button>
          ))}
        </div>

        <div className="showcase-carousel">
          <button type="button" className="showcase-arrow showcase-arrow--left" onClick={() => move(-1)} disabled={!canMove} aria-label="Previous projects"><Icon name="left" size={24}/></button>
          <div className="showcase-grid" aria-live="polite">
            {shown.map((project, index) => (
              <ProjectCard
                key={`${selectedFilter}-${startIndex}-${project._id || project.slug}`}
                project={project}
                index={index}
                onDetails={openDetails}
                paused={paused}
                number={allProjects.findIndex(item => item.slug === project.slug) + 1}
              />
            ))}
            {!shown.length && <p className="showcase-empty">No projects in this category yet.</p>}
          </div>
          <button type="button" className="showcase-arrow showcase-arrow--right" onClick={() => move(1)} disabled={!canMove} aria-label="Next projects"><Icon name="right" size={24}/></button>
        </div>
        <div className="pv3-pagination">
          <p className="showcase-count" aria-live="polite">Showing {visibleCount} of {filtered.length} projects</p>
          {canMove && <div className="pv3-dots" role="group" aria-label="Choose starting project">{filtered.map((project, i) => <button key={project.slug} type="button" aria-label={`Start with ${project.title}`} aria-current={offset === i ? "true" : undefined} className={offset === i ? "is-active" : ""} onClick={() => setStartIndex(i)}/>)}</div>}
          <span className="pv3-endnote">DESIGN / DEVELOPMENT / DISCOVERY</span>
        </div>
      </div>

      {detailProject && (
        <dialog ref={dialogRef} className="pv3-native-dialog" aria-labelledby="showcase-dialog-title" onCancel={event => { event.preventDefault(); setDetailProject(null); }} onClick={event => { if (event.target === event.currentTarget) setDetailProject(null); }}>
          <div className="showcase-dialog">
            <button type="button" className="showcase-dialog-close" onClick={() => setDetailProject(null)} aria-label="Close project details" autoFocus><Icon name="close"/></button>
            <p className="showcase-dialog-overline">{categoryFor(detailProject)}</p>
            <h3 id="showcase-dialog-title">{detailProject.title}</h3>
            {detailProject.image && <div className={`pv3-dialog-image ${detailProject.imageKind === "screenshot" ? "pv4-screenshot" : ""}`}><img src={detailProject.image} alt={detailProject.imageAlt || detailProject.title}/>{imageLabel(detailProject) && <span>{imageLabel(detailProject)}</span>}</div>}
            <p>{detailProject.description}</p>
            <div className="showcase-tags">{tagsFor(detailProject).map(tag => <span key={tag}>{tag}</span>)}</div>
            {Array.isArray(detailProject.highlights) && detailProject.highlights.length > 0 && (
              <div className="showcase-detail-highlights">
                <h4>Project highlights</h4>
                <ul>{detailProject.highlights.map((item, index) => <li key={index}>{item}</li>)}</ul>
              </div>
            )}
            {detailProject.scopeNote && <p className="showcase-dialog-note">{detailProject.scopeNote}</p>}
            <div className="showcase-dialog-links">
              {detailProject.demoUrl && <a href={detailProject.demoUrl} target="_blank" rel="noopener noreferrer">Live demo <Icon name="external" size={16}/></a>}
              {detailProject.githubUrl && <a href={detailProject.githubUrl} target="_blank" rel="noopener noreferrer">GitHub <Icon name="github" size={16}/></a>}
            </div>
          </div>
        </dialog>
      )}
    </section>
  );
}
