"use client";

import { useEffect, useRef, useState } from "react";

const slides = [
  { name: "MISSBEVIOUR CATAMARAN", cutout: "/yacht-cutouts/missbeviour-catamaran.png", image: "https://www.daressalaamrocktheyacht.com/__l5e/assets-v1/7573dd1a-4c73-4492-8e5d-da85f9b30545/cat-ms-behavior-01.jpg", subtitle: "KUKODISHA CATAMARAN BINAFSI · ZANZIBAR", tagline: "Wageni 20 · Safari ya nusu siku, siku nzima au kukaa baharini" },
  { name: "FASTA FASTA", cutout: "/yacht-cutouts/fasta-fasta.png", image: "https://cdn3.take.app/media/cmh3k3n6n000b04ju1eo021xl.jpg?width=1920", subtitle: "KUKODISHA YACHT BINAFSI · TANZANIA", tagline: "Wageni 20 · Safari ya siku nzima baharini" },
  { name: "BUTTFLY CATAMARANI", cutout: "/yacht-cutouts/buttfly-catamarani.png", image: "https://www.daressalaamrocktheyacht.com/__l5e/assets-v1/02e9a2ee-8bcf-4a42-bc8d-893c46668e69/cat-butterfly-01.jpg", subtitle: "MATUKIO YA CATAMARAN · ZANZIBAR", tagline: "Wageni 25 · Safari ya nusu siku, siku nzima au saa 24" },
  { name: "ALBION CATAMARANI", cutout: "/yacht-cutouts/albion-catamarani.png", image: "https://zanzibarrocktheyacht.com/__l5e/assets-v1/448b3896-a383-4ec9-a93a-1d509a0e7512/cat-albion-01.jpg", subtitle: "KUKODISHA CATAMARAN BINAFSI · TANZANIA", tagline: "Wageni 25 · Safari ya nusu siku, siku nzima au saa 24" },
  { name: "WAVE RIDE", cutout: "/yacht-cutouts/wave-ride.png", image: "https://static.wixstatic.com/media/5eb0b6_6746f1541a18422ca8187912462f437c~mv2_d_2566_1440_s_2.jpg/v1/fit/w_2500%2Ch_1330%2Cal_c/5eb0b6_6746f1541a18422ca8187912462f437c~mv2_d_2566_1440_s_2.jpg", subtitle: "SAFARI YA BOTI BINAFSI · ZANZIBAR", tagline: "Wageni 10 · Safari ya siku nzima, chakula kinapatikana" },
  { name: "LUXURY SPEED BOAT", cutout: "/yacht-cutouts/luxury-speed-boat.png", image: "https://images.boatsgroup.com/resize/1/9/28/2025-cigarette-52-thunder-power-9980928-20251015074143712-2.jpg", subtitle: "BOTI YA KASI YA KIFAHARI · TANZANIA", tagline: "Wageni 10 · Vifurushi vya kawaida na vya kifahari" },
  { name: "KOBA 2 SPEEDBOAT", cutout: "/yacht-cutouts/koba-2-speedboat.png", image: "https://cdn3.take.app/media/cmh3kvcaz000l04l2hzoi48s1.jpg?width=1920", subtitle: "BOTI YA KASI BINAFSI · ZANZIBAR", tagline: "Wageni 5 · Safari ya boti binafsi" },
  { name: "PRIVATE BOAT", cutout: "/yacht-cutouts/private-boat.png", image: "https://cdn3.take.app/media/cmh3ljz6h000104jv125l16dy.jpg?width=1920", subtitle: "SAFARI YAKO BINAFSI · TANZANIA", tagline: "Wageni 5 · Kukodisha boti binafsi kwa siku nzima" }
];
export default function HomePage() {
  const [slide, setSlide] = useState(0);
  const [slideDirection, setSlideDirection] = useState(1);
  const [previousSlide, setPreviousSlide] = useState(0);
  const [transitionActive, setTransitionActive] = useState(false);
  const lastSlide = useRef(0);
  const touchStartY = useRef(0);
  const wheelLock = useRef(false);
  const changeSlide = (direction: number) => { setSlideDirection(direction > 0 ? 1 : -1); setSlide(index => (index + direction + slides.length) % slides.length); };
  const selectSlide = (index: number) => { const forward = (index - slide + slides.length) % slides.length; const backward = (slide - index + slides.length) % slides.length; setSlideDirection(forward <= backward ? 1 : -1); setSlide(index); };
  const [menuOpen, setMenuOpen] = useState(false);
  const [status, setStatus] = useState("");
  const [selectedYacht, setSelectedYacht] = useState("");
  const [bookingBusy, setBookingBusy] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [bookingOpen, setBookingOpen] = useState(false);
  const current = slides[slide];

  useEffect(() => {
    const stopPageWheelOverOrbit = (event: WheelEvent) => {
      const target = event.target;
      if (!(target instanceof Element) || !target.closest(".hero-orbit")) return;
      if (event.cancelable) event.preventDefault();
      event.stopImmediatePropagation();
      if (wheelLock.current || Math.abs(event.deltaY) < 8) return;
      wheelLock.current = true;
      const direction = event.deltaY > 0 ? 1 : -1;
      setSlideDirection(direction);
      setSlide(index => (index + direction + slides.length) % slides.length);
      window.setTimeout(() => { wheelLock.current = false; }, 700);
    };
    window.addEventListener("wheel", stopPageWheelOverOrbit, { capture: true, passive: false });
    return () => window.removeEventListener("wheel", stopPageWheelOverOrbit, true);
  }, []);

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
      preloadImage.referrerPolicy = "no-referrer";
      preloadImage.decoding = "async";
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
    const timer = window.setInterval(() => changeSlide(1), 9000);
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

    <div id="home" />
    <section className="hero" id="yachts" onWheelCapture={e=>{if(!(e.target as HTMLElement).closest(".hero-orbit"))return;e.preventDefault();e.stopPropagation();if(wheelLock.current || Math.abs(e.deltaY)<10)return;wheelLock.current=true;changeSlide(e.deltaY>0?1:-1);window.setTimeout(()=>{wheelLock.current=false;},700);}} onTouchStart={e=>{touchStartY.current=e.changedTouches[0]?.clientY ?? 0;}} onTouchEnd={e=>{const delta=(e.changedTouches[0]?.clientY ?? 0)-touchStartY.current;if(Math.abs(delta)>45)changeSlide(delta<0?1:-1);}} onWheel={e=>{if(wheelLock.current || Math.abs(e.deltaY)<24)return;wheelLock.current=true;changeSlide(e.deltaY>0?1:-1);window.setTimeout(()=>{wheelLock.current=false;},850);}}>
      <div className="hero-bg">
        <img key={`backdrop-${slide}`} className="hero-slide-image hero-slide-backdrop" data-slide={slide} data-direction={slideDirection} src={current.image} alt="" aria-hidden="true" referrerPolicy="no-referrer" decoding="async"/>
        {transitionActive && previousSlide !== slide && <img key={`previous-${previousSlide}`} className="hero-slide-image hero-slide-previous" data-slide={previousSlide} data-direction={slideDirection} src={slides[previousSlide].image} alt="" aria-hidden="true" referrerPolicy="no-referrer" decoding="async"/>}
        <img key={slide} id="heroBg" className="hero-slide-image hero-slide-current" data-slide={slide} data-direction={slideDirection} src={current.image} alt={`${current.name} cruising on the Indian Ocean`} referrerPolicy="no-referrer" loading="eager" fetchPriority="high" decoding="async"/>
      </div><div className="hero-overlay"/>
      <div className="hero-orbit" aria-label="Sogeza juu au chini kuchunguza yacht" onWheel={e=>{e.preventDefault();e.stopPropagation();if(wheelLock.current || Math.abs(e.deltaY)<12)return;wheelLock.current=true;changeSlide(e.deltaY>0?1:-1);window.setTimeout(()=>{wheelLock.current=false;},700);}} onTouchStart={e=>{e.preventDefault();e.stopPropagation();touchStartY.current=e.changedTouches[0]?.clientY ?? 0;}} onTouchMove={e=>{e.preventDefault();e.stopPropagation();}} onTouchEnd={e=>{e.preventDefault();e.stopPropagation();const delta=(e.changedTouches[0]?.clientY ?? 0)-touchStartY.current;if(Math.abs(delta)>28)changeSlide(delta<0?1:-1);}}>
        <div className="hero-orbit-track" aria-hidden="true"/>
        {slides.map((item,index)=>{
          const relative = (index - slide + slides.length) % slides.length;
          if (relative !== 0 && relative !== 1 && relative !== slides.length - 1) return null;
          const slot = relative === 0 ? 0 : relative === 1 ? 1 : -1;
          const angle = slot === 0 ? 180 : slot < 0 ? 150 : 210;
          return <button type="button" key={item.name} className={slot===0?"hero-orbit-item active":"hero-orbit-item adjacent"} style={{"--orbit-angle":angle+"deg","--orbit-radius":"218px"} as React.CSSProperties} aria-label={`Show ${item.name}`} aria-current={slot===0?"true":undefined} onClick={e=>{e.stopPropagation();selectSlide(index);}}>
            <img src={item.image} alt="" loading="lazy" referrerPolicy="no-referrer"/>
          </button>;
        })}
      </div>

      <div className="hero-content">
        <h1 className="hero-yacht-title" key={current.name}>{current.name}</h1>
        <div className="hero-copy">
          <div className="hero-details" key={`details-${current.name}`}><p className="hero-subtitle">{current.subtitle}</p><p className="hero-tagline">{current.tagline}</p></div>
          <div className="hero-buttons" key={`actions-${current.name}`}><button type="button" className="hero-booking" onClick={()=>{setSelectedYacht(current.name);setBookingOpen(true);}} aria-label="Weka nafasi ya yacht hii"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18M8 14h3"/></svg><span>BOOK NOW</span></button></div>
        </div>
      </div>
      <div className="hero-footer-row">

        <div className="scroll-indicator"><span>SCROLL TO EXPLORE</span><i/></div>
        <div className="hero-bottom"><span>01 / 03 — GUNDUA COAST</span><span>CHARTERS PRIVATE ZA YACHT · TANZANIA</span></div>
      </div>
    </section>

    <section className="escape-section" id="about"><div className="escape-container">
      <div className="escape-header"><p className="section-kicker">01 — GUNDUA INDIAN OCEAN</p><h2 className="reveal">DISCOVER THE OCEAN,<br/>EXPERIENCE <em>MORE.</em></h2><p className="section-description reveal">Discover Tanzania from the water. Enjoy private charters, island escapes and unforgettable sunsets, planned around you.</p>
        <div className="escape-options reveal"><article><div className="escape-option-icon">◷</div><h4>Private yacht charter</h4><p>Enjoy time at sea with an experience tailored to your plans.</p></article><article><div className="escape-option-icon">⌖</div><h4>Plan your trip</h4><p>Share your preferred date and group size. Our team will help plan your trip.</p></article></div>
      </div>
      <div className="escape-image reveal"><img className="parallax-img" src="https://images.unsplash.com/photo-1605281317010-fe5ffe798166?w=1100&q=85" alt="Yacht ya kifahari baharini"/></div>
    </div></section>

    <section className="interior-section" id="experiences"><img src="https://images.boatsgroup.com/resize/1/90/75/2025-fountaine-pajot-power-80-power-9589075-20250709074520170-1.jpg" alt="Ndani ya yacht ya kifahari" className="interior-image parallax-img"/><div className="interior-overlay"><div className="interior-content reveal"><p className="section-kicker">DISCOVER THE CALM OF THE OCEAN</p><h2>Experience <em>Exceptional</em> Luxury</h2><p>Step away from the everyday and discover the beauty of the Indian Ocean. Every journey begins with your idea of the perfect escape.</p><button type="button" className="btn-primary" onClick={()=>setBookingOpen(true)}>Book now ↗</button></div></div></section>



    <section className="cta-section" id="contact"><div className="cta-content reveal"><p className="section-kicker">04 — CHARTERS YAKO INAANZIA HAPA</p><h2>Ready to <em>set sail?</em></h2><p>Tell us about your ideal trip. Get in touch and let us plan your Tanzania ocean experience.</p><div className="cta-buttons"><button type="button" className="btn-primary" onClick={()=>setBookingOpen(true)}>Book now ↗</button><a href="#contact" className="btn-secondary">Contact us</a></div></div></section>

    {bookingOpen && <div className="booking-modal-backdrop" role="presentation" onClick={()=>setBookingOpen(false)}><section className="enquiry-section booking-modal" role="dialog" aria-modal="true" aria-label="Fomu ya booking" onClick={event=>event.stopPropagation()}><button type="button" className="booking-modal-close" aria-label="Funga" onClick={()=>setBookingOpen(false)}>×</button><div className="enquiry-intro"><p className="section-kicker">TUPANGE CHARTERS YAKO</p><h2>Choose your <em>experience.</em></h2><p>Fill in your details and our team will confirm availability.</p><p className="enquiry-note"></p></div><form className="enquiry-form" onSubmit={submitEnquiry}><div className="form-title"><b>BOOKING FORM</b><small>* REQUIRED FIELDS</small></div><div className="form-grid">
      <label>Full name *<input name="name" placeholder="Andika jina lako" required/></label><label>Phone number *<input name="phone" type="tel" placeholder="+255 ..." required/></label><label>Email address *<input name="email" type="email" placeholder="name@example.com" required/></label><label>Yacht *<select name="yacht" value={selectedYacht} onChange={e=>setSelectedYacht(e.target.value)} required><option value="">Select a yacht</option>{slides.map(y=><option key={y.name} value={y.name}>{y.name}</option>)}</select></label><label>Preferred date *<input name="date" type="date" required min={new Date().toISOString().slice(0,10)}/></label><label>Number of guests<select name="guests" defaultValue="2">{Array.from({length:25},(_,i)=>i+1).map(count=><option key={count} value={count}>{count}</option>)}</select></label><label className="full-field">Your message<textarea name="message" rows={4} placeholder="Tuambie kuhusu safari yako..."/></label></div><button className="submit-enquiry" type="submit" disabled={bookingBusy}>{bookingBusy ? "INATUMA..." : "TUMA OMBI LA NAFASI"} <span>↗</span></button>{status&&<p className="form-status" role="status">{status}</p>}<p className="form-footnote">Your request will be submitted on this website. Our team will confirm availability.</p></form></section></div>}

    <footer className="footer"><div className="footer-container"><div className="footer-top"><div className="footer-brand"><a href="#home" className="nav-logo"><img src="/brand/tanzania-yacht-cruising-logo.webp" alt="Tanzania Yacht Cruising" /></a><p>Discover Tanzania from a different perspective. Your ocean journey starts here.</p></div><div className="footer-col"><h4>Explore</h4><a href="#yachts">Fleet</a><a href="#experiences">Safari</a><a href="#about">About us</a></div><div className="footer-col"><h4>Company</h4><a href="#contact">Contact us</a><button type="button" onClick={()=>setBookingOpen(true)}>Book now</button></div><div className="footer-col"><h4>Discover</h4><a href="#home">Tanzania coast</a><a href="#yachts">Private charters</a><a href="#yachts">Island tours</a></div></div><div className="footer-bottom"><p>© {new Date().getFullYear()} TANZANIA YACHT CRUISING. ALL RIGHTS RESERVED.</p><div className="footer-socials"><a href="#contact" aria-label="Mawasiliano">↗</a></div></div></div></footer>
  </main>;
}
