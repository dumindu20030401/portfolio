import React, { useEffect, useRef, useState } from "react";
import "./ContactAnimations.css";

// Keep the existing API behavior. VITE_API_URL can point to a hosted Express API.
const apiRoot = import.meta.env.VITE_API_URL || "/api";
const initialForm = {
  fullName: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
};

const details = [
  {
    label: "Phone",
    value: "+94 76 984 5424",
    icon: "phone",
  },
  {
    label: "Email",
    value: "dumindudinusara2003@gmail.com",
    icon: "email",
  },
  {
    label: "Address",
    value: "10A, Kamburupitiya, Matara, Sri Lanka.",
    icon: "location",
  },
];

function ContactIcon({ icon }) {
  if (icon === "phone") {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z" />
      </svg>
    );
  }
  if (icon === "email") {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5S10.62 6.5 12 6.5s2.5 1.12 2.5 2.5S13.38 11.5 12 11.5z" />
    </svg>
  );
}

// A decorative communication diagram, not a live network monitor.
function SignalConsole({ sending, notice, completed }) {
  const label = sending ? "Sending message" : notice?.type === "success" ? "Message received" : notice?.type === "error" ? "Delivery failed" : completed === 4 ? "Ready to send" : "Draft in progress";
  return <div className="cv4-console">
    <div className="cv4-console-top"><span><i/> COMMUNICATION INTERFACE</span><span>CH / 01</span></div>
    <svg className="cv4-diagram" viewBox="0 0 360 176" aria-hidden="true" focusable="false">
      <g className="cv4-grid-svg">{Array.from({length:8},(_,i)=><path key={`x${i}`} d={`M${22+i*45} 0V176`}/>)}{Array.from({length:4},(_,i)=><path key={`y${i}`} d={`M0 ${22+i*44}H360`}/>)}</g>
      <g className="cv4-orbit"><circle cx="180" cy="88" r="68"/><circle cx="180" cy="88" r="55" strokeDasharray="2 7"/><circle cx="180" cy="88" r="68" className="cv4-orbit-segment" strokeDasharray="78 350"/><circle cx="180" cy="20" r="3" className="cv4-light-node"/></g>
      <g className="cv4-diagram-wires"><path d="M0 39H45L67 61H119M0 137H45L67 115H119M241 61H293L315 39H360M241 115H293L315 137H360"/><path className="cv4-packets" d="M0 39H45L67 61H119M0 137H45L67 115H119M241 61H293L315 39H360M241 115H293L315 137H360"/></g>
      <g className="cv4-envelope"><rect x="143" y="65" width="74" height="46" rx="8"/><path d="M146 70L180 92L214 70M146 105L169 88M214 105L191 88"/></g>
      <g className="cv4-terminal-label"><text x="14" y="28">INPUT</text><text x="346" y="28" textAnchor="end">OUTPUT</text><text x="14" y="156">COMPOSE</text><text x="346" y="156" textAnchor="end">CONNECT</text></g>
      <circle cx="45" cy="39" r="3" className="cv4-light-node"/><circle cx="315" cy="137" r="3" className="cv4-light-node cv4-node-delay"/>
    </svg>
    <div className="cv4-console-bottom"><div><small>FORM STATUS</small><strong>{label}</strong></div><div className="cv4-wave" aria-hidden="true">{Array.from({length:10},(_,i)=><i key={i} style={{"--i":i,"--h":`${10+(i*13)%24}px`}}/>)}</div></div>
  </div>;
}

// Render the existing Home image as an animated vector-style portrait, in the browser.
function TechnicalPortrait({ original, onToggle, onPointerMove }) {
  const imageUrl = `${import.meta.env.BASE_URL}images/home.jpg`;
  return <aside className="cv4-portrait" aria-labelledby="cv4-portrait-heading" onPointerMove={onPointerMove}>
    <div className="cv4-portrait-art">
      <div className="cv4-portrait-meta"><span><i/> PORTRAIT / 01</span><span>VISUAL LAB</span></div>
      <svg className={`cv4-portrait-svg${original ? " cv4-portrait-original" : ""}`} viewBox="0 0 420 400" role="img" aria-label={original ? "Original portfolio portrait" : "Light-green technical sketch of the portfolio portrait"}>
        <defs>
          <clipPath id="cv4-portrait-clip"><rect x="78" y="22" width="264" height="356" rx="15"/></clipPath>
          <pattern id="cv4-portrait-grid" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="#b6f98a" strokeOpacity=".09"/></pattern>
          <filter id="cv4-portrait-tone" colorInterpolationFilters="sRGB">
            <feColorMatrix type="matrix" values=".20 .39 .08 0 0 .32 .65 .12 0 0 .15 .30 .06 0 0 0 0 0 1 0"/>
          </filter>
          <filter id="cv4-portrait-edge" colorInterpolationFilters="sRGB" x="0%" y="0%" width="100%" height="100%">
            <feColorMatrix type="saturate" values="0"/>
            <feConvolveMatrix order="3" kernelMatrix="-1 -1 -1 -1 8 -1 -1 -1 -1" divisor="1" preserveAlpha="true" edgeMode="duplicate"/>
            <feComponentTransfer><feFuncR type="linear" slope="2.5"/><feFuncG type="linear" slope="3.4"/><feFuncB type="linear" slope="1.8"/></feComponentTransfer>
          </filter>
          <linearGradient id="cv4-portrait-fade" x1="0" x2="0" y1="0" y2="1"><stop offset="65%" stopColor="#0b1a12" stopOpacity="0"/><stop offset="100%" stopColor="#0b1a12"/></linearGradient>
          <linearGradient id="cv4-portrait-scan" x1="0" x2="0" y1="0" y2="1"><stop stopColor="#b6f98a" stopOpacity="0"/><stop offset=".96" stopColor="#b6f98a" stopOpacity=".22"/><stop offset="1" stopColor="#e0ffc7" stopOpacity=".9"/></linearGradient>
        </defs>
        <rect width="420" height="400" fill="url(#cv4-portrait-grid)"/>
        <g className="cv4-portrait-orbit" fill="none" stroke="#b6f98a"><circle cx="210" cy="163" r="151" strokeOpacity=".27" strokeDasharray="2 7"/><circle cx="210" cy="163" r="158" strokeOpacity=".6" strokeDasharray="32 110 8 190 18 180"/><circle cx="210" cy="5" r="3" fill="#b6f98a"/></g>
        <rect x="78" y="22" width="264" height="356" rx="15" fill="#0b1a12" stroke="#b6f98a" strokeOpacity=".35"/>
        <g clipPath="url(#cv4-portrait-clip)">
          <image className="cv4-portrait-tone" href={imageUrl} xlinkHref={imageUrl} x="78" y="22" width="264" height="356" preserveAspectRatio="xMidYMin slice" filter="url(#cv4-portrait-tone)"/>
          <image className="cv4-portrait-edge" href={imageUrl} xlinkHref={imageUrl} x="78" y="22" width="264" height="356" preserveAspectRatio="xMidYMin slice" filter="url(#cv4-portrait-edge)"/>
          <image className="cv4-portrait-photo" href={imageUrl} xlinkHref={imageUrl} x="78" y="22" width="264" height="356" preserveAspectRatio="xMidYMin slice"/>
          <rect className="cv4-portrait-overlay" x="78" y="22" width="264" height="356" fill="url(#cv4-portrait-grid)"/>
          <rect x="78" y="22" width="264" height="356" fill="url(#cv4-portrait-fade)"/>
          <g className="cv4-portrait-scanner"><rect x="78" y="22" width="264" height="54" fill="url(#cv4-portrait-scan)"/><path d="M78 76H342" stroke="#e0ffc7" strokeWidth="1.4"/></g>
        </g>
        <g className="cv4-portrait-wires" fill="none" stroke="#b6f98a" strokeOpacity=".55" strokeWidth="1.1"><path d="M9 73H45L78 106M9 291H45L78 258M342 106L375 73H411M342 258L375 291H411"/><path className="cv4-packets" d="M9 73H45L78 106M9 291H45L78 258M342 106L375 73H411M342 258L375 291H411"/><path d="M70 48V15H104M316 15H350V48M70 352V385H104M316 385H350V352" strokeWidth="2"/></g>
        <g fill="#b6f98a" fontSize="8" fontFamily="monospace"><text x="9" y="64">01 /</text><text x="411" y="64" textAnchor="end">/ 02</text><text x="9" y="308">03 /</text><text x="411" y="308" textAnchor="end">/ 04</text><text x="210" y="367" textAnchor="middle" letterSpacing="2">{original ? "PHOTO MODE" : "BLUEPRINT MODE"}</text></g>
      </svg>
      <div className="cv4-portrait-bottom"><span>PHOTO-BASED / SVG RENDER</span><span className="cv4-portrait-bars" aria-hidden="true">{[0,1,2,3,4,5,6].map(i=><i key={i} style={{"--i":i,"--h":`${9+(i*7)%17}px`}}/>)}</span></div>
    </div>
    <div className="cv4-portrait-copy">
      <span className="cv4-section-label">03 / DIGITAL SIGNATURE</span>
      <h3 id="cv4-portrait-heading">Behind the code.<br/><span>Beyond the screen.</span></h3>
      <p>Thanks for exploring my portfolio. I enjoy connecting technology, creativity, and problem-solving to build meaningful digital experiences.</p>
      <div className="cv4-portrait-name"><strong>Dumindu Dinusara</strong><small>Computer Science undergraduate · Software development enthusiast</small></div>
      <div className="cv4-portrait-controls"><button type="button" aria-pressed={!original} onClick={()=>onToggle(false)}>Technical sketch</button><button type="button" aria-pressed={original} onClick={()=>onToggle(true)}>Original photo</button></div>
      <a className="cv4-portrait-top" href="#home">Back to home <span aria-hidden="true">↑</span></a>
    </div>
  </aside>;
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const fields = [
  {name:"fullName", label:"Full name", placeholder:"Your name", type:"text", autoComplete:"name", maxLength:100},
  {name:"email", label:"Email address", placeholder:"you@example.com", type:"email", autoComplete:"email", maxLength:254},
  {name:"phone", label:"Phone number (optional)", placeholder:"Your phone number", type:"tel", autoComplete:"tel", maxLength:30},
  {name:"subject", label:"Subject", placeholder:"Project or collaboration", type:"text", maxLength:150},
];

export default function Contact() {
  const sectionRef = useRef(null);
  const submitLock = useRef(false);
  const [form, setForm] = useState(initialForm);
  const [sending, setSending] = useState(false);
  const [notice, setNotice] = useState(null);
  const [paused, setPaused] = useState(false);
  const [originalPortrait, setOriginalPortrait] = useState(false);
  const valid = {fullName: Boolean(form.fullName.trim()), email: emailPattern.test(form.email.trim()), subject: Boolean(form.subject.trim()), message: form.message.trim().length >= 5};
  const completed = Object.values(valid).filter(Boolean).length;
  useEffect(() => {
    const element = sectionRef.current;
    if (!element || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {element.classList.add("cv4-entered"); observer.disconnect();}
    }, {threshold: 0, rootMargin: "0px 0px -6% 0px"});
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  function update(event) {
    const {name, value} = event.target;
    setForm(current => ({...current, [name]: value}));
    setNotice(null);
  }
  function spotlight(event) {
    if (paused || event.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--px", `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty("--py", `${event.clientY - rect.top}px`);
  }
  async function submit(event) {
    event.preventDefault();
    if (submitLock.current) return;
    if (completed !== 4) {setNotice({type:"error", text:"Please enter a valid name, email, subject and message of at least five characters."}); return;}
    submitLock.current = true;
    setSending(true); setNotice(null);
    try {
      const response = await fetch(`${apiRoot.replace(/\/$/, "")}/contact`, {
        method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify(form),
      });
      const result = await response.json().catch(() => null);
      if (!response.ok) throw new Error(result?.message || "Unable to send your message. Please try again later.");
      // The original Express endpoint confirms saved messages with HTTP 201 + JSON.
      if (response.status !== 201 || typeof result?.message !== "string") throw new Error("The server did not confirm receipt. Check the contact API configuration or contact me directly by email.");
      setNotice({type:"success", text:"Thank you! Your message has been received."});
      setForm(initialForm);
    } catch (error) {
      setNotice({type:"error", text:error instanceof TypeError ? "Could not reach the contact server. Please try again or use my email address." : error.message});
    } finally {submitLock.current = false; setSending(false);}
  }
  const stage = notice?.type === "success" ? 3 : sending ? 2 : completed === 4 ? 1 : 0;
  return <section id="contact" ref={sectionRef} className={`page-section contact-section cv4${paused ? " cv4-paused" : ""}`} aria-labelledby="contact-heading">
    <div className="cv4-backdrop" aria-hidden="true"><div className="cv4-grid"/><div className="cv4-aurora"/><svg className="cv4-circuits" viewBox="0 0 1200 900" preserveAspectRatio="none"><path d="M0 90H135L215 170H370L435 235H520M1200 100H1050L965 185H850M0 715H185L260 640H390M1200 770H1050L960 680H815"/><path className="cv4-packets" d="M0 90H135L215 170H370L435 235H520M1200 100H1050L965 185H850M0 715H185L260 640H390M1200 770H1050L960 680H815"/></svg>{Array.from({length:12},(_,i)=><i key={i} className="cv4-particle" style={{left:`${(i*37+11)%100}%`,top:`${(i*29+7)%100}%`,"--i":i}}/>)}</div>
    <div className="cv4-shell">
      <header className="cv4-header"><div><span className="cv4-kicker"><i/> GET IN TOUCH / CONTACT</span><h2 id="contact-heading">Great ideas begin<br/>with a <span>conversation.</span></h2><p>Have a project in mind, a question, or an idea worth exploring? Let's connect and turn it into something meaningful.</p></div><button type="button" className="cv4-pause" onClick={()=>setPaused(p=>!p)} aria-pressed={paused}><span aria-hidden="true">{paused ? "▶" : "Ⅱ"}</span> {paused ? "Resume effects" : "Pause effects"}</button></header>
      <div className="cv4-layout">
        <div className="cv4-left">
          <SignalConsole sending={sending} notice={notice} completed={completed}/>
          <div className="cv4-channels"><div className="cv4-section-label">01 / DIRECT CHANNELS</div>{details.map((detail,i)=>{
            const href = detail.icon === "phone" ? `tel:${detail.value.replace(/[^+\d]/g, "")}` : detail.icon === "email" ? `mailto:${detail.value}` : null;
            const body = <><span className="cv4-channel-icon"><ContactIcon icon={detail.icon}/></span><span className="cv4-channel-text"><small>{detail.label}</small><strong>{detail.value}</strong></span><span className="cv4-channel-arrow" aria-hidden="true">{href ? "↗" : "◎"}</span></>;
            return href ? <a key={detail.label} href={href} className="cv4-channel" style={{"--i":i}}>{body}</a> : <div key={detail.label} className="cv4-channel" style={{"--i":i}}>{body}</div>;
          })}</div>
        </div>
        <div className="cv4-form-card" onPointerMove={spotlight}>
          <div className="cv4-topline" aria-hidden="true"/>
          <div className="cv4-form-header"><span className="cv4-section-label">02 / MESSAGE COMPOSER</span><h3>Let's build <span>something.</span></h3><p>Tell me about your idea. All fields except phone are required.</p></div>
          <form onSubmit={submit} className="cv4-form">
            <div className="cv4-readiness"><div><span>Message readiness</span><strong>{completed}/4 fields</strong></div><div role="progressbar" aria-label="Required fields completed" aria-valuemin={0} aria-valuemax={4} aria-valuenow={completed} className="cv4-progress">{[0,1,2,3].map(i=><span key={i} className={i<completed?"cv4-filled":""}/>)}</div></div>
            <div className="cv4-fields">{fields.map(field=><label key={field.name} className={`cv4-field${valid[field.name] ? " cv4-valid" : ""}`}><span>{field.label}{valid[field.name] && <i aria-hidden="true">✓</i>}</span><input name={field.name} type={field.type} placeholder={field.placeholder} autoComplete={field.autoComplete} maxLength={field.maxLength} required={field.name!=="phone"} disabled={sending} value={form[field.name]} onChange={update}/><b aria-hidden="true"/></label>)}</div>
            <label className={`cv4-field cv4-message${valid.message ? " cv4-valid" : ""}`}><span>Your message {valid.message && <i aria-hidden="true">✓</i>}</span><textarea name="message" placeholder="Share a few details about your project..." required minLength={5} maxLength={5000} disabled={sending} value={form.message} onChange={update}/><b aria-hidden="true"/><small>{form.message.length} / 5000</small></label>
            <button type="submit" className="cv4-send" disabled={sending}><span>{sending ? "Sending message…" : "Send message"}</span><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M3 11L21 3L13 21L10 14L3 11ZM10 14L21 3" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round"/></svg></button>
            <div role="status" aria-live="polite" className={`cv4-notice${notice ? ` cv4-${notice.type}` : ""}`}>{notice?.text || ""}</div>
          </form>
          <div className="cv4-route"><div className="cv4-section-label">MESSAGE JOURNEY</div><ol aria-label="Message journey">{["Compose","Ready","Send","Received"].map((step,i)=><li key={step} className={`${i<=stage?"cv4-stage-on":""}${i===stage?" cv4-stage-current":""}`} aria-current={i===stage?"step":undefined}><span>{String(i+1).padStart(2,"0")}</span><small>{step}</small></li>)}</ol>{notice?.type === "error" && <p>Delivery was not confirmed. Please try again.</p>}</div>
        </div>
      </div>
      <TechnicalPortrait original={originalPortrait} onToggle={setOriginalPortrait} onPointerMove={spotlight}/>
      <footer className="cv4-copyright">
        <p>© 2026 Dumindu Dinusara. All rights reserved.</p>
      </footer>
    </div>
  </section>;
}

