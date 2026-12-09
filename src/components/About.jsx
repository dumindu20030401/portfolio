import React from "react";
import "./AboutAnimations.css";

const features = [
  {
    title: "Clean Code",
    description: "Readable, reusable code with a focus on long-term maintainability.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="26" height="26" aria-hidden="true">
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    ),
  },
  {
    title: "Performance",
    description: "Responsive interfaces designed for smooth, efficient user experiences.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="26" height="26" aria-hidden="true">
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
      </svg>
    ),
  },
  {
    title: "Collaboration",
    description: "Sharing ideas, learning together, and turning concepts into working solutions.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="26" height="26" aria-hidden="true">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    title: "Innovation",
    description: "Exploring new technologies, creative interfaces, and security-minded solutions.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="26" height="26" aria-hidden="true">
        <circle cx="12" cy="12" r="5" />
        <line x1="12" y1="1" x2="12" y2="3" />
        <line x1="12" y1="21" x2="12" y2="23" />
        <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
        <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
        <line x1="1" y1="12" x2="3" y2="12" />
        <line x1="21" y1="12" x2="23" y2="12" />
        <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
        <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
      </svg>
    ),
  },
];

const focusAreas = [
  { number: '01', title: 'Full-stack web development', description: 'Building responsive interfaces, reusable components, server-side logic and database-backed applications.', tags: ['React', 'JavaScript', 'PHP', 'MySQL'] },
  { number: '02', title: 'Cybersecurity & networking', description: 'Exploring network traffic analysis, secure software practices and ethical, educational security exercises.', tags: ['Wireshark', 'Linux', 'Network security'] },
  { number: '03', title: 'Software engineering', description: 'Turning requirements into practical designs, applying data structures, and working toward clean, testable code.', tags: ['UML', 'Git', 'Problem solving'] },
];

const certificates = [
  { id: 'cisco-cybersecurity', title: 'Introduction to Cybersecurity', issuer: 'Cisco Networking Academy', type: 'Course completion', date: '9 November 2026', detail: 'Student-level credential', description: 'Foundations of online safety, common cyber threats, vulnerabilities, and personal and organizational protection.', image: 'cisco-introduction-to-cybersecurity.webp', verificationUrl: 'https://www.credly.com/badges/ccb46e95-b9d0-456a-9947-bef1c8eadc98' },
  { id: 'full-stack-java-development', title: 'Getting Started with Full Stack Java Development', issuer: 'Simplilearn SkillUp', type: 'Course completion', date: '7 December 2026', description: 'Gained introductory knowledge of full-stack Java development and strengthened foundational skills in building web applications. This certificate recognizes course completion.', image: 'simplilearn-full-stack-java-development.webp', reference: '11130273', verificationUrl: 'https://simpli-web.app.link/e/i26Bt7HoF8b' },
  { id: 'superman', title: 'Superman CTF Challenge', issuer: 'CodeRed', type: 'CTF completion', date: 'November 2026', detail: '1 CPE credit', description: 'Successfully completed the Superman capture-the-flag challenge and achieved a passing score.', image: 'codered-superman-ctf.webp', reference: '227', verificationUrl: '' },
  { id: 'ai-red-teaming', title: 'Hackerverse CTF — AI Red Teaming', issuer: 'EC-Council', type: 'CTF participation', date: '28 October 2026', detail: 'Apprentice level · 1 CPE credit', description: 'Participated in the Hackerverse CTF competition and engaged in hands-on cybersecurity challenges at Apprentice level.', image: 'eccouncil-ai-red-teaming.webp', reference: '3230', verificationUrl: '' },
];

const certificateImage = filename => `${import.meta.env.BASE_URL}images/certificates/${filename}`;

function CertificateGallery({ paused }) {
  const [selected, setSelected] = React.useState(null);
  const dialogRef = React.useRef(null);
  const triggerRef = React.useRef(null);
  const open = (certificate, event) => {
    triggerRef.current = event.currentTarget;
    setSelected(certificate);
  };
  React.useEffect(() => {
    if (selected && dialogRef.current && !dialogRef.current.open) dialogRef.current.showModal();
  }, [selected]);
  const close = () => dialogRef.current?.close();
  return (
    <section className="ag-credentials" aria-labelledby="ag-cert-heading">
      <div className="ag-detail-heading">
        <div><p className="ag-micro">05 / CERTIFICATES &amp; ACHIEVEMENTS</p><h3 id="ag-cert-heading">Learning beyond the classroom.</h3></div>
        <span className="ag-cert-count"><span className="ag-dot" aria-hidden="true"/> {certificates.length} credentials</span>
      </div>
      <p className="ag-cert-intro">A collection of my cybersecurity learning milestones, course completions and hands-on CTF experiences.</p>
      <div className="ag-cert-grid">
        {certificates.map((cert, index) => (
          <article className="ag-detail-panel ag-cert-card" key={cert.id} style={{'--cert-delay': `${index * -1.7}s`}} onMouseMove={event => { if (!paused) trackPointer(event); }}>
            <div className="ag-cert-top"><span className="ag-detail-meta">CREDENTIAL / 0{index + 1}</span><span className="ag-cert-type">{cert.type}</span></div>
            <button type="button" className="ag-cert-image" onClick={event => open(cert, event)} aria-label={`View certificate: ${cert.title}`}>
              <img src={certificateImage(cert.image)} alt={`${cert.title} certificate issued by ${cert.issuer}`} loading="lazy" decoding="async" />
              <span className="ag-cert-scan" aria-hidden="true"/><span className="ag-cert-expand" aria-hidden="true">↗</span>
            </button>
            <div className="ag-cert-copy"><span className="ag-cert-issuer">{cert.issuer}</span><h4>{cert.title}</h4><p>{cert.description}</p></div>
            <div className="ag-cert-meta"><span>{cert.date}</span><span>{cert.detail}</span></div>
            <div className="ag-cert-actions">
              <button type="button" className="ag-cert-view" onClick={event => open(cert, event)}>View certificate <span aria-hidden="true">↗</span></button>
              {cert.verificationUrl ? <a className="ag-verify" href={cert.verificationUrl} target="_blank" rel="noopener noreferrer">Verify credential <span aria-hidden="true">↗</span></a> : <p className="ag-verification-note">Reference {cert.reference} · Verification link not yet added</p>}
            </div>
          </article>
        ))}
      </div>
      <p className="ag-cert-note">Original course and CTF credentials are displayed as issued. The Cisco verification link comes from its printed QR code; other verification links can be added when available. Credential status has not been independently checked.</p>
      <dialog ref={dialogRef} className="ag-cert-dialog" aria-labelledby="ag-cert-dialog-title" onClose={() => { setSelected(null); triggerRef.current?.focus(); }} onClick={event => { if (event.target === event.currentTarget) close(); }}>
        {selected && <div className="ag-cert-dialog-inner">
          <div className="ag-cert-dialog-top"><div><span className="ag-micro">{selected.issuer} / {selected.type}</span><h3 id="ag-cert-dialog-title">{selected.title}</h3></div><button type="button" className="ag-cert-close" onClick={close} aria-label="Close certificate preview" autoFocus>×</button></div>
          <img src={certificateImage(selected.image)} alt={`${selected.title} certificate, full size`} />
          <div className="ag-cert-dialog-bottom"><span>{selected.date} · {selected.detail}</span><a href={certificateImage(selected.image)} target="_blank" rel="noopener noreferrer">Open original image ↗</a>{selected.verificationUrl && <a href={selected.verificationUrl} target="_blank" rel="noopener noreferrer">Verify credential ↗</a>}</div>
        </div>}
      </dialog>
    </section>
  );
}

// Add only confirmed professional memberships, e.g. {name, role, period, url}.
const memberships = [];
const milestones = [
  { id: 'ucsc', category: 'Education', date: 'Currently studying', title: 'Computer Science undergraduate', organization: 'University of Colombo School of Computing (UCSC)', text: 'Developing foundations in programming, algorithms, software engineering, operating systems, networks and distributed systems.' },
  ...certificates.map(cert => ({ id: cert.id, category: cert.type.startsWith('CTF') ? 'Competitions' : 'Courses', date: cert.date, title: cert.title, organization: cert.issuer, text: cert.description, detail: cert.detail })),
];
function LearningTimeline() {
  const [filter, setFilter] = React.useState('All');
  const visible = milestones.filter(item => filter === 'All' || item.category === filter);
  return <section className="ag-timeline-section" aria-labelledby="ag-timeline-heading">
    <div className="ag-detail-heading"><div><p className="ag-micro">02 / EDUCATION &amp; LEARNING</p><h3 id="ag-timeline-heading">A journey of continuous learning.</h3></div><span className="ag-detail-meta">{visible.length} milestones</span></div>
    <p className="ag-cert-intro">Explore my academic studies, courses and hands-on challenges. Select a category, then expand a milestone.</p>
    <div className="ag-timeline-filters" role="group" aria-label="Filter learning milestones">
      {['All','Education','Courses','Competitions'].map(category => <button key={category} type="button" aria-pressed={filter === category} onClick={() => setFilter(category)}>{category}</button>)}
    </div>
    <ol className="ag-timeline" key={filter}>
      {visible.map(item => <li key={item.id}><details className="ag-timeline-card"><summary><div><span className="ag-detail-meta">{item.date} · {item.category}</span><h4>{item.title}</h4><p>{item.organization}</p></div><span className="ag-timeline-plus" aria-hidden="true">+</span></summary><div className="ag-timeline-content"><p>{item.text}</p>{item.detail && <span className="ag-project-type">{item.detail}</span>}</div></details></li>)}
    </ol>
  </section>;
}
function Competitions() {
  const entries = certificates.filter(cert => cert.type.startsWith('CTF'));
  return <section aria-labelledby="ag-competition-heading" className="ag-timeline-section">
    <div className="ag-detail-heading"><div><p className="ag-micro">04 / COMPETITIONS &amp; CHALLENGES</p><h3 id="ag-competition-heading">Learning under real constraints.</h3></div></div>
    <div className="ag-detail-grid">{entries.map(cert => <article key={cert.id} className="ag-detail-panel"><span className="ag-detail-meta">{cert.issuer} · {cert.date}</span><h4>{cert.title}</h4><span className="ag-project-type">{cert.type} · {cert.detail}</span><p>{cert.description}</p></article>)}</div>
  </section>;
}
function Memberships() {
  if (!memberships.length) return null;
  return <section className="ag-timeline-section" aria-labelledby="ag-members-heading"><div className="ag-detail-heading"><div><p className="ag-micro">PROFESSIONAL COMMUNITY</p><h3 id="ag-members-heading">Memberships &amp; affiliations</h3></div></div><div className="ag-focus-grid">{memberships.map(item => <article className="ag-detail-panel" key={item.name}><h4>{item.name}</h4><p>{item.role} · {item.period}</p>{item.url && <a className="ag-verify" href={item.url} target="_blank" rel="noopener noreferrer">Organization ↗</a>}</article>)}</div></section>;
}

// Home publishes this event when its theme changes. Storage also supports reloads and separate tabs.
const themeKey = 'portfolio-home-aurora-theme';
function readAboutTheme() {
  if (typeof window === 'undefined') return 'night';
  const current = document.getElementById('home')?.getAttribute('data-home-theme');
  if (current === 'day' || current === 'night') return current;
  try { return localStorage.getItem(themeKey) === 'day' ? 'day' : 'night'; } catch { return 'night'; }
}

const approach = [
  ['Understand', 'Identify the problem and clarify what users need.'],
  ['Design', 'Plan the structure, workflows and user experience.'],
  ['Build', 'Develop reusable components and practical functionality.'],
  ['Improve', 'Test, refine and learn from feedback.'],
];

const sparks = [[7,15],[19,79],[31,12],[43,85],[56,26],[68,89],[79,16],[91,42],[96,73],[12,48],[52,6],[84,64]];

function trackPointer(event, tilt = false) {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const el = event.currentTarget;
  const rect = el.getBoundingClientRect();
  if (!rect.width || !rect.height) return;
  const x = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
  const y = Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height));
  el.style.setProperty('--glow-x', `${x * 100}%`);
  el.style.setProperty('--glow-y', `${y * 100}%`);
  if (tilt) {
    el.style.setProperty('--rx', `${(0.5 - y) * 7}deg`);
    el.style.setProperty('--ry', `${(x - 0.5) * 7}deg`);
  }
}
function resetTilt(event) {
  event.currentTarget.style.setProperty('--rx', '0deg');
  event.currentTarget.style.setProperty('--ry', '0deg');
}

// Animate only while visible. The content never depends on the observer to be shown.
export default class About extends React.Component {
  state = { paused: false, inView: true, entered: false, theme: readAboutTheme() };
  syncTheme = event => { if (event.type === "storage" && event.key !== themeKey && event.key !== null) return; this.setState({ theme: event.type === "storage" ? (event.newValue === "day" ? "day" : "night") : event.detail === "day" || event.detail === "night" ? event.detail : readAboutTheme() }); };
  section = null;
  observer = null;

  componentDidMount() {
    window.addEventListener("portfolio-theme-change", this.syncTheme);
    window.addEventListener("storage", this.syncTheme);
    this.syncTheme({ type: "mount" });
    if (typeof IntersectionObserver !== 'undefined' && this.section) {
      this.observer = new IntersectionObserver(([entry]) => {
        this.setState(previous => ({
          inView: entry.isIntersecting,
          entered: previous.entered || entry.isIntersecting,
        }));
      }, { threshold: 0 });
      this.observer.observe(this.section);
    } else {
      this.setState({ entered: true });
    }
  }
  componentWillUnmount() {
    window.removeEventListener("portfolio-theme-change", this.syncTheme);
    window.removeEventListener("storage", this.syncTheme);
    if (this.observer) this.observer.disconnect();
  }

  render() {
    const { paused, inView, entered, theme } = this.state;
    return (
      <section id="about" data-about-theme={theme} ref={node => { this.section = node; }} aria-labelledby="about-heading"
        className={`page-section about-section about-page about-green-v3${paused ? ' about-paused' : ''}${inView ? '' : ' about-offscreen'}${entered ? ' about-entered' : ''}`}
        onMouseMove={event => { if (!paused) trackPointer(event); }}>
        <div className="ag-scene" aria-hidden="true">
          <div className="ag-orb ag-orb-one" /><div className="ag-orb ag-orb-two" />
          <div className="ag-grid" /><div className="ag-beam" /><div className="ag-cursor" />
          <svg className="ag-circuits" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice">
            <path d="M0 180H150L235 95H420L515 190H735" />
            <path d="M1200 330H1095L1010 245H830L760 315H605" />
            <path d="M0 670H210L280 600H475L545 530H670" />
            <path d="M1200 695H1050L980 625H845L765 705H620" />
            {[ [150,180],[420,95],[1010,245],[830,245],[280,600],[545,530],[980,625],[765,705] ].map(([x,y],i) => <circle key={i} cx={x} cy={y} r="3" style={{animationDelay: `${i * -.5}s`}} />)}
          </svg>
          {sparks.map(([x,y],i) => <i key={i} className="ag-spark" style={{left:`${x}%`,top:`${y}%`,animationDelay:`${-i * .8}s`,animationDuration:`${6+i%4}s`}} />)}
        </div>
        <div className="ag-shell">
          <div className="ag-top">
            <p className="about-eyebrow"><span className="ag-dot" aria-hidden="true" /> About me <span className="ag-index">/ 01</span></p>
            <button className="ag-pause" type="button" aria-pressed={paused} onClick={() => this.setState(s => ({paused: !s.paused}))}>
              <span aria-hidden="true">{paused ? '▶' : 'Ⅱ'}</span> {paused ? 'Resume effects' : 'Pause effects'}
            </button>
          </div>
          <div className="ag-layout">
            <div className="about-left ag-reveal" style={{'--delay':'0ms'}}>
              <h2 id="about-heading" className="about-heading">Curiosity into code.<span className="about-heading-italic">Ideas into impact.</span></h2>
              <p className="ag-intro">Computer Science undergraduate · Aspiring software developer</p>
              <p className="about-para">I'm Dumindu Dinusara, a Computer Science undergraduate at UCSC, Sri Lanka. I enjoy building user-focused applications and exploring how software can be more reliable and secure.</p>
              <div className="ag-profile-facts"><div><span>EDUCATION</span><strong>Computer Science · UCSC</strong></div><div><span>FOCUS</span><strong>Software development &amp; cybersecurity</strong></div><div><span>LOCATION</span><strong>Sri Lanka</strong></div></div>
              <div className="ag-topics" aria-label="Areas of interest">
                {['Full-stack development', 'UI / UX', 'Cybersecurity', 'Software engineering'].map((topic,i) => <span key={topic} style={{'--delay':`${i * 120}ms`}}><i aria-hidden="true" />{topic}</span>)}
              </div>
              <blockquote className="about-quote"><span className="ag-quote-mark" aria-hidden="true">“</span> Build with purpose, learn with curiosity, and make every line of code count.</blockquote>
              <div className="ag-actions">
                <a className="ag-primary" href="#projects">Explore my work <span aria-hidden="true">↗</span></a>
                <a className="ag-secondary" href="#contact">Let's connect <span aria-hidden="true">→</span></a>
              </div>
            </div>
            <div className="ag-right">
              <div className="ag-status ag-reveal" style={{'--delay':'100ms'}}>
                <div className="ag-radar" aria-hidden="true"><div className="ag-radar-ring"/><div className="ag-radar-sweep"/><div className="ag-radar-core">&lt;/&gt;</div></div>
                <div className="ag-status-copy"><span className="ag-micro">DEVELOPER MINDSET</span><strong>Always learning. Always building.</strong><span className="ag-status-line"><span className="ag-dot" aria-hidden="true"/> Continuous improvement</span></div>
                <div className="ag-signal" aria-hidden="true">{[1,2,3,4,5,6].map((n) => <i key={n} style={{animationDelay:`${n * -.15}s`}}/>)}</div>
              </div>
              <div className="about-right">
                {features.map((feature,index) => (
                  <article key={feature.title} className="ag-card-frame ag-reveal" style={{'--delay':`${180+index*95}ms`}} onMouseMove={e => { if (!paused) trackPointer(e,true); }} onMouseLeave={resetTilt}>
                    <div className="about-card">
                      <span className="ag-card-num" aria-hidden="true">0{index+1}</span><span className="ag-card-shine" aria-hidden="true"/><span className="ag-card-trace" aria-hidden="true"/>
                      <div className="about-card-icon"><span className="ag-icon-ring" aria-hidden="true"/>{feature.icon}</div>
                      <h3 className="about-card-title">{feature.title}</h3><p className="about-card-text">{feature.description}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
          <div className="ag-details">
            <LearningTimeline />
            <article className="ag-detail-panel ag-career-panel">
              <p className="ag-micro">03 / CAREER AMBITIONS</p><h3>Building toward my next chapter.</h3>
              <p>My goal is to grow into a versatile software developer, contribute to collaborative teams and build reliable, user-focused applications with a security-conscious mindset.</p>
              <div className="ag-goals">{['Strengthen full-stack engineering skills','Explore secure and scalable system design','Learn through practical experience and collaboration'].map(goal => <div key={goal}><span aria-hidden="true">✓</span>{goal}</div>)}</div>
              <a className="ag-verify" href="#contact">Connect with me ↗</a>
            </article>
            <Competitions />
            <CertificateGallery paused={paused} />
            <Memberships />
            <div className="ag-detail-heading"><div><p className="ag-micro">06 / TECHNICAL INTERESTS</p><h3>What I enjoy exploring</h3></div><a href="#skills">View my skills <span aria-hidden="true">↗</span></a></div>
            <div className="ag-focus-grid">
              {focusAreas.map(area => <article className="ag-detail-panel ag-mini-card" key={area.title}><span className="ag-detail-meta">FIELD / {area.number}</span><h4>{area.title}</h4><p>{area.description}</p><div className="ag-topics">{area.tags.map(tag => <span key={tag}>{tag}</span>)}</div></article>)}
            </div>
            <article className="ag-detail-panel ag-work-link"><div><p className="ag-micro">LEARNING BY BUILDING</p><h3>See my ideas in practice.</h3><p>Explore my five projects, technologies and development work in the dedicated Projects section.</p></div><a className="ag-verify" href="#projects">Explore projects ↗</a></article>
            <div className="ag-detail-panel ag-process-panel">
              <p className="ag-micro">07 / DEVELOPMENT APPROACH</p><h3>How I turn ideas into solutions</h3>
              <ol className="ag-process">{approach.map(([title,description],index) => <li key={title}><span className="ag-step" aria-hidden="true">0{index+1}</span><h4>{title}</h4><p>{description}</p></li>)}</ol>
            </div>
          </div>
          <div className="ag-footer" aria-hidden="true"><span>DESIGN <i/> DEVELOP <i/> IMPROVE</span><div className="ag-footer-track"><i/></div><span>CODE / CREATIVITY</span></div>
        </div>
      </section>
    );
  }
}
