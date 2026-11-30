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

const selectedWork = [
  { name: 'CampusStay', type: 'Academic group project · In progress', description: 'Designing a platform for student accommodation, booking workflows, maintenance requests and meal subscriptions. My learning includes requirements, system modeling and PHP/MySQL development.' },
  { name: 'Network Traffic Triage Tool', type: 'Educational cybersecurity project', description: 'Exploring local analysis of Wireshark CSV exports to summarize network activity and highlight patterns worth investigating. Unusual traffic is not treated as proof of an attack.' },
  { name: 'QuorumSeat', type: 'Academic distributed systems project', description: 'Exploring replicated seat reservations, majority-based decisions, leader elections and fault tolerance through a five-node educational cluster.' },
  { name: 'CyberSentinel', type: 'Security operations demonstration', description: 'Analyzing imported security telemetry, reviewing threat alerts, investigating incidents and summarizing network activity using demonstration data.' },
  { name: 'TrustCert', type: 'Credential verification demonstration', description: 'Exploring digitally signed certificate issuance, public authenticity and status verification, and institutional audit workflows.' },
];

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
  state = { paused: false, inView: true, entered: false };
  section = null;
  observer = null;

  componentDidMount() {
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
    if (this.observer) this.observer.disconnect();
  }

  render() {
    const { paused, inView, entered } = this.state;
    return (
      <section id="about" ref={node => { this.section = node; }} aria-labelledby="about-heading"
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
              <p className="about-para">I'm Dumindu Dinusara, a Computer Science undergraduate at the University of Colombo School of Computing (UCSC), Sri Lanka. I'm passionate about software engineering and creating digital experiences that combine thoughtful design with practical functionality.</p>
              <p className="about-para">I enjoy working across the frontend and backend, from responsive interfaces to application logic, databases and APIs. My interest in cybersecurity also encourages me to think about how software handles data, how networks behave, and how systems can be made more reliable and secure.</p>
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
            <div className="ag-detail-grid">
              <article className="ag-detail-panel">
                <p className="ag-micro ag-detail-label"><span className="ag-dot" aria-hidden="true"/> 02 / EDUCATION</p>
                <h3>My academic journey</h3>
                <div className="ag-education">
                  <div className="ag-edu-icon" aria-hidden="true"><svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M3 12L16 5L29 12L16 19Z M8 15V23Q16 29 24 23V15 M29 12V23" strokeLinejoin="round"/></svg></div>
                  <div><span className="ag-detail-meta">UNDERGRADUATE STUDIES</span><h4>Computer Science</h4><p>University of Colombo School of Computing (UCSC)</p><p className="ag-detail-meta">Sri Lanka · Currently studying</p></div>
                </div>
                <p>My academic work covers programming, algorithms, data structures, software engineering, operating systems, computer networks and distributed systems. I use practical assignments and group projects to connect theory with real development challenges.</p>
              </article>
              <article className="ag-detail-panel">
                <p className="ag-micro ag-detail-label"><span className="ag-dot" aria-hidden="true"/> 03 / DIRECTION</p>
                <h3>What drives me</h3>
                <p>I want to grow into a versatile software developer who can build reliable applications, design engaging interfaces and approach technology with a security-conscious mindset.</p>
                <div className="ag-goals">
                  {['Strengthen full-stack development skills', 'Explore secure and scalable software design', 'Contribute to collaborative, useful projects', 'Keep learning through practical experiments'].map(goal => <div key={goal}><span aria-hidden="true">✓</span>{goal}</div>)}
                </div>
              </article>
            </div>
            <div className="ag-detail-heading"><div><p className="ag-micro">04 / TECHNICAL INTERESTS</p><h3>What I enjoy exploring</h3></div><a href="#skills">View my skills <span aria-hidden="true">↗</span></a></div>
            <div className="ag-focus-grid">
              {focusAreas.map(area => <article className="ag-detail-panel ag-mini-card" key={area.title}><span className="ag-detail-meta">FIELD / {area.number}</span><h4>{area.title}</h4><p>{area.description}</p><div className="ag-topics">{area.tags.map(tag => <span key={tag}>{tag}</span>)}</div></article>)}
            </div>
            <div className="ag-detail-heading"><div><p className="ag-micro">05 / LEARNING BY BUILDING</p><h3>Projects that shape my journey</h3></div><a href="#projects">Explore projects <span aria-hidden="true">↗</span></a></div>
            <div className="ag-focus-grid">
              {selectedWork.map((work,index) => <article className="ag-detail-panel ag-mini-card" key={work.name}><span className="ag-detail-meta">PROJECT / 0{index+1}</span><h4>{work.name}</h4><span className="ag-project-type">{work.type}</span><p>{work.description}</p></article>)}
            </div>
            <div className="ag-detail-panel ag-process-panel">
              <p className="ag-micro">06 / DEVELOPMENT APPROACH</p><h3>How I turn ideas into solutions</h3>
              <ol className="ag-process">{approach.map(([title,description],index) => <li key={title}><span className="ag-step" aria-hidden="true">0{index+1}</span><h4>{title}</h4><p>{description}</p></li>)}</ol>
            </div>
          </div>
          <div className="ag-footer" aria-hidden="true"><span>DESIGN <i/> DEVELOP <i/> IMPROVE</span><div className="ag-footer-track"><i/></div><span>CODE / CREATIVITY</span></div>
        </div>
      </section>
    );
  }
}
