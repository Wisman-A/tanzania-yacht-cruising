"use client";

import { useEffect, useRef, useState } from "react";

const slides = [
  { name: "TANZANIA", image: "https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?w=1920&q=85", subtitle: "BAHARI YA HINDI, KWA MTINDO MPYA", tagline: "Safari yako binafsi katika pwani ya Tanzania" },
  { name: "ZANZIBAR", image: "https://images.unsplash.com/photo-1605281317010-fe5ffe798166?w=1920&q=85", subtitle: "UHURU WA AINA YA PEKEE", tagline: "Gundua visiwa, fukwe zilizojificha na bahari wazi" },
  { name: "BAHARI", image: "https://images.unsplash.com/photo-1540946485063-a40da27545f8?w=1920&q=85", subtitle: "ANASA KWA CHAGUO LAKO", tagline: "Fanya kila dakika baharini iwe ya kukumbukwa" }
];
const yachts = [
  { name: "MISSBEVIOUR CATAMARAN", description: "Wageni 20 · Safari ya nusu siku, siku nzima au kukaa ndani ya boti.", image: "https://cdn3.take.app/media/cmh1tlwya000004l13hp97nf6.jpg?width=1400", badge: "01" },
  { name: "FASTA FASTA", description: "Wageni 20 · Safari ya siku nzima · Saa 5:00 asubuhi–12:30 jioni.", image: "https://cdn3.take.app/media/cmh3k3n6n000b04ju1eo021xl.jpg?width=1400", badge: "02" },
  { name: "BUTTFLY CATAMARANI", description: "Wageni 25 · Safari ya nusu siku, siku nzima au saa 24.", image: "https://cdn3.take.app/media/cmh3ibken000004lc8tg46ndu.jpeg?width=1400", badge: "03" },
  { name: "ALBION CATAMARANI", description: "Wageni 25 · Safari ya nusu siku, siku nzima au saa 24.", image: "https://cdn3.take.app/media/cmh3ko5n2000e04l27cradxj1.jpg?width=1400", badge: "04" },
  { name: "WAVE RIDE", description: "Wageni 10 · Safari ya siku nzima · Chakula kinapatikana.", image: "https://cdn3.take.app/media/cmh3j9ld8000104l1cxmzabdd.jpeg?width=1400", badge: "05" },
  { name: "LUXURY SPEED BOAT", description: "Wageni 10 · Safari binafsi ya siku nzima · Kifurushi cha kawaida au cha daraja la juu.", image: "https://cdn3.take.app/media/cmh3jjp3j000004l736rg7p3g.jpg?width=1400", badge: "06" },
  { name: "KOBA 2 SPEEDBOAT", description: "Wageni 5 · Safari ya boti binafsi · Chakula kinapatikana.", image: "https://cdn3.take.app/media/cmh3kvcaz000l04l2hzoi48s1.jpg?width=1400", badge: "07" },
  { name: "PRIVATE BOAT", description: "Wageni 5 · Safari binafsi ya siku nzima · Kifurushi cha kawaida au cha daraja la juu.", image: "https://cdn3.take.app/media/cmh3ljz6h000104jv125l16dy.jpg?width=1400", badge: "08" }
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
      if (!response.ok) throw new Error(result.error || "Ombi la booking halikutumwa. Jaribu tena.");
      setStatus("Tumepokea ombi lako. Namba ya kumbukumbu ni " + result.reference + ". Tutawasiliana nawe kuthibitisha upatikanaji.");
      formElement.reset();
      setSelectedYacht("");
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Hitilafu imetokea. Tafadhali jaribu tena.");
    } finally {
      setBookingBusy(false);
    }
  }

  return <main className="ocean-site">
    
    <nav className="nav">
      <a href="#home" className="nav-logo"><img src="/brand/tanzania-yacht-cruising-logo.webp" alt="Tanzania Yacht Cruising" /></a>
      <ul className="nav-links desktop-nav-links">
        <li><a href="#yachts">Vyombo</a></li><li><a href="#about">Maeneo</a></li><li><a href="#experiences">Safari</a></li><li><a href="#contact">Mawasiliano</a></li>
      </ul>
      <div className="nav-actions">
        <a href="#yachts" className="nav-compare">Vyombo</a>
        <button type="button" className="nav-cta" onClick={()=>setBookingOpen(true)}>WEKA BOOKING</button>
      </div>
      <button className="nav-toggle" aria-label={menuOpen ? "Funga menyu" : "Fungua menyu"} aria-expanded={menuOpen} onClick={()=>setMenuOpen(v=>!v)}><span/><span/><span/></button>
      {menuOpen && <div className="fleet-menu-backdrop" onClick={()=>setMenuOpen(false)}>
        <section className="fleet-menu company-sidebar" role="dialog" aria-modal="true" aria-label="Menyu ya kampuni" onClick={event=>event.stopPropagation()}>
          <div className="fleet-menu-heading"><div><p className="section-kicker">TANZANIA YACHT CRUISING</p><h2>MENYU YA <em>KAMPUNI</em></h2></div><button type="button" className="fleet-menu-close" aria-label="Funga menyu" onClick={()=>setMenuOpen(false)}>×</button></div>
          <nav className="company-sidebar-links">
            <a href="#about" onClick={()=>setMenuOpen(false)}><b>Kuhusu kampuni</b><span>ifahamu huduma na safari zetu</span></a>
            <a href="#yachts" onClick={()=>setMenuOpen(false)}><b>Vyombo vyetu</b><span>angalia yacht na boti tulizonazo</span></a>
            <a href="#experiences" onClick={()=>setMenuOpen(false)}><b>Huduma na safari</b><span>chagua aina ya safari ya baharini</span></a>
            <a href="#contact" onClick={()=>setMenuOpen(false)}><b>Mawasiliano</b><span>wasiliana na timu yetu</span></a>
            <button type="button" onClick={()=>{setMenuOpen(false);setBookingOpen(true);}}>WEKA BOOKING <span>↗</span></button>
          </nav>
        </section>
      </div>}
    </nav>

    <section className="hero" id="home" onMouseEnter={()=>setHeroPaused(true)} onMouseLeave={()=>setHeroPaused(false)} onFocus={()=>setHeroPaused(true)} onBlur={(event)=>{if(!event.currentTarget.contains(event.relatedTarget as Node|null))setHeroPaused(false);}}>
      <div className="hero-bg">
        {transitionActive && previousSlide !== slide && <img key={`previous-${previousSlide}`} className="hero-slide-image hero-slide-previous" src={slides[previousSlide].image} alt="" aria-hidden="true"/>}
        <img key={slide} id="heroBg" className="hero-slide-image hero-slide-current" src={current.image} alt="Yacht ikisafiri katika Bahari ya Hindi"/>
      </div><div className="hero-overlay"/>
      <div className="hero-slider-dots">{slides.map((s,i)=><button key={s.name} aria-label={`Show slide ${i+1}`} className={slide===i?"slider-dot active":"slider-dot"} onClick={()=>setSlide(i)}/>)}</div>
      <div className="hero-content"><div className="hero-copy" key={current.name}>
        <p className="hero-kicker">TANZANIA · BAHARI YA HINDI</p><h1>{current.name}</h1><p className="hero-subtitle">{current.subtitle}</p><p className="hero-tagline">{current.tagline}</p>
        <div className="hero-stats"><div><b>BINAFSI</b><small>SAFARI</small></div><div><b>BAHARI YA</b><small>HINDI</small></div><div><b>TANZANIA</b><small>PWANI</small></div></div>
        <div className="hero-buttons"><a href="#yachts" className="btn-primary">Gundua safari <span>↗</span></a><a href="#contact" className="btn-secondary">Panga safari yako</a></div>
      </div></div>
      <div className="scroll-indicator"><span>SHUKA KUONA ZAIDI</span><i/></div>
      <div className="hero-bottom"><span>01 / 03 — GUNDUA PWANI</span><span>SAFARI BINAFSI ZA YACHT · TANZANIA</span></div>
    </section>

    <section className="escape-section" id="about"><div className="escape-container">
      <div className="escape-header"><p className="section-kicker">01 — GUNDUA BAHARI YA HINDI</p><h2 className="reveal">GUNDUA UZURI WA BAHARI,<br/>FURAHIA <em>LEO.</em></h2><p className="section-description reveal">Ifahamu Tanzania kwa mtazamo wa bahari. Furahia safari binafsi, visiwa na machweo ya kukumbukwa — kwa mpango unaokufaa.</p>
        <div className="escape-options reveal"><article><div className="escape-option-icon">◷</div><h4>Safari binafsi ya yacht</h4><p>Furahia muda wako baharini kwa safari inayopangwa kulingana na mahitaji yako.</p></article><article><div className="escape-option-icon">⌖</div><h4>Panga safari yako</h4><p>Tujulishe tarehe na idadi ya wageni. Timu yetu itakusaidia kupanga safari.</p></article></div>
      </div>
      <div className="escape-image reveal"><img className="parallax-img" src="https://images.unsplash.com/photo-1605281317010-fe5ffe798166?w=1100&q=85" alt="Yacht ya kifahari baharini"/></div>
    </div></section>

    <section className="featured-section" id="yachts">
      <div className="section-header"><div><p className="section-kicker">TANZANIA · ZANZIBAR</p><h2 className="reveal">VYOMBO VYETU NA SAFARI</h2></div></div>
      <div className="yachts-grid">{yachts.map(y=><article className="yacht-card reveal" key={y.badge}>
        <div className="yacht-card-image"><img src={y.image} alt={y.name} loading="lazy"/><span className="yacht-card-badge">{y.badge}</span></div>
        <div className="yacht-card-body"><h3>{y.name}</h3><p>{y.description}</p><button type="button" onClick={()=>{setSelectedYacht(y.name);setBookingOpen(true);}} className="book-now">WEKA BOOKING <span>↗</span></button></div>
      </article>)}</div>
    </section>

    <section className="interior-section" id="experiences"><img src="https://images.unsplash.com/photo-1600077106724-9467e0ee9363?w=1920&q=85" alt="Ndani ya yacht ya kifahari" className="interior-image parallax-img"/><div className="interior-overlay"><div className="interior-content reveal"><p className="section-kicker">FURAHIA UTULIVU WA BAHARI</p><h2>Furahia <em>Anasa</em> za Kipekee</h2><p>Jitenge na shughuli za kila siku na ugundue uzuri wa Bahari ya Hindi. Kila safari huanza na wazo lako la mapumziko bora.</p><button type="button" className="btn-primary" onClick={()=>setBookingOpen(true)}>Weka Booking ↗</button></div></div></section>



    <section className="cta-section" id="contact"><div className="cta-content reveal"><p className="section-kicker">04 — SAFARI YAKO INAANZIA HAPA</p><h2>Uko tayari <em>kusafiri?</em></h2><p>Tuambie safari unayoitamani. Wasiliana nasi tuanze kupanga safari yako ya baharini Tanzania.</p><div className="cta-buttons"><button type="button" className="btn-primary" onClick={()=>setBookingOpen(true)}>Weka Booking ↗</button><a href="#contact" className="btn-secondary">Wasiliana nasi</a></div></div></section>

    {bookingOpen && <div className="booking-modal-backdrop" role="presentation" onClick={()=>setBookingOpen(false)}><section className="enquiry-section booking-modal" role="dialog" aria-modal="true" aria-label="Fomu ya booking" onClick={event=>event.stopPropagation()}><button type="button" className="booking-modal-close" aria-label="Funga" onClick={()=>setBookingOpen(false)}>×</button><div className="enquiry-intro"><p className="section-kicker">TUPANGE SAFARI YAKO</p><h2>Chagua <em>safari yako.</em></h2><p>Jaza taarifa zako ili timu yetu ikuthibitishie upatikanaji.</p><p className="enquiry-note"></p></div><form className="enquiry-form" onSubmit={submitEnquiry}><div className="form-title"><b>FOMU YA BOOKING</b><small>* SEHEMU ZA LAZIMA</small></div><div className="form-grid">
      <label>Jina kamili *<input name="name" placeholder="Andika jina lako" required/></label><label>Namba ya simu *<input name="phone" type="tel" placeholder="+255 ..." required/></label><label>Barua pepe *<input name="email" type="email" placeholder="barua@mfano.com" required/></label><label>Chombo *<select name="yacht" value={selectedYacht} onChange={e=>setSelectedYacht(e.target.value)} required><option value="">Chagua chombo</option>{yachts.map(y=><option key={y.badge} value={y.name}>{y.name}</option>)}</select></label><label>Tarehe unayopendelea *<input name="date" type="date" required min={new Date().toISOString().slice(0,10)}/></label><label>Idadi ya wageni<select name="guests" defaultValue="2">{Array.from({length:25},(_,i)=>i+1).map(count=><option key={count} value={count}>{count}</option>)}</select></label><label className="full-field">Ujumbe wako<textarea name="message" rows={4} placeholder="Andika maelezo ya safari unayotaka..."/></label></div><button className="submit-enquiry" type="submit" disabled={bookingBusy}>{bookingBusy ? "INATUMA..." : "TUMA BOOKING"} <span>↗</span></button>{status&&<p className="form-status" role="status">{status}</p>}<p className="form-footnote">Ombi lako litahifadhiwa kwenye tovuti. Tutathibitisha booking baada ya timu yetu kukagua upatikanaji.</p></form></section></div>}

    <footer className="footer"><div className="footer-container"><div className="footer-top"><div className="footer-brand"><a href="#home" className="nav-logo"><img src="/brand/tanzania-yacht-cruising-logo.webp" alt="Tanzania Yacht Cruising" /></a><p>Ifahamu Tanzania kwa mtazamo tofauti. Safari yako ya baharini inaanzia hapa.</p></div><div className="footer-col"><h4>Gundua</h4><a href="#yachts">Vyombo</a><a href="#experiences">Safari</a><a href="#about">Kuhusu sisi</a></div><div className="footer-col"><h4>Kampuni</h4><a href="#contact">Wasiliana nasi</a><button type="button" onClick={()=>setBookingOpen(true)}>Weka Booking</button></div><div className="footer-col"><h4>Tembelea</h4><a href="#home">Pwani ya Tanzania</a><a href="#yachts">Safari binafsi</a><a href="#yachts">Ziara za visiwani</a></div></div><div className="footer-bottom"><p>© {new Date().getFullYear()} TANZANIA YACHT CRUISING. HAKI ZOTE ZIMEHIFADHIWA.</p><div className="footer-socials"><a href="#contact" aria-label="Mawasiliano">↗</a></div></div></div></footer>
  </main>;
}
