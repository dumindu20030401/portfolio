import { useEffect, useState } from "react";
import "./NavbarAnimations.css";

const links = [
  ["home", "Home"],
  ["about", "About"],
  ["skills", "Skills"],
  ["projects", "Projects"],
  ["services", "Services"],
  ["contact", "Contact"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(() =>
    typeof window !== "undefined" ? window.location.hash.slice(1) || "home" : "home"
  );
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Keep the highlighted link in sync with the visible page section.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) setActive(visible[0].target.id);
      },
      { rootMargin: "-22% 0px -55% 0px", threshold: [0, 0.2, 0.5, 1] }
    );

    links.forEach(([id]) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  // Compact glass navbar and thin reading-progress line on scroll.
  useEffect(() => {
    let rafId = 0;
    const updateScroll = () => {
      rafId = 0;
      const y = window.scrollY || 0;
      const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      setScrolled(y > 24);
      setScrollProgress(maxScroll ? Math.min(1, Math.max(0, y / maxScroll)) : 0);
    };
    const handleScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateScroll);
    };

    updateScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  // Close the mobile menu on Escape; no animation libraries required.
  useEffect(() => {
    const onEscape = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onEscape);
    return () => window.removeEventListener("keydown", onEscape);
  }, []);

  return (
    <>
      <nav
        id="navbar"
        className={`navbar nav-animated${scrolled ? " is-scrolled" : ""}${open ? " menu-open" : ""}`}
        aria-label="Main navigation"
      >
        <a
          href="#home"
          className="logo nav-brand"
          onClick={() => {
            setOpen(false);
            setActive("home");
          }}
        >
          Portfolio<span className="nav-brand-dot">.</span>
        </a>

        <ul id="navLinks">
          {links.map(([id, title]) => (
            <li key={id}>
              <a
                id={`nav-${id}`}
                href={`#${id}`}
                className={active === id ? "nav-active" : ""}
                aria-current={active === id ? "location" : undefined}
                onClick={() => {
                  setActive(id);
                  setOpen(false);
                }}
              >
                <span className="nav-link-label">{title}</span>
              </a>
            </li>
          ))}
        </ul>

        <span className="nav-scroll-track" aria-hidden="true">
          <span
            className="nav-scroll-progress"
            style={{ transform: `scaleX(${scrollProgress})` }}
          />
        </span>
      </nav>

      <button
        type="button"
        className={`menu-toggle nav-menu-toggle${open ? " open" : ""}`}
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={open}
        aria-controls="navLinks"
        onClick={() => setOpen((value) => !value)}
      >
        <span />
        <span />
        <span />
      </button>
      <button
        type="button"
        className={`nav-overlay nav-animated-overlay${open ? " visible" : ""}`}
        aria-label="Close mobile menu"
        tabIndex={open ? 0 : -1}
        onClick={() => setOpen(false)}
      />
    </>
  );
}
