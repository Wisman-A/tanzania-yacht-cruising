"use client";

import { useEffect, useState } from "react";
import gsap from "gsap";

const yachts = [
  { name: "Private Yacht Charter", detail: "PARTIES · CELEBRATIONS · PRIVATE TRIPS", image: "https://images.unsplash.com/photo-1569263979104-865ab7cd8d13?auto=format&fit=crop&q=85&w=520" },
  { name: "Sunset Cruise", detail: "SUNSET · OCEAN VIEWS · SPECIAL MOMENTS", image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&q=85&w=520" }
];

export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    const ctx = gsap.context(() => {
      const intro = gsap.timeline({ defaults: { ease: "power4.out" } });
      intro
        .fromTo("#nav-bar", { y: -34, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.85 })
        .fromTo("#text-layer-3d", { autoAlpha: 0, scale: 0.94, y: 24 }, { autoAlpha: 1, scale: 1, y: 0, duration: 1.15, ease: "power3.out" }, "-=0.48")
        .fromTo("#yacht-layer", { autoAlpha: 0, x: 90, scale: 0.96 }, { autoAlpha: 1, x: 0, scale: 1, duration: 1.35, ease: "power4.out" }, "-=0.88")
        .fromTo("#left-content .reveal-item", { autoAlpha: 0, y: 28 }, { autoAlpha: 1, y: 0, duration: 0.72, stagger: 0.12 }, "-=1.02")
        .fromTo("#bottom-dock .reveal-item", { autoAlpha: 0, y: 22 }, { autoAlpha: 1, y: 0, duration: 0.65, stagger: 0.1 }, "-=0.62");

      const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
      if (finePointer) {
        let moveX = 0;
        let moveY = 0;
        let frame = 0;
        const onMove = (event: MouseEvent) => {
          moveX = (event.clientX / window.innerWidth - 0.5) * 18;
          moveY = (event.clientY / window.innerHeight - 0.5) * 14;
          if (frame) cancelAnimationFrame(frame);
          frame = requestAnimationFrame(() => {
            gsap.to("#yacht-img", { x: moveX, y: moveY, duration: 0.8, ease: "power2.out", overwrite: "auto" });
            gsap.to("#text-layer-3d", { x: -moveX * 0.38, y: -moveY * 0.38, duration: 1, ease: "power2.out", overwrite: "auto" });
          });
        };
        window.addEventListener("mousemove", onMove, { passive: true });
        return () => {
          window.removeEventListener("mousemove", onMove);
          if (frame) cancelAnimationFrame(frame);
        };
      }
    });

    return () => ctx.revert();
  }, []);

  return (
    <main className="tyc-page">
      <nav className="top-nav" id="nav-bar">
        <a className="brand" href="#" aria-label="Tanzania Yacht Cruising home" onClick={() => setMenuOpen(false)}>
          <span className="brand-mark" aria-hidden="true">⌁</span>
          <span className="brand-copy"><strong>TANZANIA</strong><small>YACHT CRUISING</small></span>
        </a>
        <div className={`nav-links ${menuOpen ? "mobile-open" : ""}`}>
          <a href="#destinations" onClick={() => setMenuOpen(false)}>DESTINATIONS</a>
          <a href="#fleet" className="active" onClick={() => setMenuOpen(false)}>FLEET</a>
          <a href="#experiences" onClick={() => setMenuOpen(false)}>EXPERIENCES</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>ABOUT</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>CONTACT</a>
        </div>
        <a className="nav-cta" href="#book" onClick={() => setMenuOpen(false)}>BOOK A CRUISE <span>↗</span></a>
        <button className="menu-toggle" type="button" aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen(v => !v)}>
          <span></span><span></span><span></span>
        </button>
      </nav>

      <section className="hero-section">
        <div className="hero-bg-text" id="text-layer-3d" aria-hidden="true"><strong>TANZANIA</strong><span>YACHT CRUISING</span></div>
        <div className="hero-grid">
          <div className="hero-copy" id="left-content">
            <div className="hero-kicker reveal-item"><span className="kicker-dot" /> EXPLORE ZANZIBAR &amp; DAR ES SALAAM</div>
            <h1 className="reveal-item">FIND YOUR<br />ESCAPE,<br /><em>LIVE IT TODAY.</em></h1>
            <p className="reveal-item">Kumbukumbu zisizosahaulika katika bahari ya bluu ya Tanzania. Furahia private yacht parties, safari za Mbudya Island na sunset cruises pamoja na marafiki na familia.</p>
            <div className="hero-actions reveal-item">
              <a className="primary-btn" href="#fleet">EXPLORE THE FLEET <span>↗</span></a>
              <a className="tour-link" href="#experiences"><span className="play-icon">▶</span> DISCOVER EXPERIENCES</a>
            </div>
          </div>
          <div className="hero-yacht" id="yacht-layer">
            <img id="yacht-img" src="https://images.unsplash.com/photo-1505044157792-7937461869be?auto=format&fit=crop&q=85&w=1200" alt="Yacht cruising on the ocean" />
            <span className="image-caption">THE INDIAN OCEAN · TANZANIA</span>
          </div>
        </div>

        <div className="booking-dock" id="book">
          <a className="booking-item reveal-item" href="#destinations"><small>DESTINATION</small><strong>⌖ &nbsp; Zanzibar / Mbudya</strong></a>
          <a className="booking-item reveal-item" href="#experiences"><small>EXPERIENCE</small><strong>✧ &nbsp; Yacht parties &amp; trips</strong></a>
          <a className="booking-item reveal-item" href="#contact"><small>DATE</small><strong>▦ &nbsp; Choose your date</strong></a>
          <a className="dock-button reveal-item" href="#contact">ENQUIRE NOW <span>↗</span></a>
        </div>
      </section>

      <section className="fleet-section" id="fleet">
        <div className="section-heading"><div><span className="section-kicker">YOUR TIME ON THE WATER</span><h2>Choose your <em>experience.</em></h2></div><a href="#contact" className="text-link">VIEW ALL EXPERIENCES ↗</a></div>
        <div className="yacht-cards">{yachts.map((yacht) => <article className="yacht-card" key={yacht.name}><img src={yacht.image} alt={yacht.name} /><div className="card-overlay"><span>{yacht.detail}</span><h3>{yacht.name}</h3><a href="#contact">ENQUIRE <b>↗</b></a></div></article>)}</div>
      </section>

      <section className="destinations-section" id="destinations"><span className="section-kicker">DISCOVER THE COAST</span><h2>Made for the <em>ocean.</em></h2><p>From island escapes to celebrations at sea, discover experiences around Tanzania's beautiful coastline.</p><div className="destination-tags"><span>ZANZIBAR</span><span>MBUDYA ISLAND</span><span>DAR ES SALAAM</span></div></section>
      <footer id="contact"><span>TANZANIA YACHT CRUISING</span><a href="#book">MAKE AN ENQUIRY ↗</a></footer>
    </main>
  );
}
