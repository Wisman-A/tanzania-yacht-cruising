"use client";

import { useEffect, useRef, useState } from "react";

const slides = [
  { name: "MISSBEVIOUR CATAMARAN", image: "https://cdn3.take.app/media/cmh1tlwya000004l13hp97nf6.jpg?width=1920", subtitle: "PRIVATE CATAMARAN CHARTER · ZANZIBAR", tagline: "20 guests · Half day, full day and live aboard experiences" },
  { name: "FASTA FASTA", image: "https://cdn3.take.app/media/cmh3k3n6n000b04ju1eo021xl.jpg?width=1920", subtitle: "PRIVATE YACHT CHARTER · TANZANIA", tagline: "20 guests · Full day at sea" },
  { name: "BUTTFLY CATAMARANI", image: "https://cdn3.take.app/media/cmh3ibken000004lc8tg46ndu.jpeg?width=1920", subtitle: "CATAMARAN EXPERIENCES · ZANZIBAR", tagline: "25 guests · Half day, full day and 24-hour charters" },
  { name: "ALBION CATAMARANI", image: "https://cdn3.take.app/media/cmh3ko5n2000e04l27cradxj1.jpg?width=1920", subtitle: "PRIVATE CATAMARAN CHARTER · TANZANIA", tagline: "25 guests · Half day, full day and 24-hour charters" },
  { name: "WAVE RIDE", image: "https://cdn3.take.app/media/cmh3j9ld8000104l1cxmzabdd.jpeg?width=1920", subtitle: "PRIVATE BOAT EXPERIENCE · ZANZIBAR", tagline: "10 guests · Full day charter with food option" },
  { name: "LUXURY SPEED BOAT", image: "https://cdn3.take.app/media/cmh3jjp3j000004l736rg7p3g.jpg?width=1920", subtitle: "LUXURY SPEED BOAT · TANZANIA", tagline: "10 guests · Standard and premium packages" },
  { name: "KOBA 2 SPEEDBOAT", image: "https://cdn3.take.app/media/cmh3kvcaz000l04l2hzoi48s1.jpg?width=1920", subtitle: "PRIVATE SPEEDBOAT · ZANZIBAR", tagline: "5 guests · Private boat experience" },
  { name: "PRIVATE BOAT", image: "https://cdn3.take.app/media/cmh3ljz6h000104jv125l16dy.jpg?width=1920", subtitle: "YOUR PRIVATE ESCAPE · TANZANIA", tagline: "5 guests · Full day private charter" }
];
export default function HomePage() {
  const [slide, setSlide] = useState(0);
  const [previousSlide, setPreviousSlide] = useState(0);
  const [transitionActive, setTransitionActive] = useState(false);
  const lastSlide = useRef(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [status, setStatus] = useState("");
  const [selectedYacht, setSelectedYacht] = useState("");
  const [bookingBusy, setBookingBusy] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [bookingOpen, setBookingOpen] = useState(false);
  const current = slides[slide];

  useEffect(() => {
    const onScroll = () => document.querySelector(".nav")?.classList.toggle("scrolled", window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = ["home", "yachts", "about", "contact"];
    const nodes = ids.map(id => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter(entry => entry.isIntersecting).sort((a,b) => b.intersectionRatio-a.intersectionRatio)[0];
      if (visible) setActiveSection(visible.target.id);
    }, { rootMargin: "-28% 0px -48% 0px", threshold: [0, .15, .35, .6] });
    nodes.forEach(node => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    slides.forEach(({ image }) => {
      const preloadImage = new window.Image();
      preloadImage.src = image;
    });
  }, []);

  useEffect(() => {
    if (lastSlide.current === slide) return;
    setPreviousSlide(lastSlide.current);
    lastSlide.current = slide;
    setTransitionActive(true);
    const timer = window.setTimeout(() => setTransitionActive(false), 1700);
    return () => window.clearTimeout(timer);
  }, [slide]);

  useEffect(() => {
    const timer = window.setInterval(() => setSlide(v => (v + 1) % slides.length), 9000);
    return () => window.clearInterval(timer);
  }, [slide]);

  async function submitEnquiry(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (bookingBusy) return;
    const formElement = event.currentTarget;
    setBookingBusy(true);
    setStatus("");
    const form = new FormData(event.currentTarget);
    const payload = {
      yacht: String(form.get("yacht") || ""),
      name: String(form.get("name") || ""),
      phone: String(form.get("phone") || ""),
      email: String(form.get("email") || ""),
      date: String(form.get("date") || ""),
      guests: Number(form.get("guests") || 0),
      message: String(form.get("message") || "")
    };
    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Booking request failed. Please try again.");
      setStatus("We received your request. Your reference number is " + result.reference + ". Our team will contact you to confirm availability.");
      formElement.reset();
      setSelectedYacht("");
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Something went wrong. Please try again.");
    } finally {
      setBookingBusy(false);
    }
  }

  return <main className="ocean-site">
    
    <nav className="nav">
      <a href="#home" className="nav-logo"><img src="/brand/tanzania-yacht-cruising-logo.webp" alt="Tanzania Yacht Cruising" /></a>
      <ul className="nav-links desktop-nav-links">
        <li><a href="#yachts">Fleet</a></li><li><a href="#about">About</a></li><li><a href="#experiences">Experiences</a></li><li><a href="#contact">Contact</a></li>
      </ul>
      <div className="nav-actions">
        <a href="#yachts" className="nav-compare">Fleet</a>
        <button type="button" className="nav-cta" onClick={()=>setBookingOpen(true)}>WEKA BOOKING</button>
      </div>
      <button className="nav-toggle" aria-label={menuOpen ? "Close menu" : "Fungua menyu"} aria-expanded={menuOpen} onClick={()=>setMenuOpen(v=>!v)}><span/><span/><span/></button>
      {menuOpen && <div className="fleet-menu-backdrop" onClick={()=>setMenuOpen(false)}>
        <section className="fleet-menu company-sidebar" role="dialog" aria-modal="true" aria-label="Company menu" onClick={event=>event.stopPropagation()}>
          <div className="fleet-menu-heading"><div><p className="section-kicker">TANZANIA YACHT CRUISING</p><h2>MENU</h2></div><button type="button" className="fleet-menu-close" aria-label="Close menu" onClick={()=>setMenuOpen(false)}>×</button></div>
          <nav className="company-sidebar-links">
            <a href="#about" onClick={()=>setMenuOpen(false)}>About us</a>
            <a href="#yachts" onClick={()=>setMenuOpen(false)}>Our fleet</a>
            <a href="#experiences" onClick={()=>setMenuOpen(false)}>Experiences</a>
            <a href="#contact" onClick={()=>setMenuOpen(false)}>Contact</a>
            <button type="button" onClick={()=>{setMenuOpen(false);setBookingOpen(true);}}>BOOK NOW <span>↗</span></button>
          </nav>
        </section>
      </div>}
    </nav>

    <section className="hero" id="home">
      <div className="hero-bg" style={{ backgroundImage: `url("${current.image}")` }}>
        {transitionActive && previousSlide !== slide && <img key={`previous-${previousSlide}`} className="hero-slide-image hero-slide-previous" src={slides[previousSlide].image} alt="" aria-hidden="true"/>}
        <img key={slide} id="heroBg" className="hero-slide-image hero-slide-current" src={current.image} alt="Yacht cruising on the Indian Ocean"/>
      </div><div className="hero-overlay"/>
      <div className="hero-arc" aria-label="Choose a yacht">{[-3,-2,-1,0,1,2,3].map(offset=>{const i=(slide+offset+slides.length)%slides.length;const s=slides[i];return <button key={offset} type="button" data-arc-offset={offset} aria-label={`View ${s.name}`} aria-current={offset===0?"true":undefined} className={offset===0?"hero-arc-item active":"hero-arc-item"} onClick={()=>setSlide(i)}><img src={s.image} alt="" loading="lazy"/><span>{String(i+1).padStart(2,"0")}</span></button>})}</div>
      <div className="hero-content"><div className="hero-copy" key={current.name}>
        <p className="hero-kicker">TANZANIA · INDIAN OCEAN</p>
        <h1>{current.name}</h1>
        <div className="hero-details"><p className="hero-subtitle">{current.subtitle}</p><p className="hero-tagline">{current.tagline}</p></div>
        <div className="hero-buttons"><button type="button" className="hero-booking" onClick={()=>{setSelectedYacht(current.name);setBookingOpen(true);}} aria-label="Open yacht booking"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18M8 14h3"/></svg><span>BOOKING</span></button></div>
      </div></div>
      <div className="scroll-indicator"><span>SCROLL TO EXPLORE</span><i/></div>
      <div className="hero-bottom"><span>01 / 03 — GUNDUA COAST</span><span>CHARTERS PRIVATE ZA YACHT · TANZANIA</span></div>
    </section>

    <section className="featured-section yacht-showcase" id="yachts">
      <div
        className="yachts-carousel"
        ref={yachtTrackRef}
        onScroll={handleYachtScroll}
        onPointerDown={event => {
          if (event.pointerType !== "mouse" || (event.target as HTMLElement).closest("button")) return;
          const track = yachtTrackRef.current;
          if (!track) return;
          yachtDrag.current = { active: true, startX: event.clientX, startScroll: track.scrollLeft, moved: false };
          track.setPointerCapture(event.pointerId);
          track.classList.add("is-dragging");
        }}
        onPointerMove={event => {
          const drag = yachtDrag.current;
          const track = yachtTrackRef.current;
          if (!drag.active || !track) return;
          const delta = event.clientX - drag.startX;
          if (Math.abs(delta) > 5) drag.moved = true;
          track.scrollLeft = drag.startScroll - delta;
        }}
        onPointerUp={() => {
          yachtDrag.current.active = false;
          yachtTrackRef.current?.classList.remove("is-dragging");
        }}
        onPointerCancel={() => {
          yachtDrag.current.active = false;
          yachtTrackRef.current?.classList.remove("is-dragging");
        }}
      >
        <div className="yachts-track">
          {yachts.map((y, index) => <article
            className={index === activeYachtIndex ? "yacht-card reveal is-active" : index === (activeYachtIndex + yachts.length - 1) % yachts.length ? "yacht-card reveal is-prev" : index === (activeYachtIndex + 1) % yachts.length ? "yacht-card reveal is-next" : "yacht-card reveal is-away"}
            key={y.badge}
            ref={element => { yachtCardRefs.current[index] = element; }}
            onClick={() => { if (index !== activeYachtIndex) goToYacht(index); }}
            aria-current={index === activeYachtIndex ? "true" : undefined}
          >
            <div className="yacht-card-image"><img src={y.image} alt={y.name} loading={index < 3 ? "eager" : "lazy"}/><span className="yacht-card-badge">{y.badge}</span></div>
            <div className="yacht-card-body"><h3>{y.name}</h3><p>{y.description}</p><button type="button" onClick={event => { event.stopPropagation(); setSelectedYacht(y.name); setBookingOpen(true); }} className="book-now">BOOK THIS YACHT</button></div>
          </article>)}
        </div>
      </div>
      <div className="yacht-shelf-timeline" aria-label={`Yacht ${activeYachtIndex + 1} of ${yachts.length}`}>
        <span style={{ width: `${((activeYachtIndex + 1) / yachts.length) * 100}%` }} />
      </div>
    </section>
    <div className="yacht-traveller" ref={yachtTravellerRef} aria-hidden="true">
      <img src={yachts[activeYachtIndex].image} alt="" />
    </div>

    <div id="yachts" />
    <section className="escape-section" id="about"><div className="escape-container">
      <div className="escape-header"><p className="section-kicker">01 — GUNDUA INDIAN OCEAN</p><h2 className="reveal">DISCOVER THE OCEAN,<br/>EXPERIENCE <em>MORE.</em></h2><p className="section-description reveal">Discover Tanzania from the water. Enjoy private charters, island escapes and unforgettable sunsets, planned around you.</p>
        <div className="escape-options reveal"><article><div className="escape-option-icon">◷</div><h4>Private yacht charter</h4><p>Enjoy time at sea with an experience tailored to your plans.</p></article><article><div className="escape-option-icon">⌖</div><h4>Plan your trip</h4><p>Share your preferred date and group size. Our team will help plan your trip.</p></article></div>
      </div>
      <div className="escape-image reveal"><img className="parallax-img" src="https://images.unsplash.com/photo-1605281317010-fe5ffe798166?w=1100&q=85" alt="Luxury yacht at sea"/></div>
    </div></section>

    <section className="interior-section" id="experiences"><img src="https://images.unsplash.com/photo-1600077106724-9467e0ee9363?w=1920&q=85" alt="Luxury yacht interior" className="interior-image parallax-img"/><div className="interior-overlay"><div className="interior-content reveal"><p className="section-kicker">DISCOVER THE CALM OF THE OCEAN</p><h2>Experience <em>Exceptional</em> Luxury</h2><p>Step away from the everyday and discover the beauty of the Indian Ocean. Every journey begins with your idea of the perfect escape.</p><button type="button" className="btn-primary" onClick={()=>setBookingOpen(true)}>Book now ↗</button></div></div></section>



    <section className="cta-section" id="contact"><div className="cta-content reveal"><p className="section-kicker">04 — CHARTERS YAKO INAANZIA HAPA</p><h2>Ready to <em>set sail?</em></h2><p>Tell us about your ideal trip. Get in touch and let us plan your Tanzania ocean experience.</p><div className="cta-buttons"><button type="button" className="btn-primary" onClick={()=>setBookingOpen(true)}>Book now ↗</button><a href="#contact" className="btn-secondary">Contact us</a></div></div></section>

    {bookingOpen && <div className="booking-modal-backdrop" role="presentation" onClick={()=>setBookingOpen(false)}><section className="enquiry-section booking-modal" role="dialog" aria-modal="true" aria-label="Fomu ya booking" onClick={event=>event.stopPropagation()}><button type="button" className="booking-modal-close" aria-label="Funga" onClick={()=>setBookingOpen(false)}>×</button><div className="enquiry-intro"><p className="section-kicker">TUPANGE CHARTERS YAKO</p><h2>Choose your <em>experience.</em></h2><p>Fill in your details and our team will confirm availability.</p><p className="enquiry-note"></p></div><form className="enquiry-form" onSubmit={submitEnquiry}><div className="form-title"><b>BOOKING FORM</b><small>* REQUIRED FIELDS</small></div><div className="form-grid">
      <label>Full name *<input name="name" placeholder="Enter your name" required/></label><label>Phone number *<input name="phone" type="tel" placeholder="+255 ..." required/></label><label>Email address *<input name="email" type="email" placeholder="name@example.com" required/></label><label>Yacht *<select name="yacht" value={selectedYacht} onChange={e=>setSelectedYacht(e.target.value)} required><option value="">Select a yacht</option>{yachts.map(y=><opti