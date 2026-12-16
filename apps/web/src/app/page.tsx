"use client";

import { useEffect, useState } from "react";
import { gsap } from "gsap";

const experiences = [
  { title: "Private Yacht Charter", label: "PRIVATE TRIPS & CELEBRATIONS", image: "https://images.unsplash.com/photo-1569263979104-865ab7cd8d13?auto=format&fit=crop&q=85&w=600" },
  { title: "Zanzibar Sunset", label: "SUNSET CRUISE EXPERIENCE", image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&q=85&w=600" }
];

export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [destination, setDestination] = useState("Zanzibar / Dar es Salaam");
  const [guests, setGuests] = useState("2 Guests");
  const [yachtType, setYachtType] = useState("Any Yacht");
  const [date, setDate] = useState("");

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.to("#horizon-line", { opacity: .8, duration: .8 })
        .to("#ocean-text", { y: "0%", duration: 2.2, ease: "power4.out" }, "-=.35")
        .to("#horizon-line", { opacity: .25, duration: 1.2 }, "-=1")
        .from("#yacht-wrapper", { x: 65, opacity: 0, duration: 1.5 }, "-=1.9")
        .from("#hero-left > *", { y: 24, opacity: 0, duration: .85, stagger: .13 }, "-=1.25")
        .from("#bottom-bar", { y: 26, opacity: 0, duration: .85 }, "-=.75");
    });
    return () => ctx.revert();
  }, []);

  const closeMenu = () => setMenuOpen(false);
  const explore = () => document.getElementById("fleet")?.scrollIntoView({ behavior: "smooth" });

  return (
    <main className="site-shell">
      <section className="hero-section" id="home">
        <div className="hero-background" aria-hidden="true" />
        <div className="hero-shade" aria-hidden="true" />
        <header className="site-nav">
          <a className="brand" href="#home" onClick={closeMenu}>
            <img className="brand-logo" src="/brand/tanzania-yacht-cruising-logo.webp" alt="Tanzania Yacht Cruising logo" />
            <span className="brand-copy"><b>TANZANIA</b><small>YACHT CRUISING</small></span>
          </a>
          <button className="mobile-menu-button" type="button" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}><i /><i /><i /></button>
          <nav className={menuOpen ? "nav-links open" : "nav-links"} aria-label="Main navigation">
            <a href="#destinations" onClick={closeMenu}>DESTINATIONS</a>
            <a href="#fleet" onClick={closeMenu}>FLEET</a>
            <a href="#experiences" onClick={closeMenu}>EXPERIENCES</a>
            <a href="#about" onClick={closeMenu}>ABOUT</a>
            <a href="#contact" onClick={closeMenu}>CONTACT</a>
          </nav>
          <a className="nav-book" href="#booking" onClick={closeMenu}>BOOK A CRUISE</a>
        </header>

        <div className="horizon-mask" aria-hidden="true"><div className="rising-text-wrapper" id="ocean-text"><h1 className="giant-tanzania">TANZANIA</h1><p className="sub-cruising">YACHT CRUISING</p></div></div>
        <div className="water-horizon-glow" id="horizon-line" aria-hidden="true" />

        <div className="hero-main">
          <div className="hero-copy" id="hero-left">
            <div className="eyebrow"><span>EXPLORE ZANZIBAR &amp; DAR ES SALAAM</span></div>
            <h2>FIND YOUR<br />ESCAPE,<br />LIVE IT TODAY.</h2>
            <div className="hero-actions"><a className="btn-coral" href="#fleet">EXPLORE FLEET</a><a className="btn-glass" href="#experiences"><span aria-hidden="true">▶</span> WATCH TOUR</a></div>
          </div>
          <div className="yacht-stage" id="yacht-wrapper">
            <img src="https://images.boats.com/resize/1/69/34/2025-custom-omaya-50-power-catamaran-power-9526934-20250814133012886-1.jpg?t=1767809811000" alt="White luxury catamaran yacht cruising at sunset" />
          </div>
        </div>

        <div className="bottom-area" id="bottom-bar">
          <div className="booking-panel" id="booking">
            <label className="filter-field"><small>DESTINATION</small><select value={destination} onChange={e => setDestination(e.target.value)}><option>Zanzibar / Dar es Salaam</option><option>Mbudya Island</option><option>Zanzibar</option><option>Dar es Salaam</option></select></label>
            <label className="filter-field"><small>GUESTS</small><select value={guests} onChange={e => setGuests(e.target.value)}><option>1 Guest</option><option>2 Guests</option><option>3 Guests</option><option>4 Guests</option><option>5+ Guests</option></select></label>
            <label className="filter-field"><small>YACHT TYPE</small><select value={yachtType} onChange={e => setYachtType(e.target.value)}><option>Any Yacht</option><option>Catamaran</option><option>Motor Yacht</option><option>Sailing Yacht</option></select></label>
            <label className="filter-field"><small>DATE</small><input aria-label="Choose date" type="date" value={date} onChange={e => setDate(e.target.value)} /></label>
            <button className="search-button" type="button" aria-label="Explore fleet" onClick={explore}>⌕</button>
          </div>
          <div className="featured-strip" aria-label="Featured experiences">
            {experiences.map(item => <a className="featured-card" href="#experiences" key={item.title}><img src={item.image} alt="" /><span><small>{item.label}</small><b>{item.title}</b><strong>ENQUIRE NOW ↗</strong></span></a>)}
          </div>
        </div>
      </section>

      <section className="content-section" id="fleet"><div className="section-heading"><span>YOUR TIME ON THE WATER</span><h2>Explore the <em>fleet.</em></h2><p>Find the right setting for a private escape, a celebration or a day out on the ocean.</p></div><div className="experience-grid" id="experiences">{experiences.map(item => <article className="experience-card" key={item.title}><img src={item.image} alt={item.title} /><div><small>{item.label}</small><h3>{item.title}</h3><a href="#booking">MAKE AN ENQUIRY ↗</a></div></article>)}</div></section>
      <section className="destination-section" id="destinations"><span>DISCOVER THE COAST</span><h2>Made for the <em>ocean.</em></h2><p>Explore island escapes, private yacht parties and special moments along Tanzania's coastline.</p><div className="destination-pills"><span>ZANZIBAR</span><span>MBUDYA ISLAND</span><span>DAR ES SALAAM</span></div></section>
      <section className="about-section" id="about"><span>THE TANZANIA EXPERIENCE</span><h2>Make the ocean <em>your escape.</em></h2><p>From relaxed coastal trips to unforgettable celebrations at sea, start planning your time on the water.</p><a href="#booking" className="btn-coral">PLAN YOUR CRUISE ↗</a></section>
      <footer id="contact"><b>TANZANIA YACHT CRUISING</b><a href="#booking">CONTACT &amp; ENQUIRIES ↗</a></footer>
    </main>
  );
}
