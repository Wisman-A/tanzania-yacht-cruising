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
const yachts = [
  { name: "MISSBEVIOUR CATAMARAN", description: "Wageni 20 · Safari ya nusu siku, siku nzima au kukaa ndani ya boti.", image: "https://cdn3.take.app/media/cmh1tlwya000004l13hp97nf6.jpg?width=1400", badge: "01" },
  { name: "FASTA FASTA", description: "Wageni 20 · Safari ya siku nzima · Saa 5:00 asubuhi–12:30 jioni.", image: "https://cdn3.take.app/media/cmh3k3n6n000b04ju1eo021xl.jpg?width=1400", badge: "02" },
  { name: "BUTTFLY CATAMARANI", description: "Wageni 25 · Safari ya nusu siku, siku nzima au saa 24.", image: "https://cdn3.take.app/media/cmh3ibken000004lc8tg46ndu.jpeg?width=1400", badge: "03" },
  { name: "ALBION CATAMARANI", description: "Wageni 25 · Safari ya nusu siku, siku nzima au saa 24.", image: "https://cdn3.take.app/media/cmh3ko5n2000e04l27cradxj1.jpg?width=1400", badge: "04" },
  { name: "WAVE RIDE", description: "Wageni 10 · Safari ya siku nzima · Chakula kinapatikana.", image: "https://cdn3.take.app/media/cmh3j9ld8000104l1cxmzabdd.jpeg?width=1400", badge: "05" },
  { name: "LUXURY SPEED BOAT", description: "Wageni 10 · Private charters ya siku nzima · Kifurushi cha kawaida au cha daraja la juu.", image: "https://cdn3.take.app/media/cmh3jjp3j000004l736rg7p3g.jpg?width=1400", badge: "06" },
  { name: "KOBA 2 SPEEDBOAT", description: "Wageni 5 · Safari ya boti binafsi · Chakula kinapatikana.", image: "https://cdn3.take.app/media/cmh3kvcaz000l04l2hzoi48s1.jpg?width=1400", badge: "07" },
  { name: "PRIVATE BOAT", description: "Wageni 5 · Private charters ya siku nzima · Kifurushi cha kawaida au cha daraja la juu.", image: "https://cdn3.take.app/media/cmh3ljz6h000104jv125l16dy.jpg?width=1400", badge: "08" }
];

export default function HomePage() {
  const [slide, setSlide] = useState(0);
  const [previousSlide, setPreviousSlide] = useState(0);
  const [transitionActive, setTransitionActive] = useState(false);
  const [heroPaused, setHeroPaused] = useState(false);
  const lastSlide = useRef(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [status, setStatus] = useState("");
  const [selectedYacht, setSelectedYacht] = useState("");
  const [activeYachtIndex, setActiveYachtIndex] = useState(0);
  const yachtTrackRef = useRef<HTMLDivElement>(null);
  const yachtCardRefs = useRef<(HTMLElement | null)[]>([]);
  const yachtTravellerRef = useRef<HTMLDivElement>(null);
  const yachtDrag = useRef({ active: false, startX: 0, startScroll: 0, moved: false });
  const yachtScrollTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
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

  function goToYacht(index: number) {
    const next = (index + yachts.length) % yachts.length;
    const track = yachtTrackRef.current;
    const card = yachtCardRefs.current[next];
    if (track && card) {
      track.scrollTo({
        left: card.offsetLeft - (track.clientWidth - card.clientWidth) / 2,
        behavior: "smooth"
      });
    }
  }

  function handleYachtScroll() {
    const track = yachtTrackRef.current;
    if (!track) return;
    const center = track.getBoundingClientRect().left + track.clientWidth / 2;
    let closest = 0;
    let distance = Number.POSITIVE_INFINITY;
    yachtCardRefs.current.forEach((card, index) => {
      if (!card) return;
      const cardCenter = card.getBoundingClientRect().left + card.clientWidth / 2;
      const currentDistance = Math.abs(center - cardCenter);
      if (currentDistance < distance) {
        distance = currentDistance;
        closest = index;
      }
    });
    setActiveYachtIndex(current => current === closest ? current : closest);
  }



  useEffect(() => {
    const fleet = document.getElementById("yachts");
    const destination = document.querySelector<HTMLElement>(".escape-image img");
    const traveller = yachtTravellerRef.current;
    if (!fleet || !destination || !traveller) return;
    let frame = 0;
    const renderJourney = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const sourceCard = yachtCardRefs.current[activeYachtIndex];
        const source = sourceCard?.querySelector<HTMLElement>(".yacht-card-image img");
        if (!source) return;
        const sourceRect = source.getBoundingClientRect();
        const targetRect = destination.getBoundingClientRect();
        const scrollY = window.scrollY;
        const sourceDoc = { left: sourceRect.left + scrollY, top: sourceRect.top + scrollY, width: sourceRect.width, height: sourceRect.height };
        const targetDoc = { left: targetRect.left + scrollY, top: targetRect.top + scrollY, width: targetRect.width, height: targetRect.height };
        const startScroll = sourceDoc.top + sourceDoc.height / 2 - window.innerHeight * 0.54;
        const endScroll = targetDoc.top + targetDoc.height / 2 - window.innerHeight * 0.5;
        const distance = Math.max(1, endScroll - startScroll);
        const progress = Math.max(0, Math.min(1, (scrollY - startScroll) / distance));
        const eased = progress * progress * (3 - 2 * progress);
        const start = { x: sourceDoc.left - startScroll, y: sourceDoc.top - startScroll, w: sourceDoc.width, h: sourceDoc.height };
        const end = { x: targetDoc.left - endScroll, y: targetDoc.top - endScroll, w: targetDoc.width, h: targetDoc.height };
        const x = start.x + (end.x - start.x) * eased;
        const y = start.y + (end.y - start.y) * eased;
        const w = start.w + (end.w - start.w) * eased;
        const h = start.h + (end.h - start.h) * eased;
        const active = progress > 0.015 && progress < 0.985;
        traveller.style.opacity = active ? "1" : "0";
        traveller.style.visibility = active ? "visible" : "hidden";
        traveller.style.width = `${w}px`;
        traveller.style.height = `${h}px`;
        traveller.style.transform = `translate3d(${x}px,${y}px,0) perspective(1100px) rotateY(${Math.sin(progress * Math.PI) * -13}deg) rotateZ(${Math.sin(progress * Math.PI) * 2.5}deg)`;
        source.style.visibility = active ? "hidden" : "";
        destination.style.visibility = active ? "hidden" : "";
        traveller.dataset.active = active ? "true" : "false";
      });
    };
    renderJourney();
    window.addEventListener("scroll", renderJourney, { passive: true });
    window.addEventListener("resize", renderJourney);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", renderJourney);
      window.removeEventListener("resize", renderJourney);
      const source = yachtCardRefs.current[activeYachtIndex]?.querySelector<HTMLElement>(".yacht-card-image img");
      if (source) source.style.visibility = "";
      destination.style.visibility = "";
    };
  }, [activeYachtIndex]);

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
    if (heroPaused) return;
    const timer = window.setInterval(() => setSlide(v => (v + 1) % slides.length), 12000);
    return () => window.clearInterval(timer);
  }, [slide, heroPaused]);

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

    <section className="hero" id="home" onMouseEnter={()=>setHeroPaused(true)} onMouseLeave={()=>setHeroPaused(false)} onFocus={()=>setHeroPaused(true)} onBlur={(event)=>{if(!event.currentTarget.contains(event.relatedTarget as Node|null))setHeroPaused(false);}}>
      <div className="hero-bg">
        {transitionActive && previousSlide !== slide && <img key={`previous-${previousSlide}`} className="hero-slide-image hero-slide-previous" src={slides[previousSlide].image} alt="" aria-hidden="true"/>}
        <img key={slide} id="heroBg" className="hero-slide-image hero-slide-current" src={current.image} alt="Yacht cruising on the Indian Ocean"/>
      </div><div className="hero-overlay"/>
      <div className="hero-arc" aria-label="Choose a yacht">{slides.map((s,i)=><button key={s.name} type="button" aria-label={`View ${s.name}`} aria-current={slide===i?"true":undefined} className={slide===i?"hero-arc-item active":"hero-arc-item"} onClick={()=>setSlide(i)}><img src={s.image} alt="" loading="lazy"/><span>{String(i+1).padStart(2,"0")}</span></button>)}</div>
      <div className="hero-content"><div className="hero-copy" key={current.name}>
        <p className="hero-kicker">TANZANIA · INDIAN OCEAN</p><h1>{current.name}</h1><p className="hero-subtitle">{current.subtitle}</p><p className="hero-tagline">{current.tagline}</p>
        
        <div className="hero-buttons"><a href="#yachts" className="btn-primary">Explore the fleet <span>↗</span></a><a href="#contact" className="btn-secondary">Plan your trip</a></div>
      </div></div>
      <div className="scroll-indicator"><span>SCROLL TO EXPLORE</span><i/></div>
      <div className="hero-bottom"><span>01 / 03 — GUNDUA COAST</span><span>CHARTERS PRIVATE ZA YACHT · TANZANIA</span></div>
    </section>

    <section className="featured-section yacht-showcase" id="yachts">
      <div className="section-header"><div><p className="section-kicker">TANZANIA · ZANZIBAR</p><h2 className="reveal">CHOOSE YOUR YACHT</h2><p className="fleet-intro">Swipe or drag to explore the fleet, then book your preferred yacht.</p></div></div>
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

    <section className="escape-section" id="about"><div className="escape-container">
      <div className="escape-header"><p className="section-kicker">01 — GUNDUA INDIAN OCEAN</p><h2 className="reveal">DISCOVER THE OCEAN,<br/>EXPERIENCE <em>MORE.</em></h2><p className="section-description reveal">Discover Tanzania from the water. Enjoy private charters, island escapes and unforgettable sunsets, planned around you.</p>
        <div className="escape-options reveal"><article><div className="escape-option-icon">◷</div><h4>Private yacht charter</h4><p>Enjoy time at sea with an experience tailored to your plans.</p></article><article><div className="escape-option-icon">⌖</div><h4>Plan your trip</h4><p>Share your preferred date and group size. Our team will help plan your trip.</p></article></div>
      </div>
      <div className="escape-image reveal"><img className="parallax-img" src="https://images.unsplash.com/photo-1605281317010-fe5ffe798166?w=1100&q=85" alt="Luxury yacht at sea"/></div>
    </div></section>

    <section className="interior-section" id="experiences"><img src="https://images.unsplash.com/photo-1600077106724-9467e0ee9363?w=1920&q=85" alt="Luxury yacht interior" className="interior-image parallax-img"/><div className="interior-overlay"><div className="interior-content reveal"><p className="section-kicker">DISCOVER THE CALM OF THE OCEAN</p><h2>Experience <em>Exceptional</em> Luxury</h2><p>Step away from the everyday and discover the beauty of the Indian Ocean. Every journey begins with your idea of the perfect escape.</p><button type="button" className="btn-primary" onClick={()=>setBookingOpen(true)}>Book now ↗</button></div></div></section>



    <section className="cta-section" id="contact"><div className="cta-content reveal"><p className="section-kicker">04 — CHARTERS YAKO INAANZIA HAPA</p><h2>Ready to <em>set sail?</em></h2><p>Tell us about your ideal trip. Get in touch and let us plan your Tanzania ocean experience.</p><div className="cta-buttons"><button type="button" className="btn-primary" onClick={()=>setBookingOpen(true)}>Book now ↗</button><a href="#contact" className="btn-secondary">Contact us</a></div></div></section>

    {bookingOpen && <div className="booking-modal-backdrop" role="presentation" onClick={()=>setBookingOpen(false)}><section className="enquiry-section booking-modal" role="dialog" aria-modal="true" aria-label="Fomu ya booking" onClick={event=>event.stopPropagation()}><button type="button" className="booking-modal-close" aria-label="Funga" onClick={()=>setBookingOpen(false)}>×</button><div className="enquiry-intro"><p className="section-kicker">TUPANGE CHARTERS YAKO</p><h2>Choose your <em>experience.</em></h2><p>Fill in your details and our team will confirm availability.</p><p className="enquiry-note"></p></div><form className="enquiry-form" onSubmit={submitEnquiry}><div className="form-title"><b>BOOKING FORM</b><small>* REQUIRED FIELDS</small></div><div className="form-grid">
      <label>Full name *<input name="name" placeholder="Enter your name" required/></label><label>Phone number *<input name="phone" type="tel" placeholder="+255 ..." required/></label><label>Email address *<input name="email" type="email" placeholder="name@example.com" required/></label><label>Yacht *<select name="yacht" value={selectedYacht} onChange={e=>setSelectedYacht(e.target.value)} required><option value="">Select a yacht</option>{yachts.map(y=><option key={y.badge} value={y.name}>{y.name}</option>)}</select></label><label>Preferred date *<input name="date" type="date" required min={new Date().toISOString().slice(0,10)}/></label><label>Number of guests<select name="guests" defaultValue="2">{Array.from({length:25},(_,i)=>i+1).map(count=><option key={count} value={count}>{count}</option>)}</select></label><label className="full-field">Your message<textarea name="message" rows={4} placeholder="Tell us about your trip..."/></label></div><button className="submit-enquiry" type="submit" disabled={bookingBusy}>{bookingBusy ? "SENDING..." : "SUBMIT BOOKING"} <span>↗</span></button>{status&&<p className="form-status" role="status">{status}</p>}<p className="form-footnote">Your request will be submitted on this website. Our team will confirm availability.</p></form></section></div>}

    <footer className="footer"><div className="footer-container"><div className="footer-top"><div className="footer-brand"><a href="#home" className="nav-logo"><img src="/brand/tanzania-yacht-cruising-logo.webp" alt="Tanzania Yacht Cruising" /></a><p>Discover Tanzania from a different perspective. Your ocean journey starts here.</p></div><div className="footer-col"><h4>Explore</h4><a href="#yachts">Fleet</a><a href="#experiences">Safari</a><a href="#about">About us</a></div><div className="footer-col"><h4>Company</h4><a href="#contact">Contact us</a><button type="button" onClick={()=>setBookingOpen(true)}>Book now</button></div><div className="footer-col"><h4>Discover</h4><a href="#home">Tanzania coast</a><a href="#yachts">Private charters</a><a href="#yachts">Island tours</a></div></div><div className="footer-bottom"><p>© {new Date().getFullYear()} TANZANIA YACHT CRUISING. ALL RIGHTS RESERVED.</p><div className="footer-socials"><a href="#contact" aria-label="Contact">↗</a></div></div></div></footer>
  </main>;
}
