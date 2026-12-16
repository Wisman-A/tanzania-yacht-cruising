"use client";

import { useEffect, useState } from "react";
import { gsap } from "gsap";

const experiences = [
  { title: "Private Yacht Charters", label: "YOUR BOAT. YOUR EXPERIENCE.", description: "Private time on the water for family, friends, celebrations and special occasions." },
  { title: "Island Hopping", label: "DISCOVER TANZANIA'S COAST", description: "Explore coastal escapes including Mbudya Island, Bongoyo Island and nearby sandbanks." },
  { title: "Sunset Cruises", label: "GOLDEN HOUR AT SEA", description: "Enjoy the coastline from the water as the day draws to a close." },
  { title: "Live-Aboard Trips", label: "MORE TIME ON THE OCEAN", description: "An extended experience at sea, available on selected catamaran charters." }
];

const fleet = [
  { name: "Missbeviour Catamaran", type: "CATAMARAN", capacity: "Up to 20 guests", details: "Half-day, full-day and live-aboard charter options." },
  { name: "Fasta Fasta", type: "CATAMARAN", capacity: "Up to 20 guests", details: "Listed operating window: 11:00 AM – 6:00 PM." },
  { name: "Buttfly Catamaran", type: "CATAMARAN", capacity: "Up to 25 guests", details: "Private group charter." },
  { name: "Albion Catamaran", type: "CATAMARAN", capacity: "Up to 25 guests", details: "Private group charter." },
  { name: "Wave Ride", type: "SPEEDBOAT", capacity: "Up to 10 guests", details: "TZS 1,000,000 / USD 500 without food; TZS 1,400,000 / USD 570 with food." },
  { name: "Luxury Speed Boat", type: "SPEEDBOAT", capacity: "Up to 10 guests", details: "Listed operating window: 10:00 AM – 6:00 PM." },
  { name: "Koba 2 – Private Boat", type: "PRIVATE BOAT", capacity: "Up to 5 guests", details: "Listed operating window: 10:00 AM – 6:00 PM." }
];

const destinations = ["Mbudya Island", "Bongoyo Island", "Sandbanks", "Tanzania Coastal Routes"];

export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [destination, setDestination] = useState("Dar es Salaam Coast");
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
            <a href="#fleet" onClick={closeMenu}>OUR FLEET</a>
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
            <div className="eyebrow"><span>PRIVATE BOAT &amp; YACHT CHARTERS IN TANZANIA</span></div>
            <h2>FIND YOUR<br />ESCAPE,<br />LIVE IT TODAY.</h2>
            <div className="hero-actions"><a className="btn-coral" href="#fleet">EXPLORE OUR FLEET</a><a className="btn-glass" href="#experiences">DISCOVER EXPERIENCES</a></div>
          </div>
          <div className="yacht-stage" id="yacht-wrapper">
            <img src="https://images.boats.com/resize/1/69/34/2025-custom-omaya-50-power-catamaran-power-9526934-20250814133012886-1.jpg?t=1767809811000" alt="Luxury catamaran yacht at sea" />
          </div>
        </div>

        <div className="bottom-area" id="bottom-bar">
          <div className="booking-panel" id="booking">
            <label className="filter-field"><small>DESTINATION</small><select value={destination} onChange={e => setDestination(e.target.value)}><option>Dar es Salaam Coast</option><option>Mbudya Island</option><option>Bongoyo Island</option><option>Sandbanks</option><option>Coastal Routes</option></select></label>
            <label className="filter-field"><small>GUESTS</small><select value={guests} onChange={e => setGuests(e.target.value)}><option>1 Guest</option><option>2 Guests</option><option>3 Guests</option><option>4 Guests</option><option>5 Guests</option><option>6–10 Guests</option><option>11–20 Guests</option><option>21–25 Guests</option></select></label>
            <label className="filter-field"><small>BOAT TYPE</small><select value={yachtType} onChange={e => setYachtType(e.target.value)}><option>Any Yacht</option><option>Catamaran</option><option>Speedboat</option><option>Private Boat</option></select></label>
            <label className="filter-field"><small>DATE</small><input aria-label="Choose date" type="date" value={date} onChange={e => setDate(e.target.value)} /></label>
            <button className="search-button" type="button" aria-label="Explore fleet" onClick={explore}>⌕</button>
          </div>
          <div className="featured-strip" aria-label="Featured experiences">
            {experiences.slice(0, 2).map(item => <a className="featured-card" href="#experiences" key={item.title}><span><small>{item.label}</small><b>{item.title}</b><strong>EXPLORE ↗</strong></span></a>)}
          </div>
        </div>
      </section>

      <section className="content-section" id="fleet">
        <div className="section-heading"><span>CHOOSE YOUR VESSEL</span><h2>Explore our <em>fleet.</em></h2><p>From intimate speedboat outings to spacious catamaran charters, find a boat that suits your group and your day on the ocean.</p></div>
        <div className="fleet-grid">
          {fleet.map((boat) => <article className="fleet-card" key={boat.name}><div className="fleet-card-top"><span>{boat.type}</span><span>{boat.capacity}</span></div><h3>{boat.name}</h3><p>{boat.details}</p><a href="#booking">ENQUIRE ABOUT THIS BOAT ↗</a></article>)}
        </div>
        <p className="fleet-note">Availability, final pricing, inclusions and departure details are confirmed when you enquire.</p>
      </section>

      <section className="content-section experiences-section" id="experiences">
        <div className="section-heading"><span>MAKE THE DAY YOURS</span><h2>Time well spent <em>at sea.</em></h2><p>Choose the kind of coastal escape you want to experience.</p></div>
        <div className="experience-grid">
          {experiences.map(item => <article className="experience-card experience-text-card" key={item.title}><div><small>{item.label}</small><h3>{item.title}</h3><p>{item.description}</p><a href="#booking">MAKE AN ENQUIRY ↗</a></div></article>)}
        </div>
      </section>

      <section className="destination-section" id="destinations"><span>DISCOVER THE COAST</span><h2>Explore Tanzania's <em>blue waters.</em></h2><p>Plan a day around island escapes, sandbanks and the beautiful coastline of Dar es Salaam.</p><div className="destination-pills">{destinations.map(place => <span key={place}>{place.toUpperCase()}</span>)}</div></section>

      <section className="about-section" id="about"><span>THE TANZANIA YACHT CRUISING EXPERIENCE</span><h2>Your escape <em>starts here.</em></h2><p>Tanzania Yacht Cruising brings together private boat and yacht charter options for coastal exploration, celebrations and memorable days on the water.</p><a href="#booking" className="btn-coral">PLAN YOUR CRUISE ↗</a></section>
      <footer id="contact"><div><b>TANZANIA YACHT CRUISING</b><p>Private yacht and boat charter enquiries in Tanzania.</p></div><a href="#booking">CONTACT &amp; ENQUIRIES ↗</a></footer>
    </main>
  );
}
