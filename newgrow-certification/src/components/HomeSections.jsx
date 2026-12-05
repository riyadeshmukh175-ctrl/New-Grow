import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import "./HomeSections.css";
import ContactCTA from "./ContactCTA";

/* ------------------------------------------------------------------
   Company details — ek hi jagah
------------------------------------------------------------------ */
const COMPANY = {
  name: "NewGrow Certification",
  address:
    "Plot No. 95 Grishma Appt., Near TVS Indrayani Showroom, Suyog Nagar, Nagpur-440015",
  phones: [
    { label: "+91 9561147406", href: "tel:+919561147406" },
    { label: "+91 9373392462", href: "tel:+919373392462" },
    { label: "0712-3591527", href: "tel:07123591527" },
  ],
  email: "newgrow2018@gmail.com",
  website: "newgrow.in",
};

/* ------------------------------------------------------------------
   Images — apni photo public/images/ mein rakho aur path yahan likho.
   Jab tak path khali hai, placeholder dikhega.
   Example:  about: "/images/home-about.jpg"
------------------------------------------------------------------ */
const IMAGES = {
  about: "/images/about-certificate.jpg",
  vision: "/images/vision-deal.jpg",
  whyBackground: "",
};

const HIGHLIGHTS = [
  {
    title: "Best consulting",
    text: "Our consulting firm drives sustainable growth and lasting impact through expert insights and innovative strategies.",
    icon: (
      <>
        <rect x="3" y="7" width="18" height="13" rx="2" />
        <path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18" />
      </>
    ),
  },
  {
    title: "Happy clients",
    text: "We’re committed to building lasting relationships and achieving results that leave our clients truly satisfied.",
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M8 14s1.5 2 4 2 4-2 4-2M9 9.5h.01M15 9.5h.01" />
      </>
    ),
  },
  {
    title: "Experienced team",
    text: "Our skilled team brings extensive expertise and a strong record of success to each project, delivering high-quality results.",
    icon: (
      <>
        <circle cx="9" cy="8" r="3.5" />
        <path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14.2A6.5 6.5 0 0 1 21.5 20" />
      </>
    ),
  },
];

const STANDARDS = [
  { code: "ISO 9001:2015", name: "Quality Management System (QMS)" },
  { code: "ISO 14001", name: "Environmental Management System (EMS)" },
  {
    code: "OHSAS 18001 / 45001",
    name: "Occupational Health and Safety Management System",
  },
  { code: "ISO 22000", name: "Food Safety Management System (FSMS)" },
  { code: "HACCP", name: "Hazard Analysis & Critical Control Points" },
  { code: "ISO 20000-1", name: "IT Service Management (ITSM)" },
  { code: "ISO 22301", name: "Business Continuity Management System (BCMS)" },
  {
    code: "ISO/IEC 27001",
    name: "Information Security Management System (ISMS)",
  },
  { code: "ISO 50001", name: "Energy Management System" },
  {
    code: "ISO/TS 16949",
    name: "QMS Requirements for Automotive Production",
  },
  { code: "ISO 13485", name: "Medical Devices Quality Management System" },
  {
    code: "ISO 30000",
    name: "Ship and Marine Technology: Ship Recycling Management System",
  },
  { code: "ISO 22716 / GMP", name: "Good Manufacturing Practices" },
  { code: "CE Marking", name: "Certificate of Compliance" },
  { code: "BIFMA", name: "Level 1, 2, 3" },
  { code: "GreenGuard", name: "Certificate" },
  { code: "Organic", name: "Certificate" },
  { code: "ISI Marking", name: "Bureau of Indian Standards (BIS)" },
];

const REASONS = [
  {
    title: "Industry Knowledge",
    text: "Deep expertise across various fields and standards.",
    icon: (
      <>
        <circle cx="12" cy="12" r="3" />
        <path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9 7 7M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1" />
      </>
    ),
  },
  {
    title: "Qualified Auditors",
    text: "Professional, experienced, and dedicated to precision.",
    icon: (
      <>
        <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" />
        <path d="m9 12 2 2 4-4" />
      </>
    ),
  },
];

const VISION_MISSION = [
  {
    title: "Vision",
    text: "To assist organizations in achieving ISO certification through customized, sustainable solutions that foster excellence and growth.",
    icon: (
      <>
        <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
        <circle cx="12" cy="12" r="3" />
      </>
    ),
  },
  {
    title: "Mission",
    text: "To be a globally respected provider of ISO certification, known for our commitment to quality, integrity, and client success.",
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="5" />
        <circle cx="12" cy="12" r="1" />
      </>
    ),
  },
];

 export const INDUSTRIES = [
  "Electrical & Electronics",
  "Transport & Logistics",
  "Construction Industry",
  "Automotive Industry",
  "Public Sector",
  "Education Industry",
  "ISO for Railways",
  "Medical Devices",
  "Hotel & Leisure Service",
  "Food & Food Products",
  "Chemical Industry",
  "Telecommunication Industry",
  "Healthcare Industry",
  "Tourism Industry",
  "Pharmaceutical Industry",
  "IT Industry",
  "Manufacturing Industries",
  "Defence Industry",
];

/* ------------------------------------------------------------------
   Small helpers
------------------------------------------------------------------ */
const Icon = ({ children, size = 22, className = "hs-icon" }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    width={size}
    height={size}
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {children}
  </svg>
);

const Arrow = () => (
  <Icon size={18} className="hs-arrow">
    <path d="M4 12h16M14 6l6 6-6 6" />
  </Icon>
);

const Photo = ({ src, alt, className = "" }) =>
  src ? (
    <img src={src} alt={alt} className={`hs-photo ${className}`} />
  ) : (
    <div
      className={`hs-photo hs-photo--empty ${className}`}
      role="img"
      aria-label={alt}
    />
  );

// 0 se "to" tak ginti karta hai aur "to" par aakar ruk jaata hai.
// Section screen par aane par ek hi baar chalta hai.
function CountUp({ to, suffix = "", pad = 0, duration = 2500 }) {
  const ref = useRef(null);
  const [value, setValue] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduceMotion || !("IntersectionObserver" in window)) {
      setValue(to);
      return;
    }

    let frame;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now) => {
          const progress = Math.min((now - start) / duration, 1);
          setValue(Math.round(progress * to));
          if (progress < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [to, duration]);

  return (
    <span ref={ref}>
      {String(value).padStart(pad, "0")}
      {suffix}
    </span>
  );
}

/* ------------------------------------------------------------------
   Page sections
------------------------------------------------------------------ */
export default function HomeSections() {
  // Beech wala card shuru mein dark rehta hai; mouse jis par jaye wo dark ho jata hai
  const [active, setActive] = useState(1);

  return (
    <div className="hs">
      {/* 1. Highlight cards (hero ke upar thoda overlap) */}
      <section className="hs-highlights">
        <div className="container">
          <div className="row g-4" onMouseLeave={() => setActive(1)}>
            {HIGHLIGHTS.map((item, i) => (
              <div className="col-md-4" key={item.title}>
                <div
                  className={`hs-card hs-lift h-100${active === i ? " is-active" : ""
                    }`}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                >
                  <Icon size={56} className="hs-card__icon">
                    {item.icon}
                  </Icon>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                  <Link to="/about" className="hs-more">
                    Read More <Arrow />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. About company */}
      <section className="hs-section hs-about">
        <div className="container">
          <div className="hs-head text-center">
            <span className="hs-badge">About Company</span>
            <h2 className="hs-title">Standards We Certify</h2>
          </div>

          <div className="hs-about__text">
            <p>
              {COMPANY.name} is among the best and most reliable ISO
              certification bodies. The certification body was established
              with the objective of providing certification services to
              management systems.
            </p>
            <p>
              {COMPANY.name} provides ISO certification services for{" "}
              {STANDARDS.slice(0, -1)
                .map((s) => s.code)
                .join(", ")}
              , and {STANDARDS[STANDARDS.length - 1].code}.
            </p>
            <p>
              Our auditors have the knowledge and expertise to audit and
              maintain ISO compliance with your organization’s management
              system.
            </p>
          </div>

          <div className="text-center">
            <Link to="/about" className="hs-underlink">
              More About Company <Arrow />
            </Link>
          </div>

          {/* Image + stat + contact cards */}
          <div className="row g-4 hs-showcase">
            <div className="col-lg-6">
              <Photo
                src={IMAGES.about}
                alt="ISO certification documents being signed"
                className="hs-photo--tall"
              />
            </div>

            <div className="col-md-6 col-lg-3">
              <div className="hs-statcard hs-lift">
                <span className="hs-statcard__small">Happy clients with</span>
                <span className="hs-statcard__value">
                  <CountUp to={100} suffix="%" />
                </span>
                <Link to="/about" className="hs-more hs-more--light">
                  Satisfaction <Arrow />
                </Link>
              </div>
            </div>

            <div className="col-md-6 col-lg-3">
              <div className="hs-contactcard hs-lift">
                <span className="hs-contactcard__title">
                  Speak with our team
                </span>
                <Link to="/contact" className="hs-more">
                  Contact Us <Arrow />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Why choose us (dark) */}
      <section
        className="hs-why"
        style={
          IMAGES.whyBackground
            ? { backgroundImage: `url(${IMAGES.whyBackground})` }
            : undefined
        }
      >
        <div className="hs-why__overlay">
          <div className="container">
            <div className="row g-5 align-items-center">
              <div className="col-lg-7">
                <span className="hs-badge hs-badge--light">Why Choose Us</span>
                <h2 className="hs-title hs-title--light">
                  Reason for choosing us
                </h2>
                <p className="hs-why__lead">
                  To provide business planning and marketing services our being
                  able to do what we like best.
                </p>

                <div className="hs-reasons">
                  {REASONS.map((r) => (
                    <div className="hs-reason hs-lift" key={r.title}>
                      <span className="hs-reason__icon">
                        <Icon size={30}>{r.icon}</Icon>
                      </span>
                      <div>
                        <h3>{r.title}</h3>
                        <p>{r.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="col-lg-5">
                <div className="hs-rings">
                  <div className="hs-rings__core">
                    <span className="hs-rings__value">
                      <CountUp to={8} pad={2} duration={1600} />
                    </span>
                    <span className="hs-rings__label">Years</span>
                    <span className="hs-rings__label">of Experience</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Vision & Mission */}
      <section className="hs-section">
        <div className="container">
          <div className="row g-5 align-items-center">
            <div className="col-lg-6">
              <Photo
                src={IMAGES.vision}
                alt="Business handshake"
                className="hs-photo--tall"
              />
            </div>
            <div className="col-lg-6">
              <h2 className="hs-title">Our Vision &amp; Mission</h2>
              <div className="hs-vm-list">
                {VISION_MISSION.map((v) => (
                  <div className="hs-vm hs-lift" key={v.title}>
                    <span className="hs-vm__icon">
                      <Icon size={30}>{v.icon}</Icon>
                    </span>
                    <div>
                      <h3>{v.title}</h3>
                      <p>{v.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Industries */}
      <section className="hs-section hs-section--tint">
        <div className="container">
          <h2 className="hs-title">Industries We Served</h2>
          <div className="row g-4 hs-industries">
            {INDUSTRIES.map((name) => (
              <div className="col-md-6 col-lg-4" key={name}>
                <div className="hs-industry">
                  <Icon size={40} className="hs-industry__icon">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
                  </Icon>
                  <span className="hs-industry__name">{name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Contact */}
      <ContactCTA />
    </div>
  );
}