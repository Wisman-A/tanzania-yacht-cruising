"use client";

import { FormEvent, useEffect, useState } from "react";
import { gsap } from "gsap";

const categories = ["ALL", "PRIVATE CHARTERS", "ISLAND ESCAPES", "SUNSET CRUISES"];
const gallery = [
  { title: "A day on the water", tag: "PRIVATE CHARTERS", tone: "sea-one" },
  { title: "Find your island", tag: "ISLAND ESCAPES", tone: "sea-two" },
  { title: "Chase the golden hour", tag: "SUNSET CRUISES", tone: "sea-three" },
  { title: "Make it your moment", tag: "PRIVATE CHARTERS", tone: "sea-four" }
];

function YachtArtwork() {
  return <svg className="yacht-art" viewBox="0 0 1100 520" role="img" aria-label="Yacht sailing on the Indian Ocean">
    <defs>
      <linearGradient id="hull" x1="0" x2="1"><stop stopColor="#f8fbff"/><stop offset=".55" stopColor="#cbd9e6"/><stop offset="1" stopColor="#829caf"/></linearGradient>
      <linearGradient id="sail" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#fff"/><stop offset="1" stopColor="#d4e1e9"/></linearGradient>
      <filter id="shadow"><feGaussianBlur stdDeviation="14"/></filter>
    </defs>
    <ellipse cx="550" cy="430" rx="380" ry="28" fill="#061b2d" opacity=".32" filter="url(#shadow)"/>
    <path d="M205 350 Q535 385 910 340 L850 405 Q565 455 300 405Z" fill="url(#hull)" stroke="#f6fbff" strokeWidth="5"/>
    <path d="M300 350 L820 350 L760 300 L365 300Z" fill="#f3f7fa" stroke="#b6c7d5" strokeWidth="4"/>
    <path d="M405 300 L440 248 L700 248 L758 300Z" fill="#e6eef3" stroke="#a7bdcd" strokeWidth="4"/>
    <path d="M550 55 L550 245 L300 245Z" fill="url(#sail)" stroke="#fff" strokeWidth="5"/>
    <path d="M575 82 L575 245 L800 245Z" fill="#d7e4ec" stroke="#fff" strokeWidth="5"/>
    <path d="M550 55 L550 300" stroke="#f8fbff" strokeWidth="10"/>
    <path d="M320 370 Q560 405 870 365" fill="none" stroke="#e3b559" strokeWidth="6" opacity=".9"/>
    <g fill="#59768a"><rect x="465" y="268" width="42" height="20" rx="4"/><rect x="520" y="268" width="42" height="20" rx="4"/><rect x="575" y="268" width="42" height="20" rx="4"/></g>
    <path d="M130 450 Q250 425 370 450 T610 450 T850 450 T1080 450" fill="none" stroke="#e6f3fa" strokeWidth="4" opacity=".7"/>
  </svg>;
}

export default function HomePage() {
  const [language, setLanguage] = useState<"EN" | "SW">("EN");
  const [category, setCategory] = useState("ALL");
  const [slide, setSlide] = useState(0);
  const [status, setStatus] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const isSw = language === "SW";

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.from(".hero-copy > *", { y: 28, opacity: 0, duration: .9, stagger: .12, ease: "power3.out" });
      gsap.from(".yacht-art", { x: 100, opacity: 0, duration: 1.4, delay: .25, ease: "power3.out" });
      gsap.to(".wave-line", { xPercent: -18, duration: 16, repeat: -1, yoyo: true, ease: "sine.inOut" });
      gsap.to(".sun-glow", { scale: 1.12, opacity: .72, duration: 4, repeat: -1, yoyo: true, ease: "sine.inOut" });
    });
    return () => ctx.revert();
  }, []);

  const visibleGallery = category === "ALL" ? gallery : gallery.filter(item => item.tag === category);
  const activeSlide = Math.min(slide, Math.max(visibleGallery.length - 1, 0));

  function submitBooking(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const bookingEmail = process.env.NEXT_PUBLIC_BOOKING_EMAIL;
    const subject = encodeURIComponent("Tanzania Yacht Cruising enquiry");
    const body = encodeURIComponent([
      "New cruise enquiry",
      `Name: ${form.get("name")}`,
      `Phone: ${form.get("phone")}`,
      `Email: ${form.get("email")}`,
      `Experience: ${form.get("experience")}`,
      `Date: ${form.get("date")}`,
      `Guests: ${form.get("guests")}`,
      `Message: ${form.get("message")}`
    ].join("\\n"));
    if (!bookingEmail) {
      setStatus(isSw ? "Fomu iko tayari, lakini anwani ya kupokea maombi bado haijaunganishwa." : "Your enquiry is ready, but the booking inbox has not been connected yet.");
      return;
    }
    window.location.href = `mailto:${bookingEmail}?subject=${subject}&body=${body}`;
    setStatus(isSw ? "Ombi lako limeandaliwa kwenye programu ya barua pepe." : "Your enquiry has been prepared in your email app.");
  }

  return <main className="tyc-page">
    <header className="site-header">
      <a className="brand" href="#home" aria-label="Tanzania Yacht Cruising home">
        <span className="brand-seal"><svg viewBox="0 0 44 44" aria-hidden="true"><path d="M21 5v27M21 8L8 28h13ZM24 13l13 15H24Z" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round"/><path d="M7 33q14 7 30 0" fill="none" stroke="#1e9e4a" strokeWidth="2.5"/></svg></span>
        <span className="brand-name"><b>TANZANIA</b><small>YACHT CRUISING</small></span>
      </a>
      <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">☰</button>
      <nav className={menuOpen ? "main-nav open" : "main-nav"}>
        <a href="#escape" onClick={() => setMenuOpen(false)}>{isSw ? "MATUKIO" : "EXPERIENCES"}</a>
        <a href="#gallery" onClick={() => setMenuOpen(false)}>{isSw ? "PICHA" : "GALLERY"}</a>
        <a href="#inside" onClick={() => setMenuOpen(false)}>{isSw ? "KUHUSU" : "ABOUT"}</a>
        <a href="#book" onClick={() => setMenuOpen(false)}>{isSw ? "WASILIANA" : "CONTACT"}</a>
      </nav>
      <div className="header-actions">
        <button className="language-toggle" onClick={() => setLanguage(isSw ? "EN" : "SW")}>{language} <span>⌄</span></button>
        <a className="header-book" href="#book">{isSw ? "OMBA BOOKING" : "BOOK YOUR CRUISE"} <span>↗</span></a>
      </div>
    </header>

    <section className="hero" id="home">
      <div className="hero-sky" />
      <div className="sun-glow" />
      <div className="horizon-rule" />
      <div className="hero-word" aria-hidden="true"><span>Tanzania</span><small>YACHT CRUISING</small></div>
      <div className="ocean"><div className="wave-line wave-a"/><div className="wave-line wave-b"/><div className="wave-line wave-c"/></div>
      <div className="hero-content">
        <div className="hero-copy">
          <span className="eyebrow"><i/> {isSw ? "GUNDUA PWANI YA TANZANIA" : "DISCOVER THE TANZANIAN COASTLINE"}</span>
          <h1>{isSw ? <>BAHARI NI<br/>YAKO. <em>ISHI.</em></> : <>YOUR OCEAN.<br/>YOUR <em>ESCAPE.</em></>}</h1>
          <p>{isSw ? "Furahia safari za yacht, mapumziko ya visiwani na machweo ya kuvutia katika pwani ya Tanzania." : "Private yacht escapes, island moments and unforgettable sunsets along the coast of Tanzania."}</p>
          <div className="hero-buttons"><a href="#escape" className="button-gold">{isSw ? "GUNDUA MATUKIO" : "EXPLORE EXPERIENCES"} ↗</a><a href="#book" className="button-text">{isSw ? "PANGA SAFARI YAKO" : "PLAN YOUR CRUISE"} <span>→</span></a></div>
        </div>
        <div className="hero-vessel"><YachtArtwork/><span className="vessel-caption">INDIAN OCEAN · TANZANIA</span></div>
      </div>
      <div className="hero-bottom">
        <div className="hero-note"><b>01 / 04</b><span>{isSw ? "TULIA. VUTA HEWA. ENJOY BAHARI." : "SLOW DOWN. BREATHE IN. ENJOY THE SEA."}</span></div>
        <div className="capacity-note"><b>PRIVATE CHARTERS</b><span>UP TO 25 GUESTS</span></div>
        <a className="scroll-cue" href="#escape">SCROLL TO EXPLORE <span>↓</span></a>
      </div>
    </section>

    <section className="escape-section section-wrap" id="escape">
      <div className="section-intro"><span className="section-kicker">01 — {isSw ? "CHAGUA MATUKIO" : "THE EXPERIENCE"}</span><h2>{isSw ? <>Muda wako.<br/><em>Bahari yako.</em></> : <>Make room for<br/><em>the extraordinary.</em></>}</h2></div>
      <div className="escape-copy"><p>{isSw ? "Kutoka safari binafsi hadi mapumziko ya visiwani, tengeneza siku ya baharini unayoitamani." : "From private charters to island escapes, make a day on the water entirely your own."}</p><a href="#book" className="under-link">{isSw ? "ULIZA KUHUSU SAFARI" : "ENQUIRE ABOUT A CRUISE"} ↗</a></div>
      <div className="experience-feature">
        <div className="feature-art"><div className="feature-sun"/><div className="feature-sea"/><div className="feature-sail"><span/><i/></div><small>THE INDIAN OCEAN</small></div>
        <div className="feature-text"><span>01 / PRIVATE MOMENTS</span><h3>{isSw ? "Safari binafsi, kumbukumbu za kipekee." : "A private escape, made memorable."}</h3><p>{isSw ? "Sherehe, marafiki na muda wa kipekee baharini." : "Celebrate, reconnect and enjoy the coastline with the people who matter."}</p><a href="#book">DISCOVER MORE ↗</a></div>
      </div>
      <div className="experience-list"><a href="#book"><span>02</span><b>ISLAND ESCAPES</b><small>Mbudya · Bongoyo · Sandbanks</small><i>↗</i></a><a href="#book"><span>03</span><b>SUNSET CRUISES</b><small>Golden hour on the water</small><i>↗</i></a><a href="#book"><span>04</span><b>CELEBRATIONS AT SEA</b><small>Gather, celebrate, remember</small><i>↗</i></a></div>
    </section>

    <section className="gallery-section" id="gallery">
      <div className="gallery-head"><div><span className="section-kicker">02 — THE GALLERY</span><h2>Moments made <em>of blue.</em></h2></div><div className="gallery-controls"><button onClick={() => setSlide((activeSlide - 1 + visibleGallery.length) % visibleGallery.length)} aria-label="Previous image">←</button><button onClick={() => setSlide((activeSlide + 1) % visibleGallery.length)} aria-label="Next image">→</button></div></div>
      <div className="gallery-filters">{categories.map(item => <button key={item} className={category === item ? "selected" : ""} onClick={() => {setCategory(item);setSlide(0);}}>{item}</button>)}</div>
      <div className="gallery-track">{visibleGallery.map((item, index) => <article className={`gallery-card ${item.tone}`} key={item.title}><div className="gallery-art"><span className="gallery-sun"/><span className="gallery-boat"/></div><div className="gallery-card-caption"><small>0{index + 1} / {item.tag}</small><h3>{item.title}</h3></div></article>)}</div>
    </section>

    <section className="inside-section" id="inside"><div className="inside-backdrop"/><div className="inside-outline">TANZANIA</div><div className="inside-content"><span className="section-kicker">03 — THE COAST IS CALLING</span><h2>More than a trip.<br/><em>A feeling.</em></h2><p>{isSw ? "Gundua uzuri wa bahari ya Tanzania kwa mwendo wako." : "Discover the beauty of Tanzania's coast at your own pace, with the ocean as your backdrop."}</p><a href="#book" className="button-gold">START YOUR ESCAPE ↗</a></div></section>

    <section className="booking-section section-wrap" id="book">
      <div className="booking-intro"><span className="section-kicker">04 — MAKE IT HAPPEN</span><h2>{isSw ? <>Safari yako<br/><em>inaanzia hapa.</em></> : <>Your time at sea<br/><em>starts here.</em></>}</h2><p>{isSw ? "Tuambie unachopanga. Timu yetu itawasiliana nawe kuthibitisha upatikanaji na maelezo." : "Tell us what you have in mind. Send an enquiry and our team can follow up about availability and details."}</p><div className="booking-aside"><span>NO ACCOUNT NEEDED</span><b>{isSw ? "Hakuna usajili unaohitajika." : "No sign-up. Just your next escape."}</b></div></div>
      <form className="booking-form" onSubmit={submitBooking}>
        <div className="form-heading"><span>CRUISE ENQUIRY</span><small>* REQUIRED FIELDS</small></div>
        <div className="form-grid">
          <label>YOUR NAME *<input name="name" placeholder="Full name" required/></label>
          <label>PHONE NUMBER *<input name="phone" type="tel" placeholder="+255 ..." required/></label>
          <label>EMAIL ADDRESS<input name="email" type="email" placeholder="you@example.com"/></label>
          <label>EXPERIENCE<select name="experience" defaultValue="Private yacht charter"><option>Private yacht charter</option><option>Island escape</option><option>Sunset cruise</option><option>Celebration at sea</option><option>Other</option></select></label>
          <label>PREFERRED DATE<input name="date" type="date"/></label>
          <label>NUMBER OF GUESTS<select name="guests" defaultValue="2"><option>1</option><option>2</option><option>3–5</option><option>6–10</option><option>11–20</option><option>21–25</option></select></label>
          <label className="full-field">YOUR MESSAGE<textarea name="message" rows={3} placeholder="Tell us a little about the cruise you have in mind..."/></label>
        </div>
        <button className="submit-enquiry" type="submit">{isSw ? "TUMA OMBI" : "SEND ENQUIRY"} <span>↗</span></button>
        {status && <p className="form-status" role="status">{status}</p>}
        <p className="form-footnote">This is an enquiry only. Your cruise is not confirmed until availability and details are agreed.</p>
      </form>
    </section>

    <footer className="site-footer"><a className="footer-brand" href="#home">TANZANIA <span>YACHT CRUISING</span></a><span>THE INDIAN OCEAN · TANZANIA</span><a href="#book">PLAN YOUR CRUISE ↗</a><small>© {new Date().getFullYear()} TANZANIA YACHT CRUISING</small></footer>
  </main>;
}
