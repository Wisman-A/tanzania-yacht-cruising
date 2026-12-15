export default function HomePage() {
  return (
    <main className="shell">
      <nav className="nav">
        <a className="brand" href="/">TANZANIA <span>YACHT CRUISING</span></a>
        <div className="navLinks"><a href="#experiences">Experiences</a><a href="#destinations">Destinations</a><a className="navButton" href="#booking">Explore yachts</a></div>
      </nav>
      <section className="hero">
        <p className="eyebrow">THE INDIAN OCEAN, YOUR WAY</p>
        <h1>Discover Tanzania<br/><em>from the sea.</em></h1>
        <p className="intro">Private yacht experiences, extraordinary coastlines and unforgettable island escapes.</p>
        <a className="cta" href="#experiences">Explore experiences <span>↗</span></a>
        <div className="heroNote"><span>01 / 03</span><span>Unguja · Zanzibar · Tanzania</span></div>
      </section>
      <section id="experiences" className="below">
        <p className="eyebrow">CURATED ON THE COAST</p>
        <h2>Time well spent<br/><em>on the water.</em></h2>
        <p>Our yacht collection and booking experiences are being prepared. Browse, choose your journey and book with confidence soon.</p>
      </section>
      <footer id="destinations">TANZANIA YACHT CRUISING <span>Luxury journeys. Local waters.</span></footer>
    </main>
  );
}
