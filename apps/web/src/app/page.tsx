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
  { name: "PRIVATE CHARTER", type: "MADE FOR YOUR MOMENT", image: "https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?w=900&q=85", badge: "01", guests: "Private groups", cabins: "Tailored trips" },
  { name: "ISLAND ESCAPE", type: "DISCOVER THE COAST", image: "https://images.unsplash.com/photo-1605281317010-fe5ffe798166?w=900&q=85", badge: "02", guests: "Day experiences", cabins: "Island visits" },
  { name: "SUNSET CRUISE", type: "GOLDEN HOUR AT SEA", image: "https://images.unsplash.com/photo-1540946485063-a40da27545f8?w=900&q=85", badge: "03", guests: "Private moments", cabins: "Sunset views" }
];
const services = [
  ["🛥️","Private Yacht Charter","Enjoy a private escape on the Indian Ocean, shaped around your group and your plans."],
  ["🌴","Island Experiences","Explore Tanzania’s coastline, island hideaways and beautiful sandbanks."],
  ["✨","Bespoke Planning","Tell us what you have in mind and our team will help shape your experience."],
  ["🌊","Ocean Adventures","Make the most of your time on the water with experiences tailored to your trip."],
  ["🥂","Private Celebrations","Bring friends and family together for a memorable occasion at sea."],
  ["☀️","Sunset Cruises","Take in the changing colours of the sky from the open water."]
];

export default function HomePage() {
  const [slide, setSlide] = useState(0);
  const [previousSlide, setPreviousSlide] = useState(0);
  const [transitionActive, setTransitionActive] = useState(false);
  const [heroPaused, setHeroPaused] = useState(false);
  const lastSlide = useRef(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [status, setStatus] = useState("");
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
    const ids = ["home", "services", "about", "yachts", "contact"];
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

  function submitEnquiry(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const inbox = process.env.NEXT_PUBLIC_BOOKING_EMAIL;
    const body = encodeURIComponent([
      "Tanzania Yacht Cruising enquiry",
      `Name: ${form.get("name")}`,
      `Phone: ${form.get("phone")}`,
      `Email: ${form.get("email")}`,
      `Experience: ${form.get("experience")}`,
      `Date: ${form.get("date")}`,
      `Guests: ${form.get("guests")}`,
      `Message: ${form.get("message")}`
    ].join("\\n"));
    if (!inbox) { setStatus("The enquiry form is ready, but the booking email has not been connected yet."); return; }
    window.location.href = `mailto:${inbox}?subject=${encodeURIComponent("Tanzania Yacht Cruising enquiry")}&body=${body}`;
    setStatus("Your enquiry has been prepared in your email app. It is not a confirmed booking.");
  }

  return <main className="ocean-site">
    <div className="loader" aria-hidden="true"><b>TANZANIA YACHT CRUISING</b><span><i/></span></div>
    <aside className="desktop-rail" aria-label="Page sections">
      <span className="rail-caption">EXPLORE</span>
      {[
        ["home","01","HOME"],["services","02","SERVICES"],["about","03","ABOUT"],["yachts","04","EXPERIENCES"],["contact","05","CONTACT"]
      ].map(([id,num,label]) => <a key={id} href={`#${id}`} className={activeSection===id?"rail-link active":"rail-link"} aria-label={label}>
        <span className="rail-number">{num}</span><span className="rail-label">{label}</span><i/>
      </a>)}
    </aside>
    <nav className="nav">
      <a href="#home" className="nav-logo"><span className="logo-mark">✦</span><span>TANZANIA<small>YACHT CRUISING</small></span></a>
      <ul className={menuOpen ? "nav-links open" : "nav-links"}>
        <li><a href="#home" onClick={()=>setMenuOpen(false)}>Home</a></li><li><a href="#yachts" onClick={()=>setMenuOpen(false)}>Experiences</a></li><li><a href="#services" onClick={()=>setMenuOpen(false)}>Services</a></li><li><a href="#about" onClick={()=>setMenuOpen(false)}>About</a></li><li><a href="#contact" onClick={()=>setMenuOpen(false)} className="nav-cta">Contact Us</a></li>
      </ul>
      <button className="nav-toggle" aria-label="Toggle navigation" onClick={()=>setMenuOpen(v=>!v)}><span/><span/><span/></button>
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

    <section className="services-section" id="services"><div className="services-container"><div className="section-header"><div><p className="section-kicker">03 — THE DETAILS MATTER</p><h2 className="reveal">OUR SERVICES</h2></div></div><div className="services-grid">{services.map(([icon,title,desc])=><article className="service-card reveal" key={title}><div className="service-icon">{icon}</div><h3>{title}</h3><p>{desc}</p></article>)}</div></div></section>

    <section className="escape-section" id="about"><div className="escape-container">
      <div className="escape-header"><p className="section-kicker">01 — YOUR OCEAN ESCAPE</p><h2 className="reveal">FIND YOUR ESCAPE,<br/>LIVE IT <em>TODAY.</em></h2><p className="section-description reveal">Discover a new perspective of Tanzania from the water. Private charters, island moments and unforgettable sunsets — planned around you.</p>
        <div className="escape-options reveal"><article><div className="escape-option-icon">◷</div><h4>Private Yacht Charter</h4><p>Your own time on the ocean, with an experience shaped around your plans.</p></article><article><div className="escape-option-icon">⌖</div><h4>Plan Your Experience</h4><p>Share your preferred date and group size. Our team will help with the details.</p></article></div>
      </div>
      <div className="escape-image reveal"><img className="parallax-img" src="https://images.unsplash.com/photo-1605281317010-fe5ffe798166?w=1100&q=85" alt="Luxury yacht cruising"/></div>
    </div></section>

    <section className="featured-section" id="yachts"><div className="section-header"><div><p className="section-kicker">02 — EXPLORE THE POSSIBILITIES</p><h2 className="reveal">FEATURED EXPERIENCES</h2></div><div className="section-header-controls"><a href="#contact" className="section-arrow" aria-label="Enquire">↗</a></div></div>
      <div className="yachts-grid">{yachts.map(y=><article className="yacht-card reveal" key={y.badge}><div className="yacht-card-image"><img src={y.image} alt={y.name} loading="lazy"/><span className="yacht-card-badge">{y.badge}</span><span className="yacht-card-type">TANZANIA</span></div><div className="yacht-card-body"><h3>{y.name}</h3><p>{y.type}</p><div className="yacht-card-specs"><span>◇ {y.guests}</span><span>⌁ {y.cabins}</span></div></div><a href="#contact" className="yacht-card-arrow" aria-label={`Enquire about ${y.name}`}>↗</a></article>)}</div>
      <div className="view-all-btn"><a href="#contact" className="btn-primary">Enquire About an Experience ↗</a></div>
    </section>

    <section className="interior-section"><img src="https://images.unsplash.com/photo-1600077106724-9467e0ee9363?w=1920&q=85" alt="Luxury yacht interior" className="interior-image parallax-img"/><div className="interior-overlay"><div className="interior-content reveal"><p className="section-kicker">THE ART OF SLOWING DOWN</p><h2>Experience <em>Unmatched</em> Luxury</h2><p>Step away from the everyday and discover a different rhythm on the Indian Ocean. Every journey begins with your idea of the perfect escape.</p><a href="#contact" className="btn-primary">Make an Enquiry ↗</a></div></div></section>



    <section className="cta-section" id="contact"><div className="cta-content reveal"><p className="section-kicker">04 — YOUR JOURNEY STARTS HERE</p><h2>Ready to Set <em>Sail?</em></h2><p>Tell us what your perfect day on the ocean looks like. Get in touch with our team to start planning your Tanzania yacht experience.</p><div className="cta-buttons"><a href="#enquiry" className="btn-primary">Send an Enquiry ↗</a><a href="#enquiry" className="btn-secondary">Contact Our Team</a></div></div></section>

    <section className="enquiry-section" id="enquiry"><div className="enquiry-intro"><p className="section-kicker">LET'S PLAN YOUR ESCAPE</p><h2>Make it <em>yours.</em></h2><p>Share a few details and our team can follow up about your preferred experience and availability.</p><p className="enquiry-note">NO ACCOUNT NEEDED<br/><b>No sign-up. Just your next escape.</b></p></div><form className="enquiry-form" onSubmit={submitEnquiry}><div className="form-title"><b>CRUISE ENQUIRY</b><small>* REQUIRED FIELDS</small></div><div className="form-grid">
      <label>Your name *<input name="name" placeholder="Full name" required/></label><label>Phone number *<input name="phone" type="tel" placeholder="+255 ..." required/></label><label>Email address<input name="email" type="email" placeholder="you@example.com"/></label><label>Experience<select name="experience" defaultValue="Private yacht charter"><option>Private yacht charter</option><option>Island escape</option><option>Sunset cruise</option><option>Celebration at sea</option><option>Other</option></select></label><label>Preferred date<input name="date" type="date"/></label><label>Number of guests<select name="guests" defaultValue="2"><option>1</option><option>2</option><option>3–5</option><option>6–10</option><option>11–20</option><option>21–25</option></select></label><label className="full-field">Your message<textarea name="message" rows={4} placeholder="Tell us about the cruise you have in mind..."/></label></div><button className="submit-enquiry" type="submit">SEND ENQUIRY <span>↗</span></button>{status&&<p className="form-status" role="status">{status}</p>}<p className="form-footnote">This is an enquiry only. Your cruise is not confirmed until availability and details are agreed.</p></form></section>

    <footer className="footer"><div className="footer-container"><div className="footer-top"><div className="footer-brand"><a href="#home" className="nav-logo"><span className="logo-mark">✦</span><span>TANZANIA<small>YACHT CRUISING</small></span></a><p>Discover Tanzania from a different perspective. Your ocean escape begins here.</p></div><div className="footer-col"><h4>Explore</h4><a href="#yachts">Experiences</a><a href="#services">Services</a><a href="#about">About</a></div><div className="footer-col"><h4>Company</h4><a href="#contact">Contact Us</a><a href="#enquiry">Make an Enquiry</a></div><div className="footer-col"><h4>Discover</h4><a href="#home">Tanzania Coast</a><a href="#yachts">Private Charters</a><a href="#services">Island Escapes</a></div></div><div className="footer-bottom"><p>© {new Date().getFullYear()} TANZANIA YACHT CRUISING. ALL RIGHTS RESERVED.</p><div className="footer-socials"><a href="#contact" aria-label="Contact">↗</a></div></div></div></footer>
  </main>;
}
