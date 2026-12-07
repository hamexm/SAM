import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Cog,
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  ShieldCheck,
  Truck,
  Wrench,
  X,
} from "lucide-react";
import "@/App.css";

const LOGO =
  "https://customer-assets-eiarnc6j.emergentagent.net/job_sam-hydraulics--6b08ojui/artifacts/565ceda2a442e262_image.png";
const PLACEHOLDER =
  "https://customer-assets-eiarnc6j.emergentagent.net/job_sam-hydraulics--6b08ojui/artifacts/565ceda2a442e262_image.png";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Equipment", href: "#equipment" },
  { label: "Contact", href: "#contact" },
];

const SERVICES = [
  ["01", "Hydraulic Repair", "Precision diagnostics and repairs that restore pressure, power, and uptime."],
  ["02", "Forklift Rental", "Dependable lifting equipment configured for demanding warehouse operations."],
  ["03", "Mechanical Repair", "Workshop expertise for engines, transmissions, brakes, and moving assemblies."],
  ["04", "Electrical Repair", "Clear fault finding for electrical and electronic systems across your fleet."],
  ["05", "Preventive Maintenance", "Planned care that catches small issues before they become costly downtime."],
  ["06", "Spare Parts", "A practical parts network for hydraulic, mechanical, and material handling systems."],
];

const EQUIPMENT = [
  ["SAM Vantage X5", "Counterbalance forklift", "01"],
  ["SAM Atlas R9", "Narrow-aisle reach truck", "02"],
  ["SAM Core HPU-12", "Compact hydraulic power unit", "03"],
  ["SAM Strata S3", "High-capacity pallet stacker", "04"],
  ["SAM Apex L8", "Stable-access scissor lift", "05"],
  ["SAM Mule M7", "Heavy-yard material handler", "06"],
];

const REASONS = [
  [ShieldCheck, "Certified Technicians", "Skilled hands. Clear answers."],
  [Clock3, "Fast Response", "Support that moves at your pace."],
  [Cog, "Quality Equipment", "Prepared for real working conditions."],
  [Truck, "Flexible Rental Plans", "Practical options for every operation."],
];

const STATS = [
  ["150+", "Projects supported"],
  ["25+", "Fictional technicians"],
  ["15", "Years of experience"],
  ["98%", "Customer satisfaction"],
];

/* ───────── CONTACT DETAILS ───────── */
const MAP_URL = "https://maps.app.goo.gl/2ogv9wPsGS4PRTi69";
const WHATSAPP_NUMBER = "971507520181";
const waLink = (text) =>
  `https://wa.me/${WHATSAPP_NUMBER}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

const EMAILS = [
  { value: "samhydraulics22@gmail.com", label: "samhydraulics22@gmail.com" },
  { value: "samrentalshj@gmail.com", label: "samrentalshj@gmail.com" },
];
const PHONES = [
  { value: "+97165618470", label: "+971 6 561 8470" },
  { value: "+97165333420", label: "+971 6 533 3420" },
];

/* ───────── BANNER SLIDES ───────── */
const IMG = (n) => `${process.env.PUBLIC_URL || ""}/images/banner-${n}.jpg`;

const SLIDES = [
  {
    image: IMG(1),
    tag: "01 / RENTAL",
    title: "Renting of All Forklifts",
    chips: ["Electric", "Diesel", "LPG", "Reach Trucks", "Stacker"],
    cta: "Rent a Forklift",
    message: "Hello SAM Hydraulics, I would like to rent a forklift.",
    position: "center 55%",
  },
  {
    image: IMG(2),
    tag: "02 / REPAIRING",
    title: "Repairing",
    list: [
      ["a", "Engine & Transmission Overhauling"],
      ["b", "Tyres"],
      ["c", "Traction Batteries"],
    ],
    cta: "Get a Repair Quote",
    message: "Hello SAM Hydraulics, I need a forklift repair quote.",
    position: "center 35%",
  },
  {
    image: IMG(3),
    tag: "REPAIR / A",
    title: "Engine & Transmission Overhauling",
    sub: "Complete rebuilds that bring your forklift back to full power.",
    cta: "Enquire on WhatsApp",
    message: "Hello SAM Hydraulics, I need engine / transmission overhauling for my forklift.",
    position: "center 40%",
  },
  {
    image: IMG(4),
    tag: "REPAIR / B",
    title: "Tyres",
    sub: "Supply and fitting of tyres for every type of forklift.",
    cta: "Enquire on WhatsApp",
    message: "Hello SAM Hydraulics, I need forklift tyres supplied / fitted.",
    position: "center 45%",
  },
  {
    image: IMG(5),
    tag: "REPAIR / C",
    title: "Traction Batteries",
    sub: "Repair, servicing and replacement for electric forklift batteries.",
    cta: "Enquire on WhatsApp",
    message: "Hello SAM Hydraulics, I need help with a forklift traction battery.",
    position: "center 50%",
  },
];

const INFO_STRIP = [
  "FORKLIFT RENTAL",
  "ENGINE & TRANSMISSION",
  "TYRES",
  "TRACTION BATTERIES",
  "SHARJAH, UAE",
];

function WhatsAppIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  );
}

/* Icon button that opens a small dropdown (used for email + phone) */
function IconMenu({ id, openMenu, setOpenMenu, Icon, label, title, items, scheme, testId }) {
  const open = openMenu === id;
  return (
    <div className="icon-menu">
      <button
        type="button"
        className={open ? "icon-btn is-open" : "icon-btn"}
        aria-haspopup="true"
        aria-expanded={open}
        aria-label={label}
        data-testid={`${testId}-button`}
        onClick={() => setOpenMenu(open ? null : id)}
      >
        <Icon size={17} />
      </button>
      {open && (
        <div className="dropdown" role="menu" data-testid={`${testId}-dropdown`}>
          <p className="dropdown-title">{title}</p>
          {items.map((item) => (
            <a
              key={item.value}
              role="menuitem"
              href={`${scheme}:${item.value}`}
              onClick={() => setOpenMenu(null)}
              data-testid={`${testId}-${item.value}`}
            >
              <Icon size={14} />
              <span>{item.label}</span>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}

/* Picture banner with titles over the images (simple cross-fade, no scroll effects) */
function Banner() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef(null);
  const count = SLIDES.length;

  const go = useCallback((i) => setIndex((i + count) % count), [count]);

  useEffect(() => {
    const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (paused || reduce) return undefined;
    const t = window.setTimeout(() => setIndex((i) => (i + 1) % count), 6000);
    return () => window.clearTimeout(t);
  }, [index, paused, count]);

  const onTouchStart = (e) => { touchStartX.current = e.touches[0].clientX; };
  const onTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(dx) > 50) go(index + (dx < 0 ? 1 : -1));
  };

  return (
    <section
      id="home"
      className="banner"
      data-testid="hero-section"
      aria-roledescription="carousel"
      aria-label="Our forklift services"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      {SLIDES.map((slide, i) => {
        const Title = i === 0 ? "h1" : "h2";
        const active = i === index;
        return (
          <div
            key={slide.title}
            className={active ? "banner-slide active" : "banner-slide"}
            aria-hidden={!active}
            data-testid={`banner-slide-${i + 1}`}
          >
            <img
              src={slide.image}
              alt=""
              style={{ objectPosition: slide.position }}
              loading={i === 0 ? "eager" : "lazy"}
              decoding="async"
            />
            <div className="banner-overlay" />
            <div className="banner-content">
              <p className="eyebrow light"><span /> {slide.tag}</p>
              <Title className="banner-title">{slide.title}</Title>

              {slide.chips && (
                <ul className="banner-chips">
                  {slide.chips.map((c) => <li key={c}>{c}</li>)}
                </ul>
              )}
              {slide.list && (
                <ol className="banner-list">
                  {slide.list.map(([k, text]) => (
                    <li key={k}><b>{k}.</b> {text}</li>
                  ))}
                </ol>
              )}
              {slide.sub && <p className="banner-sub">{slide.sub}</p>}

              <a
                className="button-primary banner-cta"
                href={waLink(slide.message)}
                target="_blank"
                rel="noreferrer"
                tabIndex={active ? 0 : -1}
                data-testid={`banner-cta-${i + 1}`}
              >
                {slide.cta} <ArrowRight size={15} />
              </a>
            </div>
          </div>
        );
      })}

      <div className="banner-controls">
        <div className="banner-dots" role="tablist" aria-label="Choose slide">
          {SLIDES.map((slide, i) => (
            <button
              key={slide.title}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`Slide ${i + 1}: ${slide.title}`}
              className={i === index ? "dot active" : "dot"}
              onClick={() => go(i)}
              data-testid={`banner-dot-${i + 1}`}
            />
          ))}
        </div>
        <div className="banner-arrows">
          <button type="button" aria-label="Previous slide" onClick={() => go(index - 1)} data-testid="banner-prev">
            <ChevronLeft size={18} />
          </button>
          <button type="button" aria-label="Next slide" onClick={() => go(index + 1)} data-testid="banner-next">
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState(null); // "mail" | "phone" | null
  const [quoteError, setQuoteError] = useState(false);
  const iconsRef = useRef(null);

  // close the email / phone dropdown on outside click or Escape
  useEffect(() => {
    if (!openMenu) return undefined;
    const onDown = (e) => {
      if (iconsRef.current && !iconsRef.current.contains(e.target)) setOpenMenu(null);
    };
    const onKey = (e) => { if (e.key === "Escape") setOpenMenu(null); };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("touchstart", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("touchstart", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [openMenu]);

  const requestQuote = () => {
    setQuoteError(true);
    window.setTimeout(() => setQuoteError(false), 4500);
  };

  const toggleMobileMenu = () => {
    setOpenMenu(null);
    setMenuOpen((v) => !v);
  };

  return (
    <div className="site-shell">
      {quoteError && (
        <div className="quote-error" role="alert" data-testid="quote-error-message">
          <X size={17} className="quote-error-icon" />
          <span>Quote requests are offline in this demo. Please try again later.</span>
          <button data-testid="quote-error-close" onClick={() => setQuoteError(false)} aria-label="Close">
            <X size={15} />
          </button>
        </div>
      )}

      {/* HEADER */}
      <header className="topbar" data-testid="site-header">
        <a className="brand" href="#home" data-testid="brand-link" onClick={() => { setMenuOpen(false); setOpenMenu(null); }}>
          <span className="brand-mark"><img src={LOGO} alt="SAM Hydraulics logo" /></span>
          <span className="brand-word"><strong>SAM</strong><small>HYDRAULICS</small></span>
        </a>

        <div className="header-right">
          <nav className={menuOpen ? "nav-links open" : "nav-links"} data-testid="main-navigation">
            {NAV_LINKS.map(({ label, href }) => (
              <a key={label} href={href} onClick={() => setMenuOpen(false)} data-testid={`nav-${label.toLowerCase()}-link`}>
                {label}
              </a>
            ))}
          </nav>

          <div className="header-icons" ref={iconsRef} data-testid="header-contact-icons">
            <a
              className="icon-btn"
              href={MAP_URL}
              target="_blank"
              rel="noreferrer"
              aria-label="Open our location in Google Maps"
              title="Location"
              data-testid="header-location-link"
            >
              <MapPin size={17} />
            </a>
            <a
              className="icon-btn icon-whatsapp"
              href={waLink("Hello SAM Hydraulics, I would like to enquire about your forklift services.")}
              target="_blank"
              rel="noreferrer"
              aria-label="Chat with us on WhatsApp"
              title="WhatsApp"
              data-testid="header-whatsapp-link"
            >
              <WhatsAppIcon size={18} />
            </a>
            <IconMenu
              id="mail"
              openMenu={openMenu}
              setOpenMenu={setOpenMenu}
              Icon={Mail}
              label="Email us"
              title="Email us"
              items={EMAILS}
              scheme="mailto"
              testId="header-email"
            />
            <IconMenu
              id="phone"
              openMenu={openMenu}
              setOpenMenu={setOpenMenu}
              Icon={Phone}
              label="Call us"
              title="Call us"
              items={PHONES}
              scheme="tel"
              testId="header-phone"
            />
          </div>
        </div>

        <button
          className="mobile-toggle"
          onClick={toggleMobileMenu}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          data-testid="mobile-menu-button"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </header>

      {/* FLOATING WHATSAPP */}
      <a
        className="whatsapp-float"
        href={waLink("Hello SAM Hydraulics, I would like to enquire about your forklift services.")}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with us on WhatsApp"
        data-testid="floating-whatsapp"
      >
        <WhatsAppIcon size={30} />
      </a>

      <main>
        {/* BANNER */}
        <Banner />

        <div className="info-strip" data-testid="info-strip">
          {INFO_STRIP.map((item) => (
            <span key={item} className="marquee-item">
              {item} <i className="marquee-dot" />
            </span>
          ))}
        </div>

        {/* ABOUT */}
        <section id="about" className="about-section section-pad" data-testid="about-section">
          <div className="section-intro">
            <p className="eyebrow"><span /> ABOUT SAM</p>
            <h2>Built around<br /><em>your uptime.</em></h2>
          </div>
          <div className="about-body">
            <p className="large-copy" data-testid="about-description">
              SHATEE AL MELOOK HEAVY EQUIPMENT is a Sharjah-based company with 10 years of
              experience specializing in forklift rentals, repairs, and heavy equipment
              maintenance. Supported by an oilfield-compliant workshop, skilled technicians,
              and original dealer spare parts, they provide affordable on-site service and
              maintenance tracking to maximize machine lifespan.
            </p>
            <a href="#contact" className="text-link" data-testid="about-contact-link">
              Learn more about us <ArrowRight size={14} />
            </a>
          </div>
          <div className="about-visual">
            <img src={PLACEHOLDER} alt="Workshop" />
            <span data-testid="about-image-label">WORKSHOP / 02</span>
          </div>
        </section>

        {/* SERVICES — bento */}
        <section id="services" className="dark-section section-pad" data-testid="services-section">
          <div>
            <div className="section-heading-row">
              <div>
                <p className="eyebrow light"><span /> WHAT WE DO</p>
                <h2>Support that works<br /><em>as hard as you do.</em></h2>
              </div>
              <p className="section-aside">
                From first inspection to final handover, our fictional service team keeps
                the details under control.
              </p>
            </div>
          </div>
          <div className="service-grid">
            {SERVICES.map(([num, title, desc]) => (
              <article className="service-card" key={num} data-testid={`service-card-${num}`}>
                <span className="card-number">{num}</span>
                <Wrench size={21} className="card-icon" />
                <h3>{title}</h3>
                <p>{desc}</p>
                <ArrowUpRight size={15} className="card-arrow" />
              </article>
            ))}
          </div>
        </section>

        {/* EQUIPMENT */}
        <section id="equipment" className="equipment-section section-pad" data-testid="equipment-section">
          <div>
            <div className="section-heading-row light-heading">
              <div>
                <p className="eyebrow"><span /> FEATURED EQUIPMENT</p>
                <h2>Ready for the<br /><em>heavy lifting.</em></h2>
              </div>
              <p className="section-aside">
                A fictional fleet of capable machines, selected to meet the pace and
                pressure of industrial work.
              </p>
            </div>
          </div>
          <div className="equipment-grid">
            {EQUIPMENT.map(([name, type, num], i) => (
              <article className="equipment-card" key={name} data-testid={`equipment-card-${i + 1}`}>
                <div className="equipment-image">
                  <img src={PLACEHOLDER} alt={name} />
                  <span>IMG / {num}</span>
                </div>
                <div className="equipment-card-copy">
                  <p>{type.toUpperCase()}</p>
                  <h3>{name}</h3>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* WHY CHOOSE US */}
        <section className="why-section section-pad" data-testid="why-section">
          <div className="why-heading">
            <p className="eyebrow"><span /> WHY SAM</p>
            <h2>The steady choice<br /><em>for busy teams.</em></h2>
          </div>
          <div className="reason-grid">
            {REASONS.map(([Icon, title, desc]) => (
              <div key={title} className="reason" data-testid={`reason-${title.toLowerCase().replaceAll(" ", "-")}`}>
                <Icon size={22} className="reason-icon" />
                <h3>{title}</h3>
                <p>{desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* NUMBERS */}
        <section className="numbers-section" data-testid="numbers-section">
          <div className="numbers-inner">
            {STATS.map(([value, label]) => (
              <div key={label} className="stat" data-testid={`stat-${label.toLowerCase().replaceAll(" ", "-")}`}>
                <strong>{value}</strong>
                <span>{label}</span>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section id="contact" className="cta-section section-pad" data-testid="contact-section">
          <div>
            <div className="cta-box">
              <div>
                <p className="eyebrow light"><span /> LET&apos;S GET TO WORK</p>
                <h2>Need reliable<br /><em>industrial support?</em></h2>
              </div>
              <button className="button-light" onClick={requestQuote} data-testid="cta-request-quote-button">
                Request a quote <ArrowUpRight size={15} />
              </button>
              <div className="cta-corner">SAM / 06</div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="footer" data-testid="site-footer">
        <div className="footer-top">
          <a className="brand footer-brand" href="#home" data-testid="footer-brand-link">
            <span className="brand-mark"><img src={LOGO} alt="SAM Hydraulics logo" /></span>
            <span className="brand-word"><strong>SAM</strong><small>HYDRAULICS</small></span>
          </a>
          <div className="footer-tagline">Reliable by design.<br /><em>Ready for the work.</em></div>
          <div className="socials">
            <a href="#contact" data-testid="footer-linkedin-link" aria-label="LinkedIn"><Linkedin size={13} /></a>
            <a href="#contact" data-testid="footer-instagram-link" aria-label="Instagram"><Instagram size={13} /></a>
            <a href="#contact" data-testid="footer-facebook-link" aria-label="Facebook"><Facebook size={13} /></a>
          </div>
        </div>
        <div className="footer-bottom">
          <span data-testid="footer-address">2931, Ind. Area No. 2, Sharjah, U.A.E.</span>
          <a href="tel:+97165618470" data-testid="footer-tel-one-link"><Phone size={11} /> +971 6 561 8470</a>
          <a href="tel:+97165333420" data-testid="footer-tel-two-link"><Phone size={11} /> +971 6 533 3420</a>
          <a href="https://wa.me/971507520181" target="_blank" rel="noreferrer" data-testid="footer-whatsapp-link">
            <MessageCircle size={11} /> WhatsApp: 050 7520181
          </a>
          <a href="mailto:samhydraulics22@gmail.com" data-testid="footer-email-one-link"><Mail size={11} /> samhydraulics22@gmail.com</a>
          <a href="mailto:samrentalshj@gmail.com" data-testid="footer-email-two-link"><Mail size={11} /> samrentalshj@gmail.com</a>
          <span>© 2025 SAM Hydraulics. Demo site.</span>
        </div>
      </footer>
    </div>
  );
}

export default App;
