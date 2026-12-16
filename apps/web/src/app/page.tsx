const yachts = [
  {
    name: "Private Yacht Charter",
    detail: "PARTIES · CELEBRATIONS · PRIVATE TRIPS",
    image: "https://images.unsplash.com/photo-1569263979104-865ab7cd8d13?auto=format&fit=crop&q=85&w=520"
  },
  {
    name: "Sunset Cruise",
    detail: "SUNSET · OCEAN VIEWS · SPECIAL MOMENTS",
    image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&q=85&w=520"
  }
];

export default function HomePage() {
  return (
    <main className="tyc-page">
      <nav className="top-nav">
        <a className="brand" href="#" aria-label="Tanzania Yacht Cruising home">
          <span className="brand-mark" aria-hidden="true">⌁</span>
          <span className="brand-copy"><strong>TANZANIA</strong><small>YACHT CRUISING</small></span>
        </a>
        <div className="nav-links">
          <a href="#destinations">DESTINATIONS</a>
          <a href="#fleet" className="active">FLEET</a>
          <a href="#experiences">EXPERIENCES</a>
          <a href="#about">ABOUT</a>
          <a href="#contact">CONTACT</a>
        </div>
        <a className="nav-cta" href="#book">BOOK A CRUISE <span>↗</span></a>
      </nav>

      <section className="hero-section">
        <div className="hero-bg-text" aria-hidden="true">
          <strong>TANZANIA</strong><span>YACHT CRUISING</span>
        </div>
        <div className="hero-grid">
          <div className="hero-copy">
            <div className="hero-kicker"><span className="kicker-dot" /> EXPLORE ZANZIBAR &amp; DAR ES SALAAM</div>
            <h1>FIND YOUR<br />ESCAPE,<br /><em>LIVE IT TODAY.</em></h1>
            <p>Chagua safari ya baharini, furahia private yacht parties, sunset cruises na safari za Mbudya Island.</p>
            <div className="hero-actions">
              <a className="primary-btn" href="#fleet">EXPLORE THE FLEET <span>↗</span></a>
              <a className="tour-link" href="#experiences"><span className="play-icon">▶</span> DISCOVER EXPERIENCES</a>
            </div>
          </div>
          <div className="hero-yacht">
            <img src="https://images.unsplash.com/photo-1505044157792-7937461869be?auto=format&fit=crop&q=85&w=1200" alt="Luxury yacht cruising on the ocean" />
            <span className="image-caption">THE INDIAN OCEAN · TANZANIA</span>
          </div>
        </div>

        <div className="booking-dock" id="book">
          <a className="booking-item" href="#destinations"><small>DESTINATION</small><strong>⌖ &nbsp; Zanzibar / Mbudya</strong></a>
          <a className="booking-item" href="#fleet"><small>EXPERIENCE</small><strong>✧ &nbsp; Yacht charter</strong></a>
          <a className="booking-item" href="#contact"><small>DATE</small><strong>▦ &nbsp; Choose your date</strong></a>
          <a className="dock-button" href="#contact">ENQUIRE NOW <span>↗</span></a>
        </div>
      </section>

      <section className="fleet-section" id="fleet">
        <div className="section-heading">
          <div><span className="section-kicker">YOUR TIME ON THE WATER</span><h2>Choose your <em>experience.</em></h2></div>
          <a href="#contact" className="text-link">VIEW ALL EXPERIENCES ↗</a>
        </div>
        <div className="yacht-cards">
          {yachts.map((yacht) => (
            <article className="yacht-card" key={yacht.name}>
              <img src={yacht.image} alt={yacht.name} />
              <div className="card-overlay">
                <span>{yacht.detail}</span>
                <h3>{yacht.name}</h3>
                <a href="#contact">ENQUIRE <b>↗</b></a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="destinations-section" id="destinations">
        <span className="section-kicker">DISCOVER THE COAST</span>
        <h2>Made for the <em>ocean.</em></h2>
        <p>From island escapes to celebrations at sea, discover experiences around Tanzania's beautiful coastline.</p>
        <div className="destination-tags"><span>ZANZIBAR</span><span>MBUDYA ISLAND</span><span>DAR ES SALAAM</span></div>
      </section>

      <footer id="contact"><span>TANZANIA YACHT CRUISING</span><a href="mailto:info@tanzaniayachtcruising.com">CONTACT THE TEAM ↗</a></footer>
    </main>
  );
}
