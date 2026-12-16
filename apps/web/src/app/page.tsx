"use client";

import { useState } from "react";

const experiences = [
  { title: "Private Yacht Charter", label: "PRIVATE TRIPS & CELEBRATIONS", image: "https://images.unsplash.com/photo-1569263979104-865ab7cd8d13?auto=format&fit=crop&q=85&w=700" },
  { title: "Zanzibar Sunset", label: "SUNSET CRUISE EXPERIENCE", image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&q=85&w=700" }
];

export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [destination, setDestination] = useState("Zanzibar / Dar es Salaam");
  const [guests, setGuests] = useState("2 Guests");
  const [yachtType, setYachtType] = useState("Any Yacht");
  const [date, setDate] = useState("");

  const closeMenu = () => setMenuOpen(false);
  const explore = () => document.getElementById("fleet")?.scrollIntoView({ behavior: "smooth" });

  return (
    <main className="site-shell">
      <section className="hero" id="home">
        <div className="hero-photo" aria-hidden="true" />
        <div className="hero-shade" aria-hidden="true" />
        <header className="site-nav">
          <a className="brand" href="#home" onClick={closeMenu}>
            <span className="brand-logo">⛵</span>
            <span><b>TANZANIA</b><small>YACHT CRUISING</small></span>
          </a>
          <button className="mobile-menu-button" type="button" aria-label="Toggle menu" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
            <i /><i /><i />
          </button>
          <nav className={menuOpen ? "nav-links open" : "nav-links"}>
            <a href="#destinations" onClick={closeMenu}>DESTINATIONS</a>
            <a href="#fleet" onClick={closeMenu}>FLEET</a>
            <a href="#experiences" onClick={closeMenu}>EXPERIENCES</a>
            <a href="#about" onClick={closeMenu}>ABOUT</a>
            <a href="#contact" onClick={closeMenu}>CONTACT</a>
          </nav>
          <a className="nav-book" href="#booking" onClick={closeMenu}>BOOK A CRUISE</a>
        </header>

        <div className="hero-title-art" aria-hidden="true">
          <strong>TANZANIA</strong>
          <span>YACHT CRUISING</span>
        </div>

        <div className="hero-copy">
          <div className="eyebrow"><span>EXPLORE ZANZIBAR &amp; DAR ES SALAAM</span></div>
          <h1>FIND YOUR<br />ESCAPE,<br /><em>LIVE IT TODAY.</em></h1>
          <div className="hero-actions">
            <a className="btn-primary" href="#fleet">EXPLORE FLEET</a>
            <a className="btn-ghost" href="#experiences"><span className="play">▶</span> WATCH TOUR</a>
          </div>
        </div>

        <div className="hero-bottom">
          <div className="booking-bar" id="booking">
            <label className="filter-field">
              <small>DESTINATION</small>
              <select value={destination} onChange={e => setDestination(e.target.value)}>
                <option>Zanzibar / Dar es Salaam</option>
                <option>Mbudya Island</option>
                <option>Zanzibar</option>
                <option>Dar es Salaam</option>
              </select>
            </label>
            <label className="filter-field">
              <small>GUESTS</small>
              <select value={guests} onChange={e => setGuests(e.target.value)}>
                <option>1 Guest</option><option>2 Guests</option><option>3 Guests</option><option>4 Guests</option><option>5+ Guests</option>
              </select>
            </label>
            <label className="filter-field">
              <small>YACHT TYPE</small>
              <select value={yachtType} onChange={e => setYachtType(e.target.value)}>
                <option>Any Yacht</option><option>Catamaran</option><option>Motor Yacht</option><option>Sailing Yacht</option>
              </select>
            </label>
            <label className="filter-field date-field">
              <small>DATE</small>
              <input aria-label="Choose date" type="date" value={date} onChange={e => setDate(e.target.value)} />
            </label>
            <button className="search-button" type="button" aria-label="Explore matching experiences" onClick={explore}>⌕</button>
          </div>

          <div className="featured-strip" aria-label="Featured yacht experiences">
            {experiences.map(item => (
              <a className="featured-card" href="#experiences" key={item.title}>
                <img src={item.image} alt="" />
                <span className="featured-info"><b>{item.title}</b><small>{item.label}</small><strong>ENQUIRE NOW ↗</strong></span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="content-section" id="fleet">
        <div className="section-intro"><span>YOUR TIME ON THE WATER</span><h2>Explore the <em>fleet.</em></h2><p>Find the right setting for a private escape, a celebration or a day out on the ocean.</p></div>
        <div className="experience-grid" id="experiences">
          {experiences.map(item => <article className="experience-card" key={item.title}><img src={item.image} alt={item.title} /><div><small>{item.label}</small><h3>{item.title}</h3><a href="#booking">MAKE AN ENQUIRY ↗</a></div></article>)}
        </div>
      </section>
      <section className="destination-section" id="destinations"><span>DISCOVER THE COAST</span><h2>Made for the <em>ocean.</em></h2><p>Explore island escapes, private yacht parties and special moments along Tanzania's coastline.</p><div className="destination-pills"><span>ZANZIBAR</span><span>MBUDYA ISLAND</span><span>DAR ES SALAAM</span></div></section>
      <section className="about-section" id="about"><span>THE TANZANIA EXPERIENCE</span><h2>Make the ocean <em>your escape.</em></h2><p>From relaxed coastal trips to unforgettable celebrations at sea, start planning your time on the water.</p><a href="#booking" className="btn-primary">PLAN YOUR CRUISE ↗</a></section>
      <footer id="contact"><b>TANZANIA YACHT CRUISING</b><a href="#booking">CONTACT &amp; ENQUIRIES ↗</a></footer>
    </main>
  );
}
