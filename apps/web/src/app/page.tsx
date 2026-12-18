"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const slides = [
  { name: "TANZANIA", image: "https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?w=1920&q=85", subtitle: "THE INDIAN OCEAN, REIMAGINED", tagline: "Your private escape along the Tanzanian coast" },
  { name: "ZANZIBAR", image: "https://images.unsplash.com/photo-1605281317010-fe5ffe798166?w=1920&q=85", subtitle: "A DIFFERENT KIND OF FREEDOM", tagline: "Discover islands, hidden shores and open water" },
  { name: "OCEAN", image: "https://images.unsplash.com/photo-1540946485063-a40da27545f8?w=1920&q=85", subtitle: "LUXURY ON YOUR OWN TERMS", tagline: "Make every moment on the water unforgettable" }
];
const yachts = [
  { name: "MISSBEVIOUR CATAMARAN", description: "20 guests · Half-day, full-day and live-aboard charters.", image: "https://cdn3.take.app/media/cmh1tlwya000004l13hp97nf6.jpg?width=1400", badge: "01" },
  { name: "FASTA FASTA", description: "20 guests · Full-day boat experience · 11:00 AM–6:30 PM.", image: "https://cdn3.take.app/media/cmh3k3n6n000b04ju1eo021xl.jpg?width=1400", badge: "02" },
  { name: "BUTTFLY CATAMARANI", description: "25 guests · Half-day, full-day and 24-hour packages.", image: "https://cdn3.take.app/media/cmh3ibken000004lc8tg46ndu.jpeg?width=1400", badge: "03" },
  { name: "ALBION CATAMARANI", description: "25 guests · Half-day, full-day and 24-hour packages.", image: "https://cdn3.take.app/media/cmh3ko5n2000e04l27cradxj1.jpg?width=1400", badge: "04" },
  { name: "WAVE RIDE", description: "10 guests · Full-day private boat · Food option available.", image: "https://cdn3.take.app/media/cmh3j9ld8000104l1cxmzabdd.jpeg?width=1400", badge: "05" },
  { name: "LUXURY SPEED BOAT", description: "10 guests · Full-day private charter · Standard or premium package.", image: "https://cdn3.take.app/media/cmh3jjp3j000004l736rg7p3g.jpg?width=1400", badge: "06" },
  { name: "KOBA 2 SPEEDBOAT", description: "5 guests · Private boat experience · Food option available.", image: "https://cdn3.take.app/media/cmh3kvcaz000l04l2hzoi48s1.jpg?width=1400", badge: "07" },
  { name: "PRIVATE BOAT", description: "5 guests · Full-day private charter · Standard or premium package.", image: "https://cdn3.take.app/media/cmh3ljz6h000104jv125l16dy.jpg?width=1400", badge: "08" }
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
  const current = slides[slide];

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      gsap.fromTo(".hero-copy > *",
        { y: reducedMotion ? 0 : 28, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: reducedMotion ? .35 : .8, stagger: reducedMotion ? 0 : .1, ease: "power3.out", delay: .12, clearProps: "all" }
      );

      gsap.utils.toArray<HTMLElement>(".reveal").forEach((el) => {
        gsap.fromTo(el,
          { y: reducedMotion ? 0 : 34, autoAlpha: 0 },
          {
            y: 0, autoAlpha: 1,
            duration: reducedMotion ? .35 : .75,
            ease: "power2.out",
            clearProps: "transform,opacity,visibility",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              once: true,
              invalidateOnRefresh: true
            }
          }
        );
      });

      if (!reducedMotion) {
        gsap.utils.toArray<HTMLElement>(".parallax-img").forEach((el) => {
          gsap.to(el, {
            yPercent: 8,
            ease: "none",
            scrollTrigger: {
              trigger: el.closest("section") || el,
              start: "top bottom",
              end: "bottom top",
              scrub: .7,
              invalidateOnRefresh: true
            }
          });
        });
      }
    });

    const refresh = () => ScrollTrigger.refresh();
    if (document.readyState === "complete") refresh();
    else window.addEventListener("load", refresh, { once: true });
    const refreshTimer = window.setTimeout(refresh, 900);
    const onScroll = () => document.querySelector(".nav")?.classList.toggle("scrolled", window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.clearTimeout(refreshTimer);
      window.removeEventListener("load", refresh);
      window.removeEventListener("scroll", onScroll);
      ctx.revert();
    };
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
      if (!response.ok) throw new Error(result.error || "Booking request could not be sent.");
      setStatus(`Request received. Your reference is ${result.reference}. Our team will contact you to confirm availability.`);
      formElement.reset();
      setSelectedYacht("");
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Something went wrong. Please try again.");
    } finally {
      setBookingBusy(false);
    }
  }

  return <main className="ocean-site">
    <div className="loader" aria-hidden="true"><b>TANZANIA YACHT CRUISING</b><span><i/></span></div>
    <aside className="desktop-rail" aria-label="Page sections">
      <span className="rail-caption">EXPLORE</span>
      {[
        ["home","01","HOME"],["yachts","02","EXPERIENCES"],["about","03","ABOUT"],["contact","04","CONTACT"]
      ].map(([id,num,label]) => <a key={id} href={`#${id}`} className={activeSection===id?"rail-link active":"rail-link"} aria-label={label}>
        <span className="rail-number">{num}</span><span className="rail-label">{label}</span><i/>
      </a>)}
    </aside>
    <nav className="nav">
      <a href="#home" className="nav-logo"><img src="/brand/tanzania-yacht-cruising-logo.webp" alt="Tanzania Yacht Cruising" /></a>
      <ul className="nav-links desktop-nav-links">
        <li><a href="#home">Home</a></li><li><a href="#yachts">Experiences</a></li><li><a href="#about">About</a></li><li><a href="#contact" className="nav-cta">Contact Us</a></li>
      </ul>
      <button className="nav-toggle" aria-label={menuOpen ? "Close yacht menu" : "Open yacht menu"} aria-expanded={menuOpen} onClick={()=>setMenuOpen(v=>!v)}><span/><span/><span/></button>
      {menuOpen && <div className="fleet-menu-backdrop" onClick={()=>setMenuOpen(false)}>
        <section className="fleet-menu" role="dialog" aria-modal="true" aria-label="Choose a yacht" onClick={event=>event.stopPropagation()}>
          <div className="fleet-menu-heading"><div><p className="section-kicker">TANZANIA YACHT CRUISING</p><h2>CHOOSE YOUR <em>YACHT</em></h2></div><button type="button" className="fleet-menu-close" aria-label="Close menu" onClick={()=>setMenuOpen(false)}>×</button></div>
          <div className="fleet-menu-list">{yachts.map(y=><article className="fleet-menu-item" key={y.badge}>
            <img src={y.image} alt="" loading="lazy"/><div className="fleet-menu-copy"><b>{y.name}</b><span>{y.description}</span></div>
            <button type="button" onClick={()=>{setSelectedYacht(y.name);setMenuOpen(false);window.setTimeout(()=>document.getElementById("enquiry")?.scrollIntoView({behavior:"smooth"}),80);}}>SELECT</button>
          </article>)}</div>
          <div className="fleet-menu-footer"><a href="#home" onClick={()=>setMenuOpen(false)}>HOME</a><a href="#about" onClick={()=>setMenuOpen(false)}>ABOUT</a><a href="#contact" onClick={()=>setMenuOpen(false)}>CONTACT</a></div>
        </section>
      </div>}
    </nav>

    <section className="hero" id="home" onMouseEnter={()=>setHeroPaused(true)} onMouseLeave={()=>setHeroPaused(false)} onFocus={()=>setHeroPaused(true)} onBlur={(event)=>{if(!event.currentTarget.contains(event.relatedTarget as Node|null))setHeroPaused(false);}}>
      <div className="hero-bg">
        {transitionActive && previousSlide !== slide && <img key={`previous-${previousSlide}`} className="hero-slide-image hero-slide-previous" src={slides[previousSlide].image} alt="" aria-hidden="true"/>}
        <img key={slide} id="heroBg" className="hero-slide-image hero-slide-current" src={current.image} alt="Yacht on the Indian Ocean"/>
      </div><div className="hero-overlay"/>
      <div className="hero-slider-dots">{slides.map((s,i)=><button key={s.name} aria-label={`Show slide ${i+1}`} className={slide===i?"slider-dot active":"slider-dot"} onClick={()=>setSlide(i)}/>)}</div>
      <div className="hero-content"><div className="hero-copy" key={current.name}>
        <p className="hero-kicker">TANZANIA · THE INDIAN OCEAN</p><h1>{current.name}</h1><p className="hero-subtitle">{current.subtitle}</p><p className="hero-tagline">{current.tagline}</p>
        <div className="hero-stats"><div><b>PRIVATE</b><small>CHARTERS</small></div><div><b>INDIAN</b><small>OCEAN</small></div><div><b>TANZANIA</b><small>COASTLINE</small></div></div>
        <div className="hero-buttons"><a href="#yachts" className="btn-primary">Explore Experiences <span>↗</span></a><a href="#contact" className="btn-secondary">Plan Your Cruise</a></div>
      </div></div>
      <div className="scroll-indicator"><span>SCROLL TO EXPLORE</span><i/></div>
      <div className="hero-bottom"><span>01 / 03 — DISCOVER THE COAST</span><span>PRIVATE YACHT EXPERIENCES · TANZANIA</span></div>
    </section>

    <section className="escape-section" id="about"><div className="escape-container">
      <div className="escape-header"><p className="section-kicker">01 — YOUR OCEAN ESCAPE</p><h2 className="reveal">FIND YOUR ESCAPE,<br/>LIVE IT <em>TODAY.</em></h2><p className="section-description reveal">Discover a new perspective of Tanzania from the water. Private charters, island moments and unforgettable sunsets — planned around you.</p>
        <div className="escape-options reveal"><article><div className="escape-option-icon">◷</div><h4>Private Yacht Charter</h4><p>Your own time on the ocean, with an experience shaped around your plans.</p></article><article><div className="escape-option-icon">⌖</div><h4>Plan Your Experience</h4><p>Share your preferred date and group size. Our team will help with the details.</p></article></div>
      </div>
      <div className="escape-image reveal"><img className="parallax-img" src="https://images.unsplash.com/photo-1605281317010-fe5ffe798166?w=1100&q=85" alt="Luxury yacht cruising"/></div>
    </div></section>

    <section className="featured-section" id="yachts">
      <div className="section-header"><div><p className="section-kicker">TANZANIA · ZANZIBAR</p><h2 className="reveal">OUR FLEET & EXPERIENCES</h2></div></div>
      <div className="yachts-grid">{yachts.map(y=><article className="yacht-card reveal" key={y.badge}>
        <div className="yacht-card-image"><img src={y.image} alt={y.name} loading="lazy"/><span className="yacht-card-badge">{y.badge}</span></div>
        <div className="yacht-card-body"><h3>{y.name}</h3><p>{y.description}</p><a href="#enquiry" onClick={()=>setSelectedYacht(y.name)} className="book-now">BOOK NOW <span>↗</span></a></div>
      </article>)}</div>
    </section>

    <section className="interior-section"><img src="https://images.unsplash.com/photo-1600077106724-9467e0ee9363?w=1920&q=85" alt="Luxury yacht interior" className="interior-image parallax-img"/><div className="interior-overlay"><div className="interior-content reveal"><p className="section-kicker">THE ART OF SLOWING DOWN</p><h2>Experience <em>Unmatched</em> Luxury</h2><p>Step away from the everyday and discover a different rhythm on the Indian Ocean. Every journey begins with your idea of the perfect escape.</p><a href="#contact" className="btn-primary">Make an Enquiry ↗</a></div></div></section>



    <section className="cta-section" id="contact"><div className="cta-content reveal"><p className="section-kicker">04 — YOUR JOURNEY STARTS HERE</p><h2>Ready to Set <em>Sail?</em></h2><p>Tell us what your perfect day on the ocean looks like. Get in touch with our team to start planning your Tanzania yacht experience.</p><div className="cta-buttons"><a href="#enquiry" className="btn-primary">Send an Enquiry ↗</a><a href="#enquiry" className="btn-secondary">Contact Our Team</a></div></div></section>

    <section className="enquiry-section" id="enquiry"><div className="enquiry-intro"><p className="section-kicker">LET'S PLAN YOUR ESCAPE</p><h2>Make it <em>yours.</em></h2><p>Share a few details and our team can follow up about your preferred experience and availability.</p><p className="enquiry-note">NO ACCOUNT NEEDED<br/><b>No sign-up. Just your next escape.</b></p></div><form className="enquiry-form" onSubmit={submitEnquiry}><div className="form-title"><b>CRUISE ENQUIRY</b><small>* REQUIRED FIELDS</small></div><div className="form-grid">
      <label>Your name *<input name="name" placeholder="Full name" required/></label><label>Phone number *<input name="phone" type="tel" placeholder="+255 ..." required/></label><label>Email address *<input name="email" type="email" placeholder="you@example.com" required/></label><label>Yacht *<select name="yacht" value={selectedYacht} onChange={e=>setSelectedYacht(e.target.value)} required><option value="">Select a yacht</option>{yachts.map(y=><option key={y.badge} value={y.name}>{y.name}</option>)}</select></label><label>Preferred date *<input name="date" type="date" required min={new Date().toISOString().slice(0,10)}/></label><label>Number of guests<select name="guests" defaultValue="2"><option>1</option><option>2</option><option>3–5</option><option>6–10</option><option>11–20</option><option>21–25</option></select></label><label className="full-field">Your message<textarea name="message" rows={4} placeholder="Tell us about the cruise you have in mind..."/></label></div><button className="submit-enquiry" type="submit" disabled={bookingBusy}>{bookingBusy ? "SENDING..." : "REQUEST BOOKING"} <span>↗</span></button>{status&&<p className="form-status" role="status">{status}</p>}<p className="form-footnote">Your request is saved on this website. Your booking is confirmed only after our team verifies availability.</p></form></section>

    <footer className="footer"><div className="footer-container"><div className="footer-top"><div className="footer-brand"><a href="#home" className="nav-logo"><img src="/brand/tanzania-yacht-cruising-logo.webp" alt="Tanzania Yacht Cruising" /></a><p>Discover Tanzania from a different perspective. Your ocean escape begins here.</p></div><div className="footer-col"><h4>Explore</h4><a href="#yachts">Experiences</a><a href="#yachts">Experiences</a><a href="#about">About</a></div><div className="footer-col"><h4>Company</h4><a href="#contact">Contact Us</a><a href="#enquiry">Make an Enquiry</a></div><div className="footer-col"><h4>Discover</h4><a href="#home">Tanzania Coast</a><a href="#yachts">Private Charters</a><a href="#yachts">Island Escapes</a></div></div><div className="footer-bottom"><p>© {new Date().getFullYear()} TANZANIA YACHT CRUISING. ALL RIGHTS RESERVED.</p><div className="footer-socials"><a href="#contact" aria-label="Contact">↗</a></div></div></div></footer>
  </main>;
}
