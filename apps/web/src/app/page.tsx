"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

const slides = [
  { name: "MISSBEVIOUR CATAMARAN", image: "https://www.daressalaamrocktheyacht.com/__l5e/assets-v1/7573dd1a-4c73-4492-8e5d-da85f9b30545/cat-ms-behavior-01.jpg", subtitle: "PRIVATE CATAMARAN CHARTER · ZANZIBAR", tagline: "Up to 20 guests · Half-day, full-day or overnight charters" },
  { name: "FASTA FASTA", image: "https://cdn3.take.app/media/cmh3k3n6n000b04ju1eo021xl.jpg?width=1920", subtitle: "PRIVATE BOAT CHARTER · TANZANIA", tagline: "Up to 20 guests · Full-day ocean experiences" },
  { name: "BUTTFLY CATAMARANI", image: "https://www.daressalaamrocktheyacht.com/__l5e/assets-v1/02e9a2ee-8bcf-4a42-bc8d-893c46668e69/cat-butterfly-01.jpg", subtitle: "CATAMARAN EXPERIENCES · ZANZIBAR", tagline: "Up to 25 guests · Half-day, full-day or 24-hour charters" },
  { name: "ALBION CATAMARANI", image: "https://zanzibarrocktheyacht.com/__l5e/assets-v1/448b3896-a383-4ec9-a93a-1d509a0e7512/cat-albion-01.jpg", subtitle: "PRIVATE CATAMARAN CHARTER · TANZANIA", tagline: "Up to 25 guests · Half-day, full-day or 24-hour charters" },
  { name: "WAVE RIDE", image: "https://static.wixstatic.com/media/5eb0b6_6746f1541a18422ca8187912462f437c~mv2_d_2566_1440_s_2.jpg/v1/fit/w_2500%2Ch_1330%2Cal_c/5eb0b6_6746f1541a18422ca8187912462f437c~mv2_d_2566_1440_s_2.jpg", subtitle: "PRIVATE BOAT EXPERIENCE · ZANZIBAR", tagline: "Up to 10 guests · Full-day trips with catering available" },
  { name: "LUXURY SPEED BOAT", image: "https://images.boatsgroup.com/resize/1/9/28/2025-cigarette-52-thunder-power-9980928-20251015074143712-2.jpg", subtitle: "LUXURY SPEEDBOAT · TANZANIA", tagline: "Up to 10 guests · Standard and premium packages" },
  { name: "KOBA 2 SPEEDBOAT", image: "https://cdn3.take.app/media/cmh3kvcaz000l04l2hzoi48s1.jpg?width=1920", subtitle: "PRIVATE SPEEDBOAT · ZANZIBAR", tagline: "Up to 5 guests · Private boat trips" },
  { name: "PRIVATE BOAT", image: "https://cdn3.take.app/media/cmh3ljz6h000104jv125l16dy.jpg?width=1920", subtitle: "YOUR PRIVATE ESCAPE · TANZANIA", tagline: "Up to 5 guests · Full-day private boat charters" }
];
const experienceDetails = {
  "Mbudya Island": {
    eyebrow: "MBUDYA ISLAND · DAR ES SALAAM MARINE RESERVE",
    title: "A turquoise escape just beyond the city.",
    description: "Cruise out to Mbudya Island, a protected marine reserve off the coast of Dar es Salaam. Step onto white-sand beaches, swim in clear Indian Ocean water, explore the shallow coral reef by snorkelling, or simply unwind beneath the island's shaded bandas. Make it a full island day with time for the shoreline and freshly prepared seafood.",
    highlights: ["A scenic motorboat crossing from the mainland — commonly around 15–20 minutes, depending on departure point and conditions", "White-sand beaches, swimming and snorkelling around the reef", "Relax beneath beach bandas and enjoy local seafood", "A relaxed island escape for couples, families and groups"],
    planning: "Tell us your preferred date and group size. Our team will confirm the departure point, boat arrangement, marine-reserve access requirements, available beach facilities and any applicable fees before your trip."
  },
  "Boat Parties & Music": {
    eyebrow: "ON-WATER CELEBRATION",
    title: "Bring your people. Set the mood.",
    description: "Make the boat the setting for a shared celebration. Plan a lively time on the water with your group, your preferred music and an atmosphere shaped around the occasion.",
    highlights: ["A social experience for groups", "Music-led atmosphere", "Suitable for birthdays and special occasions"],
    planning: "Confirm the boat's sound setup, guest capacity, permitted music arrangements and trip duration before booking."
  },
  "Dining Onboard": {
    eyebrow: "DINING AT SEA",
    title: "A different kind of table.",
    description: "Enjoy a meal as part of your ocean experience. Onboard dining can make a private charter feel more personal, whether you are planning a relaxed gathering or a special occasion.",
    highlights: ["A meal during your boat experience", "A more intimate setting", "Menu planning around your occasion"],
    planning: "Ask about menu options, catering availability, dietary requirements and whether food and drinks are included in your selected package."
  },
  "Beach Games": {
    eyebrow: "SHORELINE FUN",
    title: "Take the fun onto the beach.",
    description: "Add an active stop to your ocean day. Beach time gives friends and families a chance to enjoy the shoreline, play together and take a break from being on the boat.",
    highlights: ["Group-friendly outdoor activity", "Time on the beach", "A relaxed break during your trip"],
    planning: "Confirm the beach stop, available activities, equipment and access conditions with the team when arranging your trip."
  },
  "Swimming & Snorkelling": {
    eyebrow: "UNDER THE SURFACE",
    title: "Get closer to the ocean.",
    description: "Make time to enjoy the water during your charter. Swimming and snorkelling offer a closer view of the Indian Ocean and can add an adventurous element to your day.",
    highlights: ["Time in the water", "An option for ocean lovers", "A more active way to explore"],
    planning: "Ask which locations are suitable on your date, whether snorkelling equipment is provided and what safety guidance applies."
  }
} as const;

function AfricanCircleArt() {
  const positions = ["art-a","art-b","art-c","art-d","art-e","art-f","art-g"];
  return <div className="african-circle-art" aria-hidden="true">
    {positions.map((position,index)=><svg key={position} className={position} viewBox="0 0 520 520" role="presentation">
      <g className="african-art-outer">
        <circle cx="260" cy="260" r="244" fill="none" stroke="#168bd2" strokeWidth="2" strokeOpacity=".85"/>
        <circle cx="260" cy="260" r="229" fill="none" stroke="#54c5ff" strokeWidth="3" strokeDasharray="2 9" strokeOpacity=".95"/>
        <circle cx="260" cy="260" r="210" fill="none" stroke="#0877bd" strokeWidth="2" strokeOpacity=".9"/>
        <circle cx="260" cy="260" r="195" fill="none" stroke="#7bd5ff" strokeWidth="5" strokeDasharray="1 13" strokeLinecap="round" strokeOpacity=".9"/>
      </g>
      <g className="african-art-middle">
        <circle cx="260" cy="260" r="174" fill="none" stroke="#168bd2" strokeWidth="3" strokeOpacity=".9"/>
        <circle cx="260" cy="260" r="158" fill="none" stroke="#54c5ff" strokeWidth="2" strokeDasharray="12 8" strokeOpacity=".9"/>
        {Array.from({length:24},(_,i)=><path key={i} d="M260 76l-9 15 9 15 9-15Z" transform={`rotate(${i*15} 260 260)`} fill="#168bd2" fillOpacity=".95"/>)}
        <circle cx="260" cy="260" r="135" fill="none" stroke="#0877bd" strokeWidth="3" strokeOpacity=".95"/>
      </g>
      <g className="african-art-inner">
        <circle cx="260" cy="260" r="116" fill="none" stroke="#7bd5ff" strokeWidth="5" strokeDasharray="3 10" strokeLinecap="round" strokeOpacity=".95"/>
        <circle cx="260" cy="260" r="96" fill="none" stroke="#168bd2" strokeWidth="3" strokeOpacity=".95"/>
        <circle cx="260" cy="260" r="78" fill="none" stroke="#54c5ff" strokeWidth="2" strokeDasharray="5 7" strokeOpacity=".95"/>
        <path d="M260 196 274 246 324 260 274 274 260 324 246 274 196 260 246 246Z" fill="none" stroke="#168bd2" strokeWidth="3" strokeOpacity=".95"/>
        <circle cx="260" cy="260" r="18" fill="none" stroke="#7bd5ff" strokeWidth="3" strokeOpacity=".95"/>
        <circle cx="260" cy="260" r="5" fill="#54c5ff" fillOpacity="1"/>
      </g>
    </svg>)}
  </div>;
}

export default function HomePage() {
  const [slide, setSlide] = useState(0);
  const [slideDirection, setSlideDirection] = useState(1);
  const [previousSlide, setPreviousSlide] = useState(0);
  const [transitionActive, setTransitionActive] = useState(false);
  const slideRef = useRef(0);
  const transitionTimer = useRef<number | null>(null);
  const touchStartY = useRef(0);
  const wheelLock = useRef(false);
  const changeSlide = (direction: number) => {
    const from = slideRef.current;
    const next = (from + direction + slides.length) % slides.length;
    if (next === from) return;
    slideRef.current = next;
    setPreviousSlide(from);
    setSlideDirection(direction > 0 ? 1 : -1);
    setTransitionActive(true);
    setSlide(next);
    if (transitionTimer.current) window.clearTimeout(transitionTimer.current);
    transitionTimer.current = window.setTimeout(() => setTransitionActive(false), 1550);
  };
  const selectSlide = (index: number) => {
    const from = slideRef.current;
    if (index === from) return;
    const forward = (index - from + slides.length) % slides.length;
    const backward = (from - index + slides.length) % slides.length;
    slideRef.current = index;
    setPreviousSlide(from);
    setSlideDirection(forward <= backward ? 1 : -1);
    setTransitionActive(true);
    setSlide(index);
    if (transitionTimer.current) window.clearTimeout(transitionTimer.current);
    transitionTimer.current = window.setTimeout(() => setTransitionActive(false), 1550);
  };
  const [menuOpen, setMenuOpen] = useState(false);
  const [status, setStatus] = useState("");
  const [selectedYacht, setSelectedYacht] = useState("");
  const [bookingBusy, setBookingBusy] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [bookingOpen, setBookingOpen] = useState(false);
  const [selectedExperience, setSelectedExperience] = useState<keyof typeof experienceDetails | null>(null);
  const current = slides[slide];

  useEffect(() => {
    const handleOrbitWheel = (event: WheelEvent) => {
      const target = event.target;
      if (!(target instanceof Element) || !target.closest(".hero-orbit")) return;
      if (event.cancelable) event.preventDefault();
      event.stopImmediatePropagation();
      if (wheelLock.current || Math.abs(event.deltaY) < 12) return;
      wheelLock.current = true;
      const direction = event.deltaY > 0 ? 1 : -1;
      changeSlide(direction);
      window.setTimeout(() => { wheelLock.current = false; }, 1050);
    };
    window.addEventListener("wheel", handleOrbitWheel, { capture: true, passive: false });
    return () => window.removeEventListener("wheel", handleOrbitWheel, true);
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
    const section = document.querySelector(".escape-header");
    if (!section) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          section.classList.add("is-in-view");
          observer.unobserve(section);
        }
      });
    }, { threshold: 0.22, rootMargin: "0px 0px -8% 0px" });
    observer.observe(section);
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
    const timer = window.setInterval(() => changeSlide(1), 5000);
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
        <li><a href="#yachts">Our Yachts</a></li><li><a href="#about">About Us</a></li><li><a href="#experiences">Experiences</a></li><li><a href="#contact">Contact</a></li>
      </ul>
      <div className="nav-actions">
        <a href="#yachts" className="nav-compare">Our Yachts</a>
        <button type="button" className="nav-cta" onClick={()=>setBookingOpen(true)}>BOOK NOW</button>
      </div>
      <button className="nav-toggle" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} onClick={()=>setMenuOpen(v=>!v)}><span/><span/><span/></button>
      {menuOpen && <div className="fleet-menu-backdrop" onClick={()=>setMenuOpen(false)}>
        <section className="fleet-menu company-sidebar" role="dialog" aria-modal="true" aria-label="Company menu" onClick={event=>event.stopPropagation()}>
          <div className="fleet-menu-heading"><div><p className="section-kicker">TANZANIA YACHT CRUISING</p><h2>MENU</h2></div><button type="button" className="fleet-menu-close" aria-label="Close menu" onClick={()=>setMenuOpen(false)}>×</button></div>
          <nav className="company-sidebar-links">
            <a href="#about" onClick={()=>setMenuOpen(false)}>About Us</a>
            <a href="#yachts" onClick={()=>setMenuOpen(false)}>Our Yachts</a>
            <a href="#experiences" onClick={()=>setMenuOpen(false)}>Experiences</a>
            <a href="#contact" onClick={()=>setMenuOpen(false)}>Contact</a>
            <button type="button" onClick={()=>{setMenuOpen(false);setBookingOpen(true);}}>BOOK NOW <span>↗</span></button>
          </nav>
        </section>
      </div>}
    </nav>

    <div id="home" />
    <section className="hero" id="yachts" onTouchStart={e=>{touchStartY.current=e.changedTouches[0]?.clientY ?? 0;}} onTouchEnd={e=>{const delta=(e.changedTouches[0]?.clientY ?? 0)-touchStartY.current;if(Math.abs(delta)>45)changeSlide(delta<0?1:-1);}}>
      <div className={`hero-bg${transitionActive ? " is-transitioning" : ""}`}>
        <img key={`backdrop-${slide}`} className="hero-slide-image hero-slide-backdrop" data-slide={slide} data-direction={slideDirection} src={current.image} alt="" aria-hidden="true" referrerPolicy="no-referrer" decoding="async"/>
        {transitionActive && previousSlide !== slide && <img key={`previous-${previousSlide}`} className="hero-slide-image hero-slide-previous" data-slide={previousSlide} data-direction={slideDirection} src={slides[previousSlide].image} alt="" aria-hidden="true" referrerPolicy="no-referrer" decoding="async"/>}
        <img key={slide} id="heroBg" className="hero-slide-image hero-slide-current" data-slide={slide} data-direction={slideDirection} src={current.image} alt={`${current.name} cruising on the Indian Ocean`} referrerPolicy="no-referrer" loading="eager" fetchPriority="high" decoding="async"/>
      </div><div className="hero-overlay"/><div className="hero-orbit" aria-label="Scroll up or down to explore yachts" onTouchStart={e=>{e.preventDefault();e.stopPropagation();touchStartY.current=e.changedTouches[0]?.clientY ?? 0;}} onTouchMove={e=>{e.preventDefault();e.stopPropagation();}} onTouchEnd={e=>{e.preventDefault();e.stopPropagation();const delta=(e.changedTouches[0]?.clientY ?? 0)-touchStartY.current;if(Math.abs(delta)>28)changeSlide(delta<0?1:-1);}}>
        <div className="hero-orbit-track" aria-hidden="true"/>
        {slides.map((item,index)=>{
          const rawOffset = index - slide;
          const relative = rawOffset > slides.length / 2 ? rawOffset - slides.length : rawOffset < -slides.length / 2 ? rawOffset + slides.length : rawOffset;
          const slot = relative === 0 ? 0 : relative < 0 ? -1 : 1;
          const angle = 180 + relative * 30;
          const visible = Math.abs(relative) <= 1;
          return <button type="button" key={item.name} className={slot===0?"hero-orbit-item active":visible?"hero-orbit-item adjacent":"hero-orbit-item orbit-hidden"} style={{"--orbit-angle":angle+"deg","--orbit-radius":"218px"} as React.CSSProperties} aria-label={`Show ${item.name}`} aria-hidden={!visible} tabIndex={visible?0:-1} aria-current={slot===0?"true":undefined} onClick={e=>{e.stopPropagation();selectSlide(index);}}>
            <img src={item.image} alt="" loading="lazy" referrerPolicy="no-referrer"/>
          </button>;
        })}
      </div>

      <div className="hero-content">
        <h1 className="hero-yacht-title" key={current.name}>{current.name}</h1>
        <div className="hero-copy">
          <div className="hero-details" key={`details-${current.name}`}><p className="hero-subtitle">{current.subtitle}</p><p className="hero-tagline">{current.tagline}</p></div>
          <div className="hero-buttons" key={`actions-${current.name}`}><button type="button" className="hero-booking" onClick={()=>{setSelectedYacht(current.name);setBookingOpen(true);}} aria-label="Book this yacht"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18M8 14h3"/></svg><span>BOOK THIS YACHT</span></button></div>
        </div>
      </div>
      <div className="hero-footer-row">

        <div className="scroll-indicator"><span>SCROLL TO EXPLORE</span><i/></div>
        <div className="hero-bottom"><span>01 / 08 — EXPLORE THE COAST</span><span>PRIVATE BOAT EXPERIENCES · TANZANIA</span></div>
      </div>
    </section>

    <section className="escape-section" id="about"><AfricanCircleArt/><div className="escape-container">
      <div className="escape-header"><p className="section-kicker">01 — THE INDIAN OCEAN, REIMAGINED</p><h2 className="reveal">DISCOVER THE OCEAN,<br/>EXPERIENCE <em>MORE.</em></h2><p className="section-description reveal">Discover Tanzania from the water. Enjoy private charters, island escapes and unforgettable sunsets, planned around you.</p>
        <div className="escape-options reveal"><article><div className="escape-option-icon">◷</div><h4>Private Boat Charters</h4><p>Enjoy time on the water with a charter tailored to your plans.</p></article><article><div className="escape-option-icon">⌖</div><h4>Plan Your Experience</h4><p>Tell us your preferred date and group size. Our team will help arrange your trip.</p></article></div>
      </div>
      <div className={`experience-gallery reveal${selectedExperience ? " has-active-detail" : ""}`} aria-label="Ocean experiences gallery">
        <div className="experience-gallery-track">
          <div className="experience-gallery-group">
          <figure className="experience-photo experience-photo-clickable" role="button" tabIndex={0} aria-label={`Explore Mbudya Island details`} onClick={()=>setSelectedExperience("Mbudya Island")} onKeyDown={event=>{if(event.key==="Enter"||event.key===" "){event.preventDefault();setSelectedExperience("Mbudya Island");}}}><img src="https://d3fphkxyf5o5bm.cloudfront.net/image-resize/format%3Dwebp%2Cw%3D720/QwRY54Li1HMwD7oNfprWybOmhZxPvIEE0EieoCnGoh" alt="Aerial view of Mbudya Island and turquoise ocean water" loading="lazy" referrerPolicy="no-referrer"/><figcaption>Mbudya Island<span className="experience-card-open">EXPLORE DETAILS ↗</span></figcaption></figure>
          <figure className="experience-photo experience-photo-clickable" role="button" tabIndex={0} aria-label={`Explore Boat Parties & Music details`} onClick={()=>setSelectedExperience("Boat Parties & Music")} onKeyDown={event=>{if(event.key==="Enter"||event.key===" "){event.preventDefault();setSelectedExperience("Boat Parties & Music");}}}><img src="https://media-cdn.tripadvisor.com/media/attractions-splice-spp-674x446/13/ca/4e/b6.jpg" alt="Guests enjoying a sunset boat party" loading="lazy" referrerPolicy="no-referrer"/><figcaption>Boat Parties & Music<span className="experience-card-open">EXPLORE DETAILS ↗</span></figcaption></figure>
          <figure className="experience-photo experience-photo-clickable" role="button" tabIndex={0} aria-label={`Explore Dining Onboard details`} onClick={()=>setSelectedExperience("Dining Onboard")} onKeyDown={event=>{if(event.key==="Enter"||event.key===" "){event.preventDefault();setSelectedExperience("Dining Onboard");}}}><img src="https://images.squarespace-cdn.com/content/v1/63f4313e6c4950456ac058ef/2378859f-5b66-45ef-9b5f-83f997f0dce2/Tanya%2BIvanova.png" alt="Seafood served on board a yacht" loading="lazy" referrerPolicy="no-referrer"/><figcaption>Dining Onboard<span className="experience-card-open">EXPLORE DETAILS ↗</span></figcaption></figure>
          <figure className="experience-photo experience-photo-clickable" role="button" tabIndex={0} aria-label={`Explore Beach Games details`} onClick={()=>setSelectedExperience("Beach Games")} onKeyDown={event=>{if(event.key==="Enter"||event.key===" "){event.preventDefault();setSelectedExperience("Beach Games");}}}><img src="https://book.holidaypackages.co.za/images/upload/HotelImages/Zanzibar/ZnzBay/7.jpg" alt="Beach volleyball in Zanzibar" loading="lazy" referrerPolicy="no-referrer"/><figcaption>Beach Games<span className="experience-card-open">EXPLORE DETAILS ↗</span></figcaption></figure>
          <figure className="experience-photo experience-photo-clickable" role="button" tabIndex={0} aria-label={`Explore Swimming & Snorkelling details`} onClick={()=>setSelectedExperience("Swimming & Snorkelling")} onKeyDown={event=>{if(event.key==="Enter"||event.key===" "){event.preventDefault();setSelectedExperience("Swimming & Snorkelling");}}}><img src="https://cdn.getyourguide.com/img/tour/a1a23c26ff9f53d69fcd1f482f69183cb021e2389adce4fefaf3551080e14962.jpg/148.jpg" alt="Guests enjoying swimming and snorkelling" loading="lazy" referrerPolicy="no-referrer"/><figcaption>Swimming & Snorkelling<span className="experience-card-open">EXPLORE DETAILS ↗</span></figcaption></figure>
        </div>
          <div className="experience-gallery-group" aria-hidden="true">
            <figure className="experience-photo"><img src="https://d3fphkxyf5o5bm.cloudfront.net/image-resize/format%3Dwebp%2Cw%3D720/QwRY54Li1HMwD7oNfprWybOmhZxPvIEE0EieoCnGoh" alt="" loading="lazy" referrerPolicy="no-referrer"/><figcaption>Mbudya Island</figcaption></figure>
            <figure className="experience-photo"><img src="https://media-cdn.tripadvisor.com/media/attractions-splice-spp-674x446/13/ca/4e/b6.jpg" alt="" loading="lazy" referrerPolicy="no-referrer"/><figcaption>Boat Parties & Music</figcaption></figure>
            <figure className="experience-photo"><img src="https://images.squarespace-cdn.com/content/v1/63f4313e6c4950456ac058ef/2378859f-5b66-45ef-9b5f-83f997f0dce2/Tanya%2BIvanova.png" alt="" loading="lazy" referrerPolicy="no-referrer"/><figcaption>Dining Onboard</figcaption></figure>
            <figure className="experience-photo"><img src="https://book.holidaypackages.co.za/images/upload/HotelImages/Zanzibar/ZnzBay/7.jpg" alt="" loading="lazy" referrerPolicy="no-referrer"/><figcaption>Beach Games</figcaption></figure>
            <figure className="experience-photo"><img src="https://cdn.getyourguide.com/img/tour/a1a23c26ff9f53d69fcd1f482f69183cb021e2389adce4fefaf3551080e14962.jpg/148.jpg" alt="" loading="lazy" referrerPolicy="no-referrer"/><figcaption>Swimming & Snorkelling</figcaption></figure>
          </div>
        </div>
      </div>
      </div>
      {selectedExperience && (() => {
        const detail = experienceDetails[selectedExperience];
        const images: Record<string,string> = {
          "Mbudya Island":"https://d3fphkxyf5o5bm.cloudfront.net/image-resize/format%3Dwebp%2Cw%3D720/QwRY54Li1HMwD7oNfprWybOmhZxPvIEE0EieoCnGoh",
          "Boat Parties & Music":"https://media-cdn.tripadvisor.com/media/attractions-splice-spp-674x446/13/ca/4e/b6.jpg",
          "Dining Onboard":"https://images.squarespace-cdn.com/content/v1/63f4313e6c4950456ac058ef/2378859f-5b66-45ef-9b5f-83f997f0dce2/Tanya%2BIvanova.png",
          "Beach Games":"https://book.holidaypackages.co.za/images/upload/HotelImages/Zanzibar/ZnzBay/7.jpg",
          "Swimming & Snorkelling":"https://cdn.getyourguide.com/img/tour/a1a23c26ff9f53d69fcd1f482f69183cb021e2389adce4fefaf3551080e14962.jpg/148.jpg"
        };
        return createPortal(<div className="experience-popup-backdrop" role="presentation" onClick={()=>setSelectedExperience(null)}><section className="experience-inline-detail" role="dialog" aria-modal="true" aria-label={`${selectedExperience} details`} aria-live="polite" key={selectedExperience} onClick={event=>event.stopPropagation()}>
          <div className="experience-inline-visual"><img src={images[selectedExperience]} alt={selectedExperience}/><div className="experience-inline-image-shade"/><div className="experience-inline-image-copy"><span>THE TANZANIAN COAST · EXPERIENCE GUIDE</span><h3>{selectedExperience}</h3></div></div>
          <div className="experience-inline-content"><button type="button" className="experience-inline-close" onClick={()=>setSelectedExperience(null)} aria-label="Close experience details">×</button>
            <p className="section-kicker">{detail.eyebrow}</p><h4>{detail.title}</h4><p className="experience-detail-description">{detail.description}</p>
            <div className="experience-detail-analysis"><div><span className="experience-detail-label">THE EXPERIENCE</span><ul>{detail.highlights.map(item=><li key={item}>{item}</li>)}</ul></div><div className="experience-detail-planning"><span className="experience-detail-label">PLAN WITH CONFIDENCE</span><p>{detail.planning}</p></div></div>
            <div className="experience-detail-actions"><button type="button" className="btn-primary" onClick={()=>setBookingOpen(true)}>ENQUIRE ABOUT THIS EXPERIENCE ↗</button><span>Details and availability are confirmed with our team.</span></div>
          </div>
        </section></div>, document.body);
      })()}
    </section>

    <section className="interior-section" id="experiences"><img src="https://images.boatsgroup.com/resize/1/90/75/2025-fountaine-pajot-power-80-power-9589075-20250709074520170-1.jpg" alt="Luxury yacht interior" className="interior-image parallax-img"/><div className="interior-overlay"><div className="interior-content reveal"><p className="section-kicker">YOUR ESCAPE ON THE INDIAN OCEAN</p><h2>Discover <em>Exceptional</em> Luxury</h2><p>Step away from the everyday and experience the beauty of the Indian Ocean. Every journey begins with your idea of the perfect escape.</p><button type="button" className="btn-primary" onClick={()=>setBookingOpen(true)}>BOOK NOW ↗</button></div></div></section>



    <section className="cta-section" id="contact"><AfricanCircleArt/><div className="cta-content reveal"><p className="section-kicker">04 — YOUR JOURNEY STARTS HERE</p><h2>Ready to <em>set sail?</em></h2><p>Tell us what you have in mind. Our team will help plan your perfect ocean experience in Tanzania.</p><div className="cta-buttons"><button type="button" className="btn-primary" onClick={()=>setBookingOpen(true)}>BOOK NOW ↗</button><a href="#contact" className="btn-secondary">CONTACT US</a></div></div></section>

    {bookingOpen && <div className="booking-modal-backdrop" role="presentation" onClick={()=>setBookingOpen(false)}><section className="enquiry-section booking-modal" role="dialog" aria-modal="true" aria-label="Booking enquiry form" onClick={event=>event.stopPropagation()}><button type="button" className="booking-modal-close" aria-label="Close" onClick={()=>setBookingOpen(false)}>×</button><div className="enquiry-intro"><p className="section-kicker">PLAN YOUR EXPERIENCE</p><h2>Choose your <em>journey.</em></h2><p>Share your details and our team will confirm availability.</p><p className="enquiry-note"></p></div><form className="enquiry-form" onSubmit={submitEnquiry}><div className="form-title"><b>BOOKING ENQUIRY</b><small>* REQUIRED FIELDS</small></div><div className="form-grid">
      <label>Full name *<input name="name" placeholder="Enter your full name" required/></label><label>Phone number *<input name="phone" type="tel" placeholder="+255 ..." required/></label><label>Email address *<input name="email" type="email" placeholder="name@example.com" required/></label><label>Yacht *<select name="yacht" value={selectedYacht} onChange={e=>setSelectedYacht(e.target.value)} required><option value="">Select a yacht</option>{slides.map(y=><option key={y.name} value={y.name}>{y.name}</option>)}</select></label><label>Preferred date *<input name="date" type="date" required min={new Date().toISOString().slice(0,10)}/></label><label>Number of guests<select name="guests" defaultValue="2">{Array.from({length:25},(_,i)=>i+1).map(count=><option key={count} value={count}>{count}</option>)}</select></label><label className="full-field">Your message<textarea name="message" rows={4} placeholder="Tell us about your trip..."/></label></div><button className="submit-enquiry" type="submit" disabled={bookingBusy}>{bookingBusy ? "SENDING..." : "SUBMIT BOOKING REQUEST"} <span>↗</span></button>{status&&<p className="form-status" role="status">{status}</p>}<p className="form-footnote">Your request will be submitted through this website. Our team will confirm availability.</p></form></section></div>}

    <footer className="footer"><AfricanCircleArt/><div className="footer-container"><div className="footer-top"><div className="footer-brand"><a href="#home" className="nav-logo"><img src="/brand/tanzania-yacht-cruising-logo.webp" alt="Tanzania Yacht Cruising" /></a><p>Explore Tanzania from a different perspective. Your ocean journey starts here.</p></div><div className="footer-col"><h4>Explore</h4><a href="#yachts">Our Yachts</a><a href="#experiences">Experiences</a><a href="#about">About Us</a></div><div className="footer-col"><h4>Company</h4><a href="#contact">Contact Us</a><button type="button" onClick={()=>setBookingOpen(true)}>Book Now</button></div><div className="footer-col"><h4>Discover</h4><a href="#home">The Tanzanian Coast</a><a href="#yachts">Private Charters</a><a href="#yachts">Island Escapes</a></div></div><div className="footer-bottom"><p>© {new Date().getFullYear()} TANZANIA YACHT CRUISING. ALL RIGHTS RESERVED.</p><div className="footer-socials"><a href="#contact" aria-label="Contact">↗</a></div></div></div></footer>
  </main>
}
