import React, { useEffect, useRef, useState } from "react";
import { socialLinks } from "../data/socialLinks";
import "./HomeAnimations.css";

const baseUrl = import.meta.env.BASE_URL;
const roles = ["Frontend Developer", "Backend Developer", "Designer", "Content Creator"];
// Decorative terminal examples cycle without requesting data or contacting an API.
const codeExamples = [
  { name: "focus", value: '["React", "UI/UX", "Web Apps"]' },
  { name: "stack", value: '["Vite", "Express", "MongoDB"]' },
  { name: "mission", value: '"Design • Build • Improve"' },
];
const technologies = ["React", "JavaScript", "Responsive UI", "Node.js", "MongoDB"];

// Stable, evenly scattered points: no random changes during React renders.
// The first visible subset also covers the full section on smaller screens.
const heroParticles = Array.from({ length: 96 }, (_, index) => {
  const n = index + 1;
  const fraction = value => value % 1;
  const size = index % 9 === 0 ? 4.5 : index % 3 === 0 ? 3 : 1.8;
  const duration = 9 + (index * 7 % 15);
  return {
    "--dot-x": `${(2 + 96 * fraction(n * 0.61803398875)).toFixed(2)}%`,
    "--dot-y": `${(1 + 97 * fraction(n * 0.41421356237)).toFixed(2)}%`,
    "--dot-size": `${size}px`,
    "--dot-alpha": index % 9 === 0 ? 0.85 : index % 3 === 0 ? 0.62 : 0.36,
    "--dot-color": index % 5 === 0 ? "#0db98b" : "#4aa60d",
    "--dot-duration": `${duration}s`,
    "--dot-delay": `${(-duration * fraction(n * 0.73205080757)).toFixed(2)}s`,
    "--dot-drift": `${(index % 2 ? 1 : -1) * (12 + index * 13 % 40)}px`,
    "--dot-lift": `${55 + index * 17 % 105}px`,
  };
});



const socialIcons = {
  GitHub: (
    <path d="M12 .3A12 12 0 0 0 0 12.3c0 5.3 3.4 9.8 8.2 11.4.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.5-1.4-1.3-1.8-1.3-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.4 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2 0-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 24 12.3 12 12 0 0 0 12 .3z" />
  ),
  LinkedIn: (
    <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.95v5.66H9.36V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.55V9h3.57v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45C23.2 24 24 23.23 24 22.28V1.72C24 .77 23.2 0 22.22 0z" />
  ),
  Twitter: (
    <path d="M23.95 4.57a10 10 0 0 1-2.82.77 4.96 4.96 0 0 0 2.16-2.72c-.95.56-2 .96-3.12 1.19a4.92 4.92 0 0 0-8.38 4.49A13.96 13.96 0 0 1 1.64 3.16a4.92 4.92 0 0 0 1.52 6.57 4.9 4.9 0 0 1-2.23-.61v.06a4.92 4.92 0 0 0 3.95 4.83 4.94 4.94 0 0 1-2.22.08 4.93 4.93 0 0 0 4.6 3.42A9.87 9.87 0 0 1 0 19.54a13.94 13.94 0 0 0 7.55 2.21c9.06 0 14.01-7.5 14.01-14.01 0-.21 0-.42-.02-.63A10 10 0 0 0 24 4.59l-.05-.02z" />
  ),
  YouTube: (
    <path d="M23.5 6.2a3.02 3.02 0 0 0-2.12-2.13C19.54 3.6 12 3.6 12 3.6s-7.54 0-9.38.47A3.02 3.02 0 0 0 .5 6.2 31.6 31.6 0 0 0 0 12a31.6 31.6 0 0 0 .5 5.8 3.02 3.02 0 0 0 2.12 2.13C4.46 20.4 12 20.4 12 20.4s7.54 0 9.38-.47a3.02 3.02 0 0 0 2.12-2.13A31.6 31.6 0 0 0 24 12a31.6 31.6 0 0 0-.5-5.8zM9.75 15.52V8.48L15.82 12l-6.07 3.52z" />
  ),
};

function SocialLink({ label, index = 0 }) {
  const url = socialLinks[label];
  const icon = (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      {socialIcons[label]}
    </svg>
  );

  if (!url) {
    return (
      <span
        className="social-icon is-placeholder"
        style={{ "--social-index": index }}
        title={`Add your ${label} URL in src/data/socialLinks.js`}
        aria-label={`${label} link not yet configured`}
      >
        {icon}
      </span>
    );
  }

  return (
    <a
      className="social-icon"
      style={{ "--social-index": index }}
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      title={label}
    >
      {icon}
    </a>
  );
}

// Local, predefined commands only: no shell execution, network calls, or eval.
const terminalReplies = new Map([
  ["help", "Available commands: whoami, interests, mindset, learning, help, clear"],
  ["whoami", "Dumindu Dinusara — Computer Science undergraduate at UCSC, Sri Lanka."],
  ["interests", "Full-stack development / UI & UX / Cybersecurity / Computer networks"],
  ["mindset", "Stay curious. Write readable code. Design for people. Learn from mistakes."],
  ["learning", "Exploring algorithms, software engineering, operating systems and secure systems."],
]);
const principles = [
  { number: "01", symbol: "< />", title: "Clarity over complexity", body: "Keep code readable, purposeful and easy to improve." },
  { number: "02", symbol: "◎", title: "Design for people", body: "Make digital experiences accessible, intuitive and thoughtful." },
  { number: "03", symbol: "⌁", title: "Think securely", body: "Consider privacy, reliability and security throughout development." },
  { number: "04", symbol: "↗", title: "Never stop learning", body: "Explore new ideas, experiment, reflect and improve continuously." },
];

function DeveloperTerminal() {
  const [command, setCommand] = useState("");
  const [history, setHistory] = useState([]);
  const historyRef = useRef(null);
  useEffect(() => {
    const log = historyRef.current;
    if (log) log.scrollTop = log.scrollHeight;
  }, [history]);
  function run(raw) {
    const text = raw.trim().toLowerCase();
    if (!text) return;
    setCommand("");
    if (text === "clear") { setHistory([]); return; }
    const answer = terminalReplies.get(text) || "Unknown command. Try help to see available commands.";
    setHistory(previous => [...previous.slice(-5), { command: text, answer }]);
  }
  return (
    <div className="hero-v9-terminal">
      <div className="hero-v9-windowbar"><span className="hero-v9-dots" aria-hidden="true"><i/><i/><i/></span><span>developer@portfolio: ~</span><span className="hero-v9-local">LOCAL</span></div>
      <div className="hero-v9-terminal-body">
        <div className="hero-v9-history" ref={historyRef} role="log" aria-live="polite" aria-relevant="additions text">
          <p className="hero-v9-welcome">Welcome to my digital space.</p>
          <p>Explore my interests with the commands below.</p>
          {history.map((line, i) => <div key={`${i}-${line.command}`} className="hero-v9-result"><p><b>❯</b> {line.command}</p><p>{line.answer}</p></div>)}
        </div>
        <form className="hero-v9-command" onSubmit={event => { event.preventDefault(); run(command); }}>
          <span aria-hidden="true">❯</span>
          <input aria-label="Terminal command" value={command} maxLength={80} onChange={event => setCommand(event.target.value)} placeholder="Type a command..." autoComplete="off" spellCheck={false}/>
          <button type="submit">Run ↵</button>
        </form>
        <div className="hero-v9-commands" role="group" aria-label="Terminal shortcuts">
          {["whoami", "interests", "mindset", "learning", "help", "clear"].map(item => <button key={item} type="button" onClick={() => run(item)}>{item}</button>)}
        </div>
        <p className="hero-v9-note">Interactive profile demo · no real shell or remote connection.</p>
      </div>
    </div>
  );
}

function LogicLab() {
  const [a, setA] = useState(true);
  const [b, setB] = useState(false);
  const [gate, setGate] = useState("XOR");
  const output = gate === "AND" ? a && b : gate === "OR" ? a || b : a !== b;
  const descriptions = { AND: "Output is 1 only when both inputs are 1.", OR: "Output is 1 when at least one input is 1.", XOR: "Output is 1 when the inputs are different." };
  return (
    <div className="hero-v9-logic">
      <div className="hero-v9-windowbar"><span className="hero-v9-dots" aria-hidden="true"><i/><i/><i/></span><span>digital logic / signal lab</span><span className="hero-v9-local">SIM</span></div>
      <div className="hero-v9-logic-body">
        <p className="hero-v9-mini-title">Experiment with binary logic</p>
        <div className="hero-v9-gates" role="group" aria-label="Logic gate">
          {["AND", "OR", "XOR"].map(item => <button key={item} type="button" aria-pressed={gate === item} onClick={() => setGate(item)}>{item}</button>)}
        </div>
        <div className="hero-v9-circuit" aria-hidden="true">
          <svg viewBox="0 0 360 192" fill="none">
            <g className="hero-v9-grid">{Array.from({length: 13}, (_, i) => <path key={`v${i}`} d={`M${i*30} 0V192`}/>)}{Array.from({length: 7}, (_, i) => <path key={`h${i}`} d={`M0 ${i*30}H360`}/>)}</g>
            <path className={`hero-v9-trace${a ? " is-on" : ""}`} d="M44 53H94L116 75H137"/>
            <path className={`hero-v9-trace${b ? " is-on" : ""}`} d="M44 139H94L116 117H137"/>
            <path className={`hero-v9-trace${output ? " is-on" : ""}`} d="M222 96H316"/>
            <path className={`hero-v9-packet${a ? " is-on" : ""}`} d="M44 53H94L116 75H137"/>
            <path className={`hero-v9-packet${b ? " is-on" : ""}`} d="M44 139H94L116 117H137"/>
            <path className={`hero-v9-packet${output ? " is-on" : ""}`} d="M222 96H316"/>
            <g className="hero-v9-chip"><rect x="137" y="54" width="85" height="84" rx="13"/><rect x="145" y="62" width="69" height="68" rx="9"/><text x="179.5" y="102" textAnchor="middle">{gate}</text></g>
            {[{x:44,y:53,on:a,value:"A"},{x:44,y:139,on:b,value:"B"},{x:316,y:96,on:output,value:"Q"}].map(node => <g key={node.value} className={`hero-v9-node${node.on ? " is-on" : ""}`}><circle cx={node.x} cy={node.y} r="16"/><circle cx={node.x} cy={node.y} r="6"/><text x={node.x} y={node.y-24} textAnchor="middle">{node.value}</text><text x={node.x} y={node.y+33} textAnchor="middle">{node.on ? "1" : "0"}</text></g>)}
          </svg>
        </div>
        <div className="hero-v9-switches">
          <button type="button" aria-pressed={a} onClick={() => setA(value => !value)}>Input A <strong>{Number(a)}</strong></button>
          <button type="button" aria-pressed={b} onClick={() => setB(value => !value)}>Input B <strong>{Number(b)}</strong></button>
          <div className={`hero-v9-output${output ? " is-on" : ""}`} role="status">Output <strong>{Number(output)}</strong></div>
        </div>
        <p className="hero-v9-note">{descriptions[gate]} Toggle inputs to see the result.</p>
      </div>
    </div>
  );
}

// Decorative, interactive generative art. No network or external animation library.
const kineticModes = [
  { id: "wave", label: "Wave", number: "01", title: "Rhythm in motion", detail: "Layered curves create a flowing digital landscape." },
  { id: "orbit", label: "Orbit", number: "02", title: "Order in motion", detail: "Elliptical paths and orbiting points form a luminous system." },
  { id: "mesh", label: "Mesh", number: "03", title: "Connected by design", detail: "A network of nodes sends light through connected paths." },
];
const meshPoints = [[55,128],[127,55],[158,204],[234,109],[302,44],[333,226],[418,138],[487,62],[555,212],[614,107],[665,160]];
const meshEdges = [[0,1],[0,2],[1,2],[1,3],[2,3],[2,5],[3,4],[3,5],[3,6],[4,6],[4,7],[5,6],[5,8],[6,7],[6,8],[6,9],[7,9],[8,9],[8,10],[9,10]];
function KineticCanvas({ motionOff }) {
  const [mode, setMode] = useState("wave");
  const [inView, setInView] = useState(true);
  const canvasRef = useRef(null);
  const active = kineticModes.find(item => item.id === mode);
  useEffect(() => {
    const element = canvasRef.current;
    if (!element || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { rootMargin: "120px" });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return (
    <section className="hero-v9-panel hero-v12-studio" aria-labelledby="hero-v12-title">
      <div className="hero-v9-heading">
        <p className="hero-v9-kicker"><i aria-hidden="true"/> 00 / KINETIC STUDIO</p>
        <h2 id="hero-v12-title">Code meets <span>creative motion.</span></h2>
        <p>An interactive study of geometry, rhythm and connected systems. Choose a visual mode and explore a little digital art.</p>
      </div>
      <div ref={canvasRef} className={`hero-v12-art${!inView || motionOff ? " is-still" : ""}`}>
        <div className="hero-v12-art-header"><span><i aria-hidden="true"/> GENERATIVE CANVAS</span><span>MODE / {active.number}</span></div>
        <div className="hero-v12-visual" key={mode}>
          <svg viewBox="0 0 720 270" role="img" aria-label={`${active.label} abstract geometric animation`}>
            <defs>
              <linearGradient id="hero-v12-ink" x1="0" x2="1" y1="0" y2="1"><stop stopColor="#78ddc5"/><stop offset=".5" stopColor="#b6f98a"/><stop offset="1" stopColor="#e0ffc7"/></linearGradient>
              <radialGradient id="hero-v12-glow"><stop stopColor="#b6f98a" stopOpacity=".15"/><stop offset="1" stopColor="#b6f98a" stopOpacity="0"/></radialGradient>
            </defs>
            <ellipse cx="360" cy="135" rx="315" ry="130" fill="url(#hero-v12-glow)"/>
            <g className="hero-v12-grid" fill="none">{Array.from({length:19},(_,i)=><path key={`x${i}`} d={`M${i*40} 0V270`}/>)}{Array.from({length:8},(_,i)=><path key={`y${i}`} d={`M0 ${i*40}H720`}/>)}</g>
            {mode === "wave" && <g fill="none" stroke="url(#hero-v12-ink)">
              {Array.from({length:11},(_,i)=><path key={i} className="hero-v12-wave" style={{"--phase":i,"--wave-opacity":0.28+i*.06}} d={`M-20 ${60+i*14} C150 ${-35+i*16} 205 ${280-i*9} 360 ${135+i*3} S570 ${35+i*9} 740 ${115+i*10}`}/>)}
              <path className="hero-v12-travel" d="M-20 130 C150 45 205 235 360 150 S570 80 740 165" pathLength="100"/>
            </g>}
            {mode === "orbit" && <g fill="none" stroke="url(#hero-v12-ink)">
              <circle cx="360" cy="135" r="39" className="hero-v12-core"/><circle cx="360" cy="135" r="23" className="hero-v12-core inner"/>
              {[[-26,190,76],[26,190,76],[0,253,103]].map(([angle,rx,ry],i)=><g key={i} transform={`rotate(${angle} 360 135)`}><ellipse cx="360" cy="135" rx={rx} ry={ry} className="hero-v12-orbit"/><ellipse cx="360" cy="135" rx={rx} ry={ry} pathLength="100" className="hero-v12-travel" style={{"--phase":i*2}}/></g>)}
              <path d="M348 135h24M360 123v24" strokeWidth="1.6"/>
            </g>}
            {mode === "mesh" && <g fill="none" stroke="url(#hero-v12-ink)">
              {meshEdges.map(([a,b],i)=><g key={i}><path className="hero-v12-edge" d={`M${meshPoints[a].join(" ")}L${meshPoints[b].join(" ")}`}/>{i%3===0&&<path className="hero-v12-travel" style={{"--phase":i*.3}} pathLength="100" d={`M${meshPoints[a].join(" ")}L${meshPoints[b].join(" ")}`}/>}</g>)}
              {meshPoints.map(([x,y],i)=><g key={i}><circle className="hero-v12-node-ring" style={{"--phase":i*.4}} cx={x} cy={y} r="10"/><circle cx={x} cy={y} r="3" fill="#b6f98a" stroke="none"/></g>)}
            </g>}
          </svg>
        </div>
        <div className="hero-v12-art-footer">
          <div aria-live="polite"><h3>{active.title}</h3><p>{active.detail}</p></div>
          <div className="hero-v12-modes" role="group" aria-label="Kinetic canvas visual mode">
            {kineticModes.map(item=><button type="button" key={item.id} aria-pressed={mode===item.id} onClick={()=>setMode(item.id)}>{item.label}</button>)}
          </div>
        </div>
      </div>
      <p className="hero-v12-caption">Original geometric illustrations · local visual simulation · use Pause effects to stop motion.</p>
    </section>
  );
}

const toolkit = [
  { name:"React", type:"Frontend", detail:"Reusable components and responsive application interfaces." },
  { name:"JavaScript", type:"Programming", detail:"Interactive interfaces, application logic and browser-based tools." },
  { name:"HTML & CSS", type:"Frontend", detail:"Accessible page structure, layout and responsive styling." },
  { name:"Node.js", type:"Backend", detail:"Server-side JavaScript and API development." },
  { name:"PHP", type:"Backend", detail:"Server-side web applications and MVC architecture." },
  { name:"MySQL", type:"Database", detail:"Relational data modeling and SQL queries." },
  { name:"MongoDB", type:"Database", detail:"Document-based application data and backend integration." },
  { name:"Git", type:"Development", detail:"Version control and collaborative development workflows." },
  { name:"Linux", type:"Systems", detail:"Command-line tools, operating systems and practical labs." },
  { name:"Wireshark", type:"Cybersecurity", detail:"Network packet inspection and educational traffic analysis." },
  { name:"C / C++", type:"Programming", detail:"Algorithms, data structures and object-oriented programming." },
];
const TAU = Math.PI * 2;
const radians = degrees => degrees * Math.PI / 180;
function spherePoint(lat, lon, angle) {
  const x = Math.cos(lat) * Math.sin(lon + angle);
  const y = Math.sin(lat);
  const z = Math.cos(lat) * Math.cos(lon + angle);
  const tilt = .24;
  return { x:180 + 124*x, y:170 - 124*(y*Math.cos(tilt)-z*Math.sin(tilt)), z:y*Math.sin(tilt)+z*Math.cos(tilt) };
}
function wirePath(points) {
  return points.map((p,i)=>`${i ? 'L':'M'}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');
}
function TechnologyGlobe({ motionOff }) {
  const [angle,setAngle] = useState(0);
  const [selected,setSelected] = useState(0);
  const [inView,setInView] = useState(false);
  const [spin,setSpin] = useState(false);
  const [visible,setVisible] = useState(() => typeof document === 'undefined' || !document.hidden);
  const stage = useRef(null);
  useEffect(()=>{
    if (!stage.current) return;
    if (typeof IntersectionObserver === 'undefined') { setInView(true); return; }
    const observer = new IntersectionObserver(([entry])=>setInView(entry.isIntersecting),{threshold:.15});
    observer.observe(stage.current); return ()=>observer.disconnect();
  },[]);
  useEffect(()=>{
    const update=()=>setVisible(!document.hidden);
    document.addEventListener('visibilitychange',update);
    return ()=>document.removeEventListener('visibilitychange',update);
  },[]);
  useEffect(()=>{
    if (motionOff || !spin || !inView || !visible) return;
    // Slow, low-frequency rotation, limited to the visible globe.
    const timer=window.setInterval(()=>setAngle(a=>(a+.009)%TAU),50);
    return ()=>window.clearInterval(timer);
  },[motionOff,spin,inView,visible]);
  const nodes=toolkit.map((tech,i)=>{
    const lat=Math.asin(1-2*(i+.5)/toolkit.length);
    const lon=i*Math.PI*(3-Math.sqrt(5));
    return {...spherePoint(lat,lon,angle),i,lat,lon,tech};
  });
  const wire=[];
  for(let i=-3;i<=3;i++) {
    const lat=radians(i*22.5);
    wire.push(wirePath(Array.from({length:65},(_,j)=>spherePoint(lat,j*TAU/64,angle))));
  }
  for(let i=0;i<12;i++) {
    const lon=i*TAU/12;
    wire.push(wirePath(Array.from({length:33},(_,j)=>spherePoint(-Math.PI/2+j*Math.PI/32,lon,angle))));
  }
  function select(i) {
    setSelected(i); setSpin(false);
    const target=-nodes[i].lon;
    setAngle(((target%TAU)+TAU)%TAU);
  }
  function rotate(delta) { setSpin(false); setAngle(a=>(a+delta+TAU)%TAU); }
  return <section className="hero-v9-panel h16-tech" id="home-technology" aria-labelledby="h16-tech-title">
    <div className="hero-v9-heading h16-section-heading"><span className="hero-v9-kicker">00 / TECHNOLOGY EXPLORER</span><h2 id="h16-tech-title">A world of <span>possibilities.</span></h2><p>Explore the languages, tools and systems I work with and continue to learn.</p></div>
    <div className="h16-globe-layout">
      <div className="h16-globe-stage" ref={stage}>
        <svg viewBox="0 0 360 340" role="img" aria-label="Three-dimensional technology globe. Use the controls and technology buttons to explore.">
          <defs><radialGradient id="h16-globe-fill" cx="34%" cy="28%"><stop stopColor="var(--h16-accent)" stopOpacity=".16"/><stop offset="1" stopColor="var(--h16-accent)" stopOpacity=".015"/></radialGradient></defs>
          <circle cx="180" cy="170" r="150" className="h16-outer-ring"/><circle cx="180" cy="170" r="137" className="h16-outer-ring thin"/>
          <circle cx="180" cy="170" r="124" fill="url(#h16-globe-fill)" stroke="var(--h16-line)"/>
          <g fill="none" className="h16-wire">{wire.map((d,i)=><path key={i} d={d}/>)}</g>
          {[...nodes].sort((a,b)=>a.z-b.z).map(n=><g key={n.i} opacity={n.z<0?.2:.95} className={selected===n.i?'h16-node selected':'h16-node'} onClick={()=>select(n.i)}>
            <circle cx={n.x} cy={n.y} r={selected===n.i?12:8} className="h16-node-halo"/><circle cx={n.x} cy={n.y} r={selected===n.i?5:3.5} className="h16-node-core"/>
            {n.z>=0&&selected===n.i&&<text x={Math.max(53,Math.min(307,n.x))} y={n.y-17} textAnchor="middle" className="h16-node-label">{n.tech.name}</text>}
          </g>)}
          <path d="M180 10v12M180 318v12M20 170h12M328 170h12" stroke="var(--h16-accent)" strokeWidth="1.5" opacity=".7"/>
        </svg>
        <div className="h16-globe-controls" role="group" aria-label="Globe rotation controls">
          <button type="button" onClick={()=>rotate(-.45)} aria-label="Rotate globe left">←</button>
          <button type="button" aria-pressed={spin&&!motionOff} disabled={motionOff} onClick={()=>setSpin(v=>!v)}>{motionOff?'Motion paused':spin?'Pause rotation':'Auto rotate'}</button>
          <button type="button" onClick={()=>rotate(.45)} aria-label="Rotate globe right">→</button>
        </div>
        <label className="h16-range">Rotation <input type="range" min="0" max="360" step="1" value={Math.round(angle*180/Math.PI)%360} onChange={e=>{setSpin(false);setAngle(radians(Number(e.target.value)));}}/></label>
      </div>
      <div className="h16-tech-details">
        <div className="h16-tech-readout" aria-live="polite"><span className="h16-kicker">{toolkit[selected].type} / {String(selected+1).padStart(2,'0')}</span><h3>{toolkit[selected].name}</h3><p>{toolkit[selected].detail}</p></div>
        <div className="h16-tech-choices" role="group" aria-label="Choose a technology">{toolkit.map((tech,i)=><button key={tech.name} type="button" aria-pressed={selected===i} onClick={()=>select(i)}>{tech.name}</button>)}</div>
        <p className="h16-muted h16-small">Select a technology to bring its node forward. Rotate the globe using the arrows or slider.</p><a className="h16-text-link" href="#skills">Explore my skills <span aria-hidden="true">↗</span></a>
      </div>
    </div>
  </section>;
}

function DigitalPlayground({ motionOff }) {
  function scrollToTechnology() {
    const target = document.getElementById("home-technology");
    if (!target) return;
    // Stay on Home: do not change location.hash or trigger main navigation.
    const navbar = document.getElementById("navbar") || document.querySelector(".navbar");
    const offset = Math.max(0, navbar?.getBoundingClientRect().bottom || 0) + 20;
    const top = Math.max(0, window.scrollY + target.getBoundingClientRect().top - offset);
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top, behavior: motionOff || reduceMotion ? "instant" : "smooth" });
  }
  return (
    <div className="hero-v9-extension">
      <div className="h16-scroll-row">
        <button className="h16-scroll" type="button" aria-controls="home-technology" onClick={scrollToTechnology}>
          <span className="h16-mouse" aria-hidden="true"><i /></span>
          <span>Scroll to explore<small>Technology Explorer</small></span>
          <span className="h16-scroll-arrow" aria-hidden="true">↓</span>
        </button>
      </div>
      <TechnologyGlobe motionOff={motionOff} />
      <KineticCanvas motionOff={motionOff} />
      <section className="hero-v9-panel" aria-labelledby="hero-v9-playground-title">
        <div className="hero-v9-heading">
          <p className="hero-v9-kicker"><i aria-hidden="true"/> 01 / DIGITAL PLAYGROUND</p>
          <h2 id="hero-v9-playground-title">Beyond the screen. <span>Into the logic.</span></h2>
          <p>Technology is more than what we see. Explore a little of how I think, learn and interact with the digital world.</p>
        </div>
        <div className="hero-v9-labs"><DeveloperTerminal/><LogicLab/></div>
      </section>
      <section className="hero-v9-panel hero-v9-principles" aria-labelledby="hero-v9-principles-title">
        <div className="hero-v9-heading">
          <p className="hero-v9-kicker"><i aria-hidden="true"/> 02 / DEVELOPER MINDSET</p>
          <h2 id="hero-v9-principles-title">Built on curiosity. <span>Driven by purpose.</span></h2>
          <p>Four principles that guide the kind of developer I aspire to become.</p>
        </div>
        <div className="hero-v9-principle-grid">
          {principles.map(item => <article className="hero-v9-principle" key={item.number}><div className="hero-v9-principle-top"><span className="hero-v9-symbol" aria-hidden="true">{item.symbol}</span><span>{item.number} / 04</span></div><h3>{item.title}</h3><p>{item.body}</p></article>)}
        </div>
        <div className="hero-v9-manifesto"><div><span>THE NEXT CHAPTER</span><h3>Always a student of technology.</h3><p>Every question is a chance to understand something better.</p></div><a href="#about">More about me <span aria-hidden="true">↗</span></a></div>
      </section>
    </div>
  );
}

// Set to "open" only when actively seeking an internship; "closed" hides the link.
const internshipStatus = "enquire";
const homeThemeKey = "portfolio-home-aurora-theme";
export default function Home() {
  const [homeTheme, setHomeTheme] = useState(() => {
    try { return localStorage.getItem(homeThemeKey) === "day" ? "day" : "night"; }
    catch { return "night"; }
  });
  useEffect(() => {
    try { localStorage.setItem(homeThemeKey, homeTheme); } catch { /* Storage may be unavailable. */ }
    window.dispatchEvent(new CustomEvent("portfolio-theme-change", { detail: homeTheme }));
  }, [homeTheme]);
  useEffect(() => {
    const syncStoredTheme = event => {
      if (event.key === homeThemeKey || event.key === null) setHomeTheme(event.newValue === "day" ? "day" : "night");
    };
    window.addEventListener("storage", syncStoredTheme);
    return () => window.removeEventListener("storage", syncStoredTheme);
  }, []);
  const [roleIndex, setRoleIndex] = useState(0);
  const [codeIndex, setCodeIndex] = useState(0);
  const heroRef = useRef(null);
  const [paused, setPaused] = useState(false);
  const [portraitMode, setPortraitMode] = useState("scan");
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  const motionOff = paused || reducedMotion;

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(query.matches);
    query.addEventListener("change", update);
    update();
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    // Keep the role static if the visitor requests reduced motion.
    if (motionOff) return;
    const timer = window.setInterval(() => {
      setRoleIndex((index) => (index + 1) % roles.length);
    }, 2800);
    return () => window.clearInterval(timer);
  }, [motionOff]);

  useEffect(() => {
    if (motionOff) return;
    const timer = window.setInterval(() => {
      setCodeIndex((index) => (index + 1) % codeExamples.length);
    }, 4600);
    return () => window.clearInterval(timer);
  }, [motionOff]);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero || motionOff) return;

    // Mouse-only parallax. No tracking, dependencies, or React re-renders.
    const canAnimate = window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!canAnimate) return;

    const portrait = hero.querySelector(".hero-portrait-panel");
    let frame = 0;
    let activeCard = null;
    const clearCard = () => {
      if (activeCard) activeCard.style.removeProperty("--aurora-active");
      activeCard = null;
    };
    const handlePointerMove = (event) => {
      if (event.pointerType === "touch") return;
      if (frame) window.cancelAnimationFrame(frame);
      const bounds = hero.getBoundingClientRect();
      const x = Math.max(0, Math.min(1, (event.clientX - bounds.left) / bounds.width));
      const y = Math.max(0, Math.min(1, (event.clientY - bounds.top) / bounds.height));
      frame = window.requestAnimationFrame(() => {
        hero.style.setProperty("--hero-pointer-x", `${Math.round(x * 100)}%`);
        hero.style.setProperty("--hero-pointer-y", `${Math.round(y * 100)}%`);
        hero.style.setProperty("--hero-tilt-x", `${((0.5 - y) * 6).toFixed(2)}deg`);
        hero.style.setProperty("--hero-tilt-y", `${((x - 0.5) * 7).toFixed(2)}deg`);
        hero.style.setProperty("--hero-pointer-opacity", "1");
        if (portrait) {
          const rect = portrait.getBoundingClientRect();
          const dx = event.clientX - (rect.left + rect.width / 2);
          const dy = event.clientY - (rect.top + rect.height / 2);
          // Conic gradients start at the top, so offset the Cartesian angle by 90 degrees.
          const angle = Math.atan2(dy, dx) * 180 / Math.PI + 90;
          hero.style.setProperty("--hero-v6-focus-angle", `${angle.toFixed(1)}deg`);
        }
        const card = event.target instanceof Element ? event.target.closest(".hero-v9-terminal, .hero-v9-logic, .hero-v9-principle, .hero-v7-console, .hero-v12-art") : null;
        if (card !== activeCard) { clearCard(); activeCard = card; }
        if (card) {
          const rect = card.getBoundingClientRect();
          card.style.setProperty("--aurora-x", `${event.clientX - rect.left}px`);
          card.style.setProperty("--aurora-y", `${event.clientY - rect.top}px`);
          card.style.setProperty("--aurora-active", "1");
        }
        frame = 0;
      });
    };
    const handlePointerLeave = () => {
      clearCard();
      if (frame) window.cancelAnimationFrame(frame);
      frame = 0;
      hero.style.setProperty("--hero-pointer-opacity", "0");
      hero.style.setProperty("--hero-tilt-x", "0deg");
      hero.style.setProperty("--hero-tilt-y", "0deg");
    };
    hero.addEventListener("pointermove", handlePointerMove, { passive: true });
    hero.addEventListener("pointerleave", handlePointerLeave);
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      hero.removeEventListener("pointermove", handlePointerMove);
      hero.removeEventListener("pointerleave", handlePointerLeave);
      handlePointerLeave();
    };
  }, [motionOff]);

  useEffect(() => {
    // Magnetic buttons only on fine-pointer devices. No React state updates.
    const hero = heroRef.current;
    if (!hero || motionOff || !window.matchMedia("(hover: hover) and (pointer: fine)").matches ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const controls = [...hero.querySelectorAll("[data-magnetic]")];
    const cleanups = controls.map((control) => {
      const move = (event) => {
        const rect = control.getBoundingClientRect();
        const x = (event.clientX - rect.left - rect.width / 2) / rect.width;
        const y = (event.clientY - rect.top - rect.height / 2) / rect.height;
        control.style.setProperty("--magnet-x", `${(x * 15).toFixed(1)}px`);
        control.style.setProperty("--magnet-y", `${(y * 9).toFixed(1)}px`);
      };
      const leave = () => {
        control.style.setProperty("--magnet-x", "0px");
        control.style.setProperty("--magnet-y", "0px");
      };
      control.addEventListener("pointermove", move, { passive: true });
      control.addEventListener("pointerleave", leave);
      control.addEventListener("blur", leave);
      return () => {
        control.removeEventListener("pointermove", move);
        control.removeEventListener("pointerleave", leave);
        control.removeEventListener("blur", leave);
        leave();
      };
    });
    return () => cleanups.forEach((cleanup) => cleanup());
  }, [motionOff]);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero || motionOff || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("hero-v11-arrived");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    hero.querySelectorAll(".hero-v9-panel").forEach(panel => {
      if (!panel.classList.contains("hero-v11-arrived")) observer.observe(panel);
    });
    return () => observer.disconnect();
  }, [motionOff]);

  // A small local ripple is added only when a visitor clicks a hero button.
  // It never blocks the link, and is automatically removed after animation.
  const rippleButton = (event) => {
    if (motionOff) return;
    const button = event.currentTarget;
    const rect = button.getBoundingClientRect();
    const ripple = document.createElement("span");
    ripple.className = "hero-click-ripple";
    window.setTimeout(() => ripple.remove(), 900);
    ripple.style.left = `${event.clientX - rect.left}px`;
    ripple.style.top = `${event.clientY - rect.top}px`;
    ripple.setAttribute("aria-hidden", "true");
    ripple.addEventListener("animationend", () => ripple.remove(), { once: true });
    button.appendChild(ripple);
  };

  return (
    <section ref={heroRef} className={`home hero-enhanced hero-advanced hero-v3 hero-v4 hero-v5 hero-v6 hero-v7 hero-v8 hero-v9 hero-v11 hero-v12 hero-v16${motionOff ? " hero-motion-off" : ""}`} id="home" data-home-theme={homeTheme} aria-label="Introduction">
      <div className="hero-v5-grid" aria-hidden="true" />
      <svg className="hero-v6-ribbons" viewBox="0 0 1200 560" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
        <g fill="none" stroke="currentColor" strokeWidth="1.2">
          <path d="M-100 460 C180 180 380 630 660 330 S1050 110 1300 300" />
          <path d="M-100 485 C180 205 380 655 660 355 S1050 135 1300 325" />
          <path d="M-100 510 C180 230 380 680 660 380 S1050 160 1300 350" />
        </g>
      </svg>
      <div className="hero-v6-cursor-halo" aria-hidden="true"><i /></div>
      <div className="hero-v5-signal-field" aria-hidden="true">
        {Array.from({ length: 5 }, (_, i) => <i key={i} style={{ "--signal-index": i }} />)}
      </div>
      <div className="hero-noise" aria-hidden="true" />
      <div className="hero-pointer-glow" aria-hidden="true" />
      <div className="hero-eye-catch" aria-hidden="true">
        <span className="hero-eye-orbit hero-eye-orbit-a"><i /></span>
        <span className="hero-eye-orbit hero-eye-orbit-b"><i /></span>
        <span className="hero-eye-orbit hero-eye-orbit-c"><i /></span>
      </div>
      <div className="hero-aurora hero-aurora-one" aria-hidden="true" />
      <div className="hero-aurora hero-aurora-two" aria-hidden="true" />
      <div className="hero-particles" aria-hidden="true">
        {heroParticles.map((particle, index) => <span key={index} style={particle} />)}
      </div>
      <div className="hero-light-streaks" aria-hidden="true">
        <span /><span /><span />
      </div>
      {/* A light circuit constellation draws behind the portrait, never over content. */}
      <svg className="hero-constellation" viewBox="0 0 600 540" fill="none" aria-hidden="true" focusable="false">
        <g className="hero-circuit-paths" stroke="currentColor" strokeWidth="1.2">
          <path d="M10 304 L108 245 L186 276 L270 157 L360 193 L457 93 L568 124" />
          <path d="M85 485 L164 404 L252 424 L333 336 L432 359 L560 283" />
          <path d="M186 276 L164 404 M360 193 L333 336 M457 93 L432 359" />
        </g>
        <g className="hero-circuit-nodes" fill="currentColor">
          <circle cx="108" cy="245" r="3"/><circle cx="186" cy="276" r="4"/>
          <circle cx="270" cy="157" r="3"/><circle cx="360" cy="193" r="4"/>
          <circle cx="432" cy="359" r="4"/><circle cx="252" cy="424" r="3"/>
          <circle cx="457" cy="93" r="3"/>
        </g>
        {!motionOff && <circle className="hero-circuit-tracer" r="4.5" fill="currentColor">
          <animateMotion dur="13s" repeatCount="indefinite" path="M10 304 L108 245 L186 276 L270 157 L360 193 L457 93 L568 124" />
        </circle>}
      </svg>

      <div className="h16-topline">
        <button className="h16-theme-toggle" type="button" aria-label="Day theme" aria-pressed={homeTheme === "day"} onClick={() => setHomeTheme(value => value === "day" ? "night" : "day")}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
            {homeTheme === "night" ? <g><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></g> : <path d="M20.9 13.2A9 9 0 0 1 10.8 3.1 9 9 0 1 0 20.9 13.2Z"/>}
          </svg>
          <span>{homeTheme === "night" ? "Day mode" : "Night mode"}</span>
        </button>
      </div>

      <div className="home-info">
        <div className="hero-creative-label">
          <span className="hero-creative-chip" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
              <path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" />
            </svg>
          </span>
          <span className="hero-creative-words">Design. Code. <strong>Innovate.</strong></span>
          <span className="hero-creative-signal" aria-hidden="true" />
        </div>

        <p className="hero-greeting">Hi, I'm</p>
        <h1 className="hero-v11-aurora-name">
          <span className="hero-v11-name-first">Dumindu</span>{" "}<span className="hero-v11-name-last">Dinusara</span>
        </h1>
  <h2 className="hero-role-line">
          I'm a <span key={roleIndex} className="hero-role">{roles[roleIndex]}</span>
        </h2>

        <p className="hero-description">
          I’m a Computer Science undergraduate at UCSC, exploring full-stack development, responsive interfaces and cybersecurity. I enjoy turning ideas into practical software with thoughtful design and clean code.
        </p>

        <aside className="h16-objective" aria-label="Career objective">
          <p className="h16-kicker">CAREER OBJECTIVE</p>
          <p>To grow as a software developer by building reliable, user-focused applications, strengthening my engineering skills and contributing to collaborative teams.</p>
        </aside>
        {internshipStatus !== "closed" && <a href="#contact" className="h16-availability"><i aria-hidden="true"/><span>{internshipStatus === "open" ? "Open to internship opportunities" : "Internship enquiries"}</span><span aria-hidden="true">↗</span></a>}

        <div className="hero-v8-focus-tags" aria-label="Technical interests">
          <span>Full-stack development</span><span>UI / UX</span><span>Cybersecurity</span>
        </div>

        <div className="hero-actions">
          <a className="btn hero-button hero-button-primary" data-magnetic="true" href="#projects" onPointerDown={rippleButton}>
            View Projects
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
          <a
            className="btn hero-button hero-button-secondary"
            data-magnetic="true"
            onPointerDown={rippleButton}
            href={`${baseUrl}CV.pdf`}
            download="Dumindu_Dinusara_CV.pdf"
          >
            Download CV
          </a>
        </div>

        <div className="hero-socials" aria-label="Social media links">
          {Object.keys(socialIcons).map((label, index) => (
            <SocialLink key={label} label={label} index={index} />
          ))}
        </div>

        <div className="hero-code-card" aria-label="Decorative developer code examples">
          <div className="hero-code-dots" aria-hidden="true"><i/><i/><i/></div>
          <span className="hero-v5-equalizer" aria-hidden="true"><i/><i/><i/><i/></span>
          <code aria-hidden="true" key={codeIndex} className="hero-code-rotating">
            <span className="hero-code-keyword">const</span>{" "}
            <span className="hero-code-name">{codeExamples[codeIndex].name}</span> = {" "}
            <span className="hero-code-string">{codeExamples[codeIndex].value}</span>;
            <span className="hero-code-caret" aria-hidden="true" />
          </code>
        </div>
        <div className="hero-tech-ticker" role="img" aria-label="Technologies: React, JavaScript, responsive interfaces, Node.js, MongoDB">
          <div className="hero-tech-ticker-track" aria-hidden="true">
            {[0, 1].map((repeat) => (
              <div className="hero-tech-ticker-group" key={repeat}>
                {technologies.map((tech) => <span className="hero-tech-chip" key={`${repeat}-${tech}`}>{tech}</span>)}
              </div>
            ))}
          </div>
        </div>
        <button type="button" className="hero-v5-motion-toggle" onClick={() => setPaused(value => !value)} aria-pressed={paused} disabled={reducedMotion}>
          <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            {motionOff ? <path d="M7 4l9 6-9 6z" /> : <path d="M7 4v12M13 4v12" />}
          </svg>
          {reducedMotion ? "Reduced motion enabled" : paused ? "Resume effects" : "Pause effects"}
        </button>
      </div>

      <div className="home-img hero-portrait-panel" data-portrait-mode={portraitMode}>
        {/* A local photo effect, not facial recognition or tracking. */}
        <svg className="hero-v7-filter-defs" width="0" height="0" aria-hidden="true" focusable="false">
          <defs>
            <filter id="hero-v7-blueprint" colorInterpolationFilters="sRGB" x="0%" y="0%" width="100%" height="100%">
              <feColorMatrix in="SourceGraphic" type="matrix" values=".16 .27 .06 0 0 .28 .52 .10 0 0 .16 .28 .06 0 0 0 0 0 1 0" result="tone" />
              <feColorMatrix in="SourceGraphic" type="saturate" values="0" result="mono" />
              <feConvolveMatrix in="mono" order="3" kernelMatrix="-1 -1 -1 -1 8 -1 -1 -1 -1" divisor="1" preserveAlpha="true" edgeMode="duplicate" />
              <feComponentTransfer result="edge"><feFuncR type="linear" slope="2.6"/><feFuncG type="linear" slope="4"/><feFuncB type="linear" slope="2"/></feComponentTransfer>
              <feBlend in="tone" in2="edge" mode="screen" />
            </filter>
          </defs>
        </svg>
        <div className="hero-profile-glow" aria-hidden="true" />
        <div className="hero-signal-halo" aria-hidden="true" />
        <span className="hero-floating-tag hero-floating-tag-react" aria-hidden="true">React</span>
        <span className="hero-floating-tag hero-floating-tag-css" aria-hidden="true">HTML &amp; CSS</span>
        <span className="hero-floating-tag hero-floating-tag-js" aria-hidden="true">JavaScript</span>

        <div className="hero-tilt-layer">
          <div className="hero-v5-radar" aria-hidden="true" />
          <div className="hero-v6-focus-ring" aria-hidden="true" />
          <svg className="hero-v6-comets" viewBox="0 0 480 480" aria-hidden="true" focusable="false">
            <g fill="none" strokeLinecap="round">
              <ellipse className="hero-v6-comet-a" cx="240" cy="240" rx="224" ry="199" transform="rotate(-24 240 240)" pathLength="100" />
              <ellipse className="hero-v6-comet-b" cx="240" cy="240" rx="221" ry="196" transform="rotate(24 240 240)" pathLength="100" />
            </g>
          </svg>
          <div className="hero-v5-ticks" aria-hidden="true" />
          <div className="hero-v5-satellites" aria-hidden="true"><i/><i/><i/></div>
          <div className="hero-orbit hero-orbit-outer" aria-hidden="true"><span /></div>
          <div className="hero-orbit hero-orbit-inner" aria-hidden="true"><span /></div>
          <div className="hero-photo-float">
            <div className="hero-portrait-sheen" aria-hidden="true" />
            <div className="hero-v6-portrait-aura" aria-hidden="true" />
            <div className="img-box">
              <div className="img-item">
                <img
                  src={`${baseUrl}images/home.jpg`}
                  alt="Dumindu Dinusara"
                  className="profile-image"
                  fetchPriority="high"
                />
                <div className="hero-v7-blueprint-layer" aria-hidden="true">
                  <img className="hero-v7-blueprint-photo" src={`${baseUrl}images/home.jpg`} alt="" draggable={false} />
                  <div className="hero-v7-blueprint-grid" />
                </div>
                <div className="hero-v7-scan-beam" aria-hidden="true" />
                <div className="hero-v7-frame" aria-hidden="true"><i/><i/><i/><i/></div>
              </div>
            </div>
          </div>
        </div>
        <div className="hero-v7-console">
          <div className="hero-v7-console-meta">
            <span><i aria-hidden="true"/> PORTRAIT LAB / 01</span>
            <span className="hero-v7-console-signal" aria-hidden="true">{[0,1,2,3,4].map(i => <b key={i} style={{"--bar": i}} />)}</span>
          </div>
          <div className="hero-v7-modes" role="group" aria-label="Portrait appearance">
            {[["scan", "Auto scan"], ["photo", "Original"], ["sketch", "Sketch"]].map(([mode,label]) => (
              <button key={mode} type="button" aria-pressed={portraitMode === mode} onClick={() => setPortraitMode(mode)}>{label}</button>
            ))}
          </div>
          <p className="hero-v7-console-note">{portraitMode === "scan" ? motionOff ? "Auto scan paused · original photo" : "Photo ↔ digital blueprint" : portraitMode === "sketch" ? "Photo-based technical sketch" : "Original photograph"}</p>
        </div>
      </div>

      <DigitalPlayground motionOff={motionOff} />

      {/* Decorative fade joins Home and About without blurring content. */}
      <div className="hero-about-transition" aria-hidden="true" />

      <a className="hero-scroll-cue" href="#about">
        <span className="hero-scroll-line" aria-hidden="true" />
        Continue to About
      </a>
    </section>
  );
}
