import React, { useEffect, useRef, useState } from "react";

const CUISINES = [
  {
    id: "01",
    name: "Pakistani",
    tag: "Karahi. Biryani. Nihari. The real thing.",
    icon: "flame",
    photo: "https://images.unsplash.com/photo-1708782344071-c5382e27ef3e?w=500&auto=format&fit=crop&q=60",
  },
  {
    id: "02",
    name: "BBQ",
    tag: "Live seekh, boti and tikka stations, grilled to order.",
    icon: "skewer",
    photo: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=500&auto=format&fit=crop&q=60",
  },
  {
    id: "03",
    name: "Chinese",
    tag: "Wok-fired classics guests always go back for seconds on.",
    icon: "wok",
    photo: "https://images.unsplash.com/photo-1680405104108-a249b7c3ddf9?w=500&auto=format&fit=crop&q=60",
  },
  {
    id: "04",
    name: "Continental",
    tag: "Pastas, steaks and sides for the fusion-menu tables.",
    icon: "plate",
    photo: "https://images.unsplash.com/photo-1627042633145-b780d842ba45?w=500&auto=format&fit=crop&q=60",
  },
];

const PACKAGES = [
  {
    name: "Private",
    guests: "50 - 150 guests",
    blurb: "Birthdays, aqeeqahs, small family functions. One live station, full setup.",
    inclusions: [
      "One live cooking station",
      "Full buffet setup and service staff",
      "Standard table and cutlery arrangement",
      "Menu tasting session available on request",
    ],
  },
  {
    name: "Wedding",
    guests: "300 - 800 guests",
    blurb: "Marquee or open-air. Multiple live stations, decor, staff, sound.",
    featured: true,
    inclusions: [
      "2-3 live cooking stations",
      "Full stage and buffet decor",
      "Dedicated event staff and floor captains",
      "Sound system coordination on request",
      "Menu tasting with up to 2 revisions",
    ],
  },
  {
    name: "Corporate",
    guests: "100 - 5,000+ guests",
    blurb: "Launches, conferences, office iftars. Fast setup, clean presentation.",
    inclusions: [
      "Fast setup within venue timing windows",
      "Clean, professional plating and presentation",
      "Boxed meals or buffet, your choice",
      "Scales from 100 to 5,000+ guests",
    ],
  },
];

const MENU = [
  {
    cuisine: "Pakistani",
    items: ["Chicken / Mutton Karahi", "Beef Biryani", "Nihari", "Daal Makhni", "Seekh Kabab Roll"],
  },
  {
    cuisine: "BBQ",
    items: ["Chicken Malai Boti", "Beef Bihari Kabab", "Reshmi Kabab", "Chicken Tikka", "Mutton Chops"],
  },
  {
    cuisine: "Chinese",
    items: ["Chicken Manchurian", "Dynamite Prawns", "Chilli Chicken", "Vegetable Fried Rice", "Hot & Sour Soup"],
  },
  {
    cuisine: "Continental",
    items: ["Grilled Chicken Steak", "Alfredo Pasta", "Club Sandwich Platter", "Loaded Fries", "Garlic Bread"],
  },
];

const PRICING_TIERS = [
  {
    guests: "50 - 150",
    perHead: "From PKR 900 / head",
    note: "Private functions, 3 - 4 dishes",
    inclusions: ["3-4 dish menu", "Standard crockery and service", "Live station available as an add-on"],
  },
  {
    guests: "300 - 800",
    perHead: "From PKR 1,400 / head",
    note: "Weddings, live stations included",
    featured: true,
    inclusions: ["Full live station lineup", "Decor and staffing included", "Menu tasting session included"],
  },
  {
    guests: "1,000+",
    perHead: "Custom quote",
    note: "Corporate and large-scale events",
    inclusions: ["Dedicated event manager", "Custom menu and logistics plan", "Volume-based pricing"],
  },
];

const GALLERY = [
  { label: "Live BBQ station", cat: "Weddings", icon: "skewer", photo: "https://images.unsplash.com/photo-1614119068601-483274e9dcb7?w=500&auto=format&fit=crop&q=60" },
  { label: "Buffet setup", cat: "Corporate", icon: "briefcase", photo: "https://images.unsplash.com/photo-1508615263227-c5d58c1e5821?w=500&auto=format&fit=crop&q=60" },
  { label: "Chicken Dynamite plating", cat: "Starters", icon: "plate", photo: "https://images.unsplash.com/photo-1784902540622-10033f7047bc?w=500&auto=format&fit=crop&q=60" },
  { label: "Biryani service counter", cat: "Weddings", icon: "bowl", photo: "https://images.unsplash.com/photo-1697155406055-2db32d47ca07?w=500&auto=format&fit=crop&q=60" },
  { label: "Dessert table", cat: "Private events", icon: "cake", photo: "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=500&auto=format&fit=crop&q=60" },
  { label: "Marquee decor", cat: "Weddings", icon: "sparkle", photo: "https://plus.unsplash.com/premium_photo-1750349133024-a6608dc94719?w=500&auto=format&fit=crop&q=60" },
];

const REVIEWS = [
  {
    name: "A. Islam",
    quote: "Mr. Ali listened to every change we asked for and never once got irritated.",
    tag: "Son's celebration, Chicken Dynamite + Beef Biryani",
  },
  {
    name: "Nasreen K.",
    quote: "So beautiful. Everyone at the wedding kept asking who did the food.",
    tag: "Wedding, 400 guests",
  },
  {
    name: "Hamza R.",
    quote: "Good place, good food, showed up on time with everything set up before guests arrived.",
    tag: "Corporate event",
  },
  {
    name: "Sana W.",
    quote: "We changed the menu twice and they adjusted the quote both times without complaint.",
    tag: "Private function",
  },
];

function Icon({ name, size = 28 }) {
  const common = { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round", strokeLinejoin: "round" };
  switch (name) {
    case "flame":
      return (
        <svg {...common}>
          <path d="M12 2c1 3-2 4-2 7a4 4 0 108 0c0-1.5-1-2-1-2s1 4-2 4-2-2-2-3c0-2 1-3-1-6z" />
          <path d="M8 14a4 4 0 108 0c0 3-2 4-2 6a2 2 0 01-4 0c0-2 1-3 1-6z" />
        </svg>
      );
    case "skewer":
      return (
        <svg {...common}>
          <line x1="3" y1="21" x2="21" y2="3" />
          <circle cx="7" cy="17" r="2" />
          <circle cx="12" cy="12" r="2" />
          <circle cx="17" cy="7" r="2" />
        </svg>
      );
    case "wok":
      return (
        <svg {...common}>
          <path d="M2 12h20a8 6 0 01-20 0z" />
          <path d="M2 12s1-6 4-6M22 12s-1-6-4-6" />
        </svg>
      );
    case "plate":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
          <circle cx="12" cy="12" r="4" />
        </svg>
      );
    case "spark":
      return (
        <svg {...common}>
          <path d="M12 2v6M12 16v6M2 12h6M16 12h6M5 5l4 4M15 15l4 4M19 5l-4 4M9 15l-4 4" />
        </svg>
      );
    case "clock":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3 3" />
        </svg>
      );
    case "check":
      return (
        <svg {...common}>
          <path d="M4 12l5 5L20 6" />
        </svg>
      );
    case "whatsapp":
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor">
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.29-1.39a9.9 9.9 0 004.75 1.21h.01c5.46 0 9.9-4.45 9.9-9.91C21.96 6.45 17.5 2 12.04 2zm0 18.1h-.01a8.2 8.2 0 01-4.19-1.15l-.3-.18-3.14.82.84-3.06-.2-.31a8.2 8.2 0 01-1.26-4.4c0-4.53 3.69-8.22 8.27-8.22 2.21 0 4.28.86 5.84 2.42a8.17 8.17 0 012.42 5.82c0 4.53-3.7 8.26-8.27 8.26zm4.53-6.19c-.25-.12-1.47-.72-1.7-.81-.23-.08-.39-.12-.56.13-.16.24-.64.81-.78.97-.14.17-.29.19-.53.06-.25-.12-1.04-.38-1.99-1.22-.73-.66-1.23-1.46-1.37-1.71-.14-.24-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.15.16-.25.25-.42.08-.16.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.83-.2-.48-.41-.42-.56-.42-.14-.01-.31-.01-.47-.01-.16 0-.43.06-.66.31-.22.24-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.57.12.16 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.08.14-1.18-.06-.1-.22-.16-.47-.28z" />
        </svg>
      );
    case "phone":
      return (
        <svg {...common}>
          <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.13.96.36 1.9.68 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.91.32 1.85.55 2.81.68A2 2 0 0122 16.92z" />
        </svg>
      );
    case "insta":
      return (
        <svg {...common}>
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
        </svg>
      );
    case "fb":
      return (
        <svg {...common}>
          <path d="M15 3h-2a4 4 0 00-4 4v3H6v4h3v7h4v-7h3l1-4h-4V7a1 1 0 011-1h3z" />
        </svg>
      );
    case "cake":
      return (
        <svg {...common}>
          <path d="M4 21h16v-7a2 2 0 00-2-2H6a2 2 0 00-2 2v7z" />
          <path d="M4 17h16" />
          <path d="M9 12V8M9 8c-1 0-1.5-.6-1.5-1.4S8.2 5 9 4c.8 1 1.5 1.6 1.5 2.6S10 8 9 8z" />
          <path d="M15 12V9" />
        </svg>
      );
    case "sparkle":
      return (
        <svg {...common}>
          <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z" />
          <path d="M19 15l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7z" />
        </svg>
      );
    case "briefcase":
      return (
        <svg {...common}>
          <rect x="3" y="8" width="18" height="12" rx="2" />
          <path d="M8 8V6a2 2 0 012-2h4a2 2 0 012 2v2" />
          <path d="M3 13h18" />
        </svg>
      );
    case "bowl":
      return (
        <svg {...common}>
          <path d="M3 12h18a9 6 0 01-18 0z" />
          <path d="M8 12c0-3 1-5 1-7M16 12c0-3-1-5-1-7" />
        </svg>
      );
    default:
      return null;
  }
}

function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.unobserve(el);
        }
      },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

function Reveal({ children, delay = 0, className = "" }) {
  const [ref, visible] = useReveal();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(28px)",
        filter: visible ? "blur(0px)" : "blur(8px)",
        transition: `opacity 0.7s cubic-bezier(.16,.84,.44,1) ${delay}s, transform 0.7s cubic-bezier(.16,.84,.44,1) ${delay}s, filter 0.7s cubic-bezier(.16,.84,.44,1) ${delay}s`,
      }}
    >
      {children}
    </div>
  );
}

function CardArt({ icon, id, hueA = "#FF6B35", hueB = "#D62828", photo }) {
  if (photo) {
    return (
      <div className="fy-art">
        <img
          src={photo}
          alt=""
          loading="lazy"
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(180deg, rgba(23,15,11,0.15) 0%, rgba(23,15,11,0.55) 60%, rgba(10,6,4,0.92) 100%)",
          }}
        />
        <div className="fy-art-shine" />
      </div>
    );
  }
  return (
    <div className="fy-art">
      <svg width="100%" height="100%" preserveAspectRatio="xMidYMid slice" style={{ position: "absolute", inset: 0 }}>
        <defs>
          <radialGradient id={`g-${id}`} cx="28%" cy="18%" r="95%">
            <stop offset="0%" stopColor={hueA} stopOpacity="0.55" />
            <stop offset="55%" stopColor={hueB} stopOpacity="0.26" />
            <stop offset="100%" stopColor="#170F0B" stopOpacity="0.96" />
          </radialGradient>
          <pattern id={`dots-${id}`} width="16" height="16" patternUnits="userSpaceOnUse">
            <circle cx="1.4" cy="1.4" r="1.1" fill="rgba(255,255,255,0.09)" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#g-${id})`} />
        <rect width="100%" height="100%" fill={`url(#dots-${id})`} />
      </svg>
      <div className="fy-art-icon" style={{ color: "rgba(255,255,255,0.12)" }}>
        <Icon name={icon} size={130} />
      </div>
      <div className="fy-art-shine" />
    </div>
  );
}

function Modal({ open, onClose, title, subtitle, items = [] }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    if (open) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fy-modal-backdrop" onClick={onClose}>
      <div className="fy-modal" onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} className="fy-modal-close" aria-label="Close">
          ×
        </button>
        <div className="fy-display" style={{ fontSize: 28, marginBottom: 6 }}>
          {title}
        </div>
        {subtitle && (
          <div style={{ color: "#F2A93B", fontWeight: 700, fontSize: 13.5, marginBottom: 20 }}>{subtitle}</div>
        )}
        <ul style={{ listStyle: "none", padding: 0, margin: "0 0 26px", display: "flex", flexDirection: "column", gap: 12 }}>
          {items.map((it) => (
            <li key={it} style={{ display: "flex", alignItems: "flex-start", gap: 10, fontSize: 14, color: "#D8C7B4", lineHeight: 1.5 }}>
              <span style={{ color: "#FF6B35", marginTop: 2, flexShrink: 0 }}>
                <Icon name="check" size={15} />
              </span>
              {it}
            </li>
          ))}
        </ul>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <a
            href="https://wa.me/923343053031"
            className="fy-btn"
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              background: "linear-gradient(135deg, #FF6B35, #D62828)",
              color: "#170F0B",
              padding: "13px 22px",
              borderRadius: 30,
              fontWeight: 800,
              fontSize: 14,
              textDecoration: "none",
            }}
          >
            <Icon name="whatsapp" size={16} /> Get this quote
          </a>
        </div>
      </div>
    </div>
  );
}

function Ember({ style }) {
  return <span className="ember" style={style} />;
}

export default function FoodyaKarachi() {
  const [navOpen, setNavOpen] = useState(false);
  const [activeCuisine, setActiveCuisine] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);
  const [glow, setGlow] = useState({ x: 50, y: 50 });
  const [tilt, setTilt] = useState({});
  const [modal, setModal] = useState(null);
  const heroRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      setScrollPct(max > 0 ? (h.scrollTop / max) * 100 : 0);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleHeroMove = (e) => {
    const rect = heroRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setGlow({ x, y });
  };

  const handleCardTilt = (e, key) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt((t) => ({ ...t, [key]: `perspective(700px) rotateX(${(-y * 8).toFixed(2)}deg) rotateY(${(x * 8).toFixed(2)}deg) translateY(-6px)` }));
  };

  const resetTilt = (key) => setTilt((t) => ({ ...t, [key]: "perspective(700px) rotateX(0deg) rotateY(0deg)" }));

  const magnetic = (e) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * 0.28;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.28;
    el.style.transform = `translate(${x}px, ${y}px) scale(1.04)`;
  };
  const resetMagnetic = (e) => {
    e.currentTarget.style.transform = "";
  };

  const embers = Array.from({ length: 14 }).map((_, i) => ({
    left: `${(i * 137) % 100}%`,
    delay: `${(i * 0.7) % 8}s`,
    duration: `${6 + (i % 5)}s`,
    size: 3 + (i % 4),
  }));

  return (
    <div
      style={{
        fontFamily: "'Manrope', system-ui, sans-serif",
        background: "#170F0B",
        color: "#F7ECDD",
        minHeight: "100vh",
        overflowX: "hidden",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Anton&family=Manrope:wght@400;500;700;800&display=swap');
        .fy-display { font-family: 'Anton', sans-serif; letter-spacing: 0.01em; }
        .ember {
          position: absolute;
          bottom: -20px;
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: radial-gradient(circle, #FFB877 0%, #FF6B35 55%, transparent 80%);
          animation: rise linear infinite;
          opacity: 0.85;
        }
        @keyframes rise {
          0% { transform: translateY(0) translateX(0); opacity: 0; }
          10% { opacity: 0.9; }
          100% { transform: translateY(-620px) translateX(30px); opacity: 0; }
        }
        @keyframes flicker {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.75; }
        }
        .fy-underline {
          position: relative;
          display: inline-block;
        }
        .fy-underline::after {
          content: '';
          position: absolute;
          left: 0;
          bottom: -6px;
          height: 6px;
          width: 100%;
          background: linear-gradient(90deg, #FF6B35, #F2A93B, #D62828);
          background-size: 200% 100%;
          border-radius: 4px;
          animation: gradientShift 3s ease infinite;
          transform-origin: left;
        }
        @keyframes gradientShift {
          0% { background-position: 0% 50%; }
          100% { background-position: 200% 50%; }
        }
        .fy-card {
          transition: transform 0.35s cubic-bezier(.16,.84,.44,1), border-color 0.35s ease, box-shadow 0.35s ease;
        }
        .fy-card:hover {
          transform: translateY(-8px);
          border-color: #FF6B35;
          box-shadow: 0 20px 40px -20px rgba(255,107,53,0.45);
        }
        .fy-btn {
          transition: transform 0.25s ease, box-shadow 0.25s ease, background 0.25s ease;
        }
        .fy-btn:hover {
          transform: translateY(-2px) scale(1.02);
          box-shadow: 0 10px 30px -8px rgba(255,107,53,0.55);
        }
        .fy-btn:active { transform: scale(0.97); }
        .fy-marquee {
          display: flex;
          gap: 24px;
          animation: scrollX 38s linear infinite;
          width: max-content;
        }
        @keyframes scrollX {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .fy-cuisine-btn { transition: all 0.3s ease; }
        .fy-nav-link { position: relative; }
        .fy-nav-link::after {
          content: '';
          position: absolute;
          left: 0; bottom: -4px;
          width: 0%; height: 2px;
          background: #FF6B35;
          transition: width 0.3s ease;
        }
        .fy-nav-link:hover::after { width: 100%; }
        @media (max-width: 760px) {
          .fy-hide-mobile { display: none !important; }
          .fy-show-mobile { display: flex !important; }
        }
        @media (min-width: 761px) {
          .fy-show-mobile { display: none !important; }
        }
        .fy-mobile-menu {
          overflow: hidden;
          max-height: 0;
          transition: max-height 0.4s cubic-bezier(.16,.84,.44,1);
          background: rgba(23,15,11,0.98);
          backdrop-filter: blur(10px);
          border-bottom: 1px solid rgba(255,107,53,0.2);
        }
        .fy-mobile-menu.open { max-height: 420px; }
        .fy-mobile-link {
          display: block;
          padding: 16px 6%;
          color: #F7ECDD;
          text-decoration: none;
          font-weight: 700;
          font-size: 15px;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          border-bottom: 1px solid rgba(255,255,255,0.06);
        }
        .fy-hamburger {
          background: none;
          border: none;
          color: #F7ECDD;
          font-size: 24px;
          cursor: pointer;
          padding: 4px 8px;
          line-height: 1;
        }
        @media (max-width: 640px) {
          .fy-modal { padding: 26px 22px; }
          .fy-marquee { animation-duration: 26s; }
        }
        @media (max-width: 480px) {
          .ember { transform: scale(0.75); }
        }
        @media (max-width: 640px) {
          .fy-hero-cta { flex-direction: column; align-items: stretch; }
          .fy-hero-cta a { justify-content: center; }
          .fy-section { padding-top: 40px !important; padding-bottom: 40px !important; }
          .fy-grid-auto { grid-template-columns: repeat(2, 1fr) !important; gap: 12px !important; }
          .fy-shortcard { height: 150px !important; }
          .fy-heading { margin-bottom: 24px !important; }
        }
        html { scroll-behavior: smooth; }
        .fy-marquee:hover { animation-play-state: paused; }
        .fy-gallery-tile {
          transition: transform 0.4s cubic-bezier(.16,.84,.44,1);
          cursor: pointer;
        }
        .fy-gallery-tile:hover { transform: scale(1.04); }
        .fy-gallery-tile:hover .fy-gallery-overlay { opacity: 1; }
        .fy-gallery-overlay { transition: opacity 0.3s ease; }
        .fy-tier { transition: transform 0.35s cubic-bezier(.16,.84,.44,1), border-color 0.35s ease; cursor: pointer; }
        .fy-tier:hover { transform: translateY(-6px); border-color: #FF6B35; }
        .fy-art {
          position: absolute;
          inset: 0;
          overflow: hidden;
          border-radius: inherit;
          z-index: 0;
        }
        .fy-art-icon {
          position: absolute;
          right: -14px;
          bottom: -14px;
          transform: rotate(-10deg);
          transition: transform 0.5s cubic-bezier(.16,.84,.44,1);
        }
        .fy-card:hover .fy-art-icon, .fy-gallery-tile:hover .fy-art-icon {
          transform: rotate(-2deg) scale(1.08);
        }
        .fy-art-shine {
          position: absolute;
          top: 0;
          left: -60%;
          width: 35%;
          height: 100%;
          background: linear-gradient(115deg, transparent, rgba(255,255,255,0.16), transparent);
          transform: skewX(-20deg);
          transition: left 0.75s ease;
        }
        .fy-card:hover .fy-art-shine, .fy-gallery-tile:hover .fy-art-shine {
          left: 130%;
        }
        .fy-card-content { position: relative; z-index: 1; height: 100%; display: flex; flex-direction: column; justify-content: space-between; }
        .fy-modal-backdrop {
          position: fixed;
          inset: 0;
          z-index: 200;
          background: rgba(10,6,4,0.72);
          backdrop-filter: blur(8px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
          animation: fyFadeIn 0.25s ease;
        }
        .fy-modal {
          background: #1D140F;
          border: 1px solid rgba(255,107,53,0.35);
          border-radius: 20px;
          padding: 34px 30px;
          max-width: 440px;
          width: 100%;
          position: relative;
          animation: fyModalIn 0.4s cubic-bezier(.16,.84,.44,1);
          box-shadow: 0 30px 60px -20px rgba(0,0,0,0.65);
        }
        .fy-modal-close {
          position: absolute;
          top: 16px;
          right: 18px;
          background: none;
          border: none;
          color: #B8A896;
          font-size: 26px;
          cursor: pointer;
          line-height: 1;
          transition: color 0.2s ease, transform 0.2s ease;
        }
        .fy-modal-close:hover { color: #FF6B35; transform: rotate(90deg); }
        @keyframes fyFadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes fyModalIn {
          from { opacity: 0; transform: scale(0.92) translateY(18px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }
        .fy-scroll-bar {
          position: fixed;
          top: 0;
          left: 0;
          height: 3px;
          background: linear-gradient(90deg, #FF6B35, #F2A93B, #D62828);
          z-index: 300;
          transition: width 0.1s linear;
        }
        @media (prefers-reduced-motion: reduce) {
          .ember, .fy-marquee, .fy-underline::after { animation: none !important; }
        }
      `}</style>

      <div className="fy-scroll-bar" style={{ width: `${scrollPct}%` }} />

      {/* NAV */}
      <nav
        style={{
          position: "sticky",
          top: 0,
          zIndex: 50,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: scrolled ? "14px 6%" : "22px 6%",
          background: scrolled ? "rgba(23,15,11,0.92)" : "transparent",
          backdropFilter: scrolled ? "blur(10px)" : "none",
          borderBottom: scrolled ? "1px solid rgba(255,107,53,0.2)" : "1px solid transparent",
          transition: "all 0.35s ease",
        }}
      >
        <div className="fy-display" style={{ fontSize: 22, letterSpacing: 1 }}>
          FOODYA <span style={{ color: "#FF6B35" }}>KARACHI</span>
        </div>
        <div className="fy-hide-mobile" style={{ display: "flex", gap: 32, fontSize: 14, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1 }}>
          {["Cuisines", "Gallery", "Menu", "Packages", "Reviews", "Contact"].map((l) => (
            <a key={l} href={`#${l.toLowerCase()}`} className="fy-nav-link" style={{ color: "#F7ECDD", textDecoration: "none" }}>
              {l}
            </a>
          ))}
        </div>
        <a
          href="https://wa.me/923343053031"
          className="fy-btn fy-hide-mobile"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            background: "linear-gradient(135deg, #FF6B35, #D62828)",
            color: "#170F0B",
            padding: "10px 20px",
            borderRadius: 30,
            fontWeight: 800,
            fontSize: 13,
            textTransform: "uppercase",
            textDecoration: "none",
            letterSpacing: 0.5,
          }}
        >
          <Icon name="whatsapp" size={16} /> Book now
        </a>
        <button
          onClick={() => setNavOpen(!navOpen)}
          className="fy-show-mobile fy-hamburger"
          style={{ display: "none" }}
          aria-label="Toggle menu"
        >
          {navOpen ? "×" : "☰"}
        </button>
      </nav>

      <div className={`fy-mobile-menu fy-show-mobile ${navOpen ? "open" : ""}`} style={{ display: "none", flexDirection: "column" }}>
        {["Cuisines", "Gallery", "Menu", "Packages", "Reviews", "Contact"].map((l) => (
          <a key={l} href={`#${l.toLowerCase()}`} className="fy-mobile-link" onClick={() => setNavOpen(false)}>
            {l}
          </a>
        ))}
        <a
          href="https://wa.me/923343053031"
          onClick={() => setNavOpen(false)}
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 8,
            margin: 16,
            background: "linear-gradient(135deg, #FF6B35, #D62828)",
            color: "#170F0B",
            padding: "13px 20px",
            borderRadius: 30,
            fontWeight: 800,
            fontSize: 14,
            textTransform: "uppercase",
            textDecoration: "none",
            letterSpacing: 0.5,
          }}
        >
          <Icon name="whatsapp" size={16} /> Book now
        </a>
      </div>

      {/* HERO */}
      <header
        ref={heroRef}
        onMouseMove={handleHeroMove}
        className="fy-hero"
        style={{
          position: "relative",
          minHeight: "88vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "0 6%",
          overflow: "hidden",
          background: `radial-gradient(circle 500px at ${glow.x}% ${glow.y}%, rgba(255,107,53,0.18), transparent 70%), radial-gradient(ellipse 80% 60% at 50% 100%, rgba(214,40,40,0.35), transparent), radial-gradient(ellipse 60% 40% at 80% 0%, rgba(255,107,53,0.25), transparent)`,
          transition: "background 0.15s ease-out",
        }}
      >
        {embers.map((e, i) => (
          <Ember
            key={i}
            style={{
              left: e.left,
              width: e.size,
              height: e.size,
              animationDelay: e.delay,
              animationDuration: e.duration,
            }}
          />
        ))}
        <Reveal>
          <p style={{ color: "#F2A93B", fontWeight: 800, letterSpacing: 3, textTransform: "uppercase", fontSize: 13, marginBottom: 18 }}>
            Karachi's full-service caterer
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <h1 className="fy-display" style={{ fontSize: "clamp(38px, 7vw, 92px)", lineHeight: 1.02, margin: 0, maxWidth: 920 }}>
            THE CATERER THAT SHOWS UP{" "}
            <span className="fy-underline" style={{ color: "#FF6B35" }}>
              HUNGRY
            </span>{" "}
            TO IMPRESS
          </h1>
        </Reveal>
        <Reveal delay={0.22}>
          <p style={{ fontSize: 18, color: "#D8C7B4", maxWidth: 560, marginTop: 26, lineHeight: 1.6 }}>
            Pakistani, BBQ, Chinese and continental menus. Live stations, full setup, decor
            and staff, built around your event, not a fixed package.
          </p>
        </Reveal>
        <Reveal delay={0.34}>
          <div className="fy-hero-cta" style={{ display: "flex", gap: 16, marginTop: 36, flexWrap: "wrap" }}>
            <a
              href="https://wa.me/923343053031"
              className="fy-btn"
              onMouseMove={magnetic}
              onMouseLeave={resetMagnetic}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                background: "linear-gradient(135deg, #FF6B35, #D62828)",
                color: "#170F0B",
                padding: "16px 30px",
                borderRadius: 40,
                fontWeight: 800,
                textDecoration: "none",
                fontSize: 15,
              }}
            >
              <Icon name="whatsapp" size={18} /> WhatsApp us
            </a>
            <a
              href="tel:+923343053031"
              className="fy-btn"
              onMouseMove={magnetic}
              onMouseLeave={resetMagnetic}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                background: "transparent",
                border: "1.5px solid rgba(247,236,221,0.35)",
                color: "#F7ECDD",
                padding: "16px 30px",
                borderRadius: 40,
                fontWeight: 800,
                textDecoration: "none",
                fontSize: 15,
              }}
            >
              <Icon name="phone" size={17} /> Call to book
            </a>
          </div>
        </Reveal>
      </header>

      {/* FEATURE STRIP */}
      <section className="fy-section" style={{ padding: "50px 6%", borderTop: "1px solid rgba(255,255,255,0.06)", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
        <div className="fy-grid-auto" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 28 }}>
          {[
            { icon: "flame", title: "Live stations", body: "BBQ and wok stations cooked fresh in front of guests." },
            { icon: "clock", title: "On-time setup", body: "Full decor and buffet ready before the first guest arrives." },
            { icon: "check", title: "Menu tasting", body: "Taste and adjust the menu before you commit to it." },
            { icon: "spark", title: "Any event size", body: "50-guest private dinners to 5,000-guest corporate galas." },
          ].map((f, i) => (
            <Reveal delay={i * 0.08} key={f.title}>
              <div style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
                <div style={{ color: "#FF6B35", flexShrink: 0, animation: "flicker 2.4s ease-in-out infinite", animationDelay: `${i * 0.3}s` }}>
                  <Icon name={f.icon} size={26} />
                </div>
                <div>
                  <div style={{ fontWeight: 800, fontSize: 15, marginBottom: 4 }}>{f.title}</div>
                  <div style={{ fontSize: 13.5, color: "#B8A896", lineHeight: 1.5 }}>{f.body}</div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CUISINES */}
      <section id="cuisines" className="fy-section" style={{ padding: "110px 6% 90px" }}>
        <Reveal>
          <p style={{ color: "#F2A93B", fontWeight: 800, letterSpacing: 3, textTransform: "uppercase", fontSize: 13 }}>
            Pick your table's mood
          </p>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="fy-display fy-heading" style={{ fontSize: "clamp(30px, 5vw, 56px)", margin: "10px 0 50px" }}>
            FOUR MENUS. ZERO BORING BUFFETS.
          </h2>
        </Reveal>
        <div className="fy-grid-auto" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 24 }}>
          {CUISINES.map((c, i) => (
            <Reveal delay={i * 0.1} key={c.id}>
              <div
                className="fy-card fy-cuisine-btn fy-shortcard"
                onMouseEnter={() => setActiveCuisine(i)}
                onMouseMove={(e) => handleCardTilt(e, `cuisine-${i}`)}
                onMouseLeave={() => resetTilt(`cuisine-${i}`)}
                style={{
                  position: "relative",
                  border: activeCuisine === i ? "1px solid rgba(255,107,53,0.5)" : "1px solid rgba(255,255,255,0.1)",
                  borderRadius: 18,
                  padding: "30px 26px",
                  height: 220,
                  overflow: "hidden",
                  transform: tilt[`cuisine-${i}`],
                  background: "rgba(255,255,255,0.02)",
                }}
              >
                <CardArt icon={c.icon} id={`cuisine-${i}`} photo={c.photo} />
                <div className="fy-card-content">
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                    <span style={{ fontSize: 13, color: "#D8C7B4", fontWeight: 800 }}>{c.id}</span>
                    <div style={{ color: "#FFB877" }}>
                      <Icon name={c.icon} size={30} />
                    </div>
                  </div>
                  <div>
                    <div className="fy-display" style={{ fontSize: 24, marginBottom: 8 }}>
                      {c.name}
                    </div>
                    <div style={{ fontSize: 13.5, color: "#D8C7B4", lineHeight: 1.5 }}>{c.tag}</div>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* GALLERY */}
      <section id="gallery" className="fy-section" style={{ padding: "40px 6% 110px" }}>
        <Reveal>
          <p style={{ color: "#F2A93B", fontWeight: 800, letterSpacing: 3, textTransform: "uppercase", fontSize: 13 }}>
            From past events
          </p>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="fy-display fy-heading" style={{ fontSize: "clamp(30px, 5vw, 56px)", margin: "10px 0 50px" }}>
            THE SPREAD, IN ACTION
          </h2>
        </Reveal>
        <div className="fy-grid-auto" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 20 }}>
          {GALLERY.map((g, i) => (
            <Reveal delay={(i % 3) * 0.08} key={g.label}>
              <div
                className="fy-gallery-tile fy-shortcard"
                style={{
                  position: "relative",
                  height: 220,
                  borderRadius: 16,
                  overflow: "hidden",
                  border: "1px solid rgba(255,255,255,0.1)",
                }}
              >
                <CardArt icon={g.icon} id={`gallery-${i}`} hueA={i % 2 === 0 ? "#FF6B35" : "#F2A93B"} hueB="#D62828" photo={g.photo} />
                <div
                  className="fy-gallery-overlay"
                  style={{
                    position: "absolute",
                    inset: 0,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "flex-end",
                    padding: 18,
                    background: "linear-gradient(to top, rgba(10,6,4,0.9), transparent 60%)",
                    opacity: 0.9,
                    zIndex: 1,
                  }}
                >
                  <div style={{ fontSize: 11, color: "#F2A93B", fontWeight: 800, textTransform: "uppercase", letterSpacing: 1, marginBottom: 4 }}>
                    {g.cat}
                  </div>
                  <div style={{ fontWeight: 700, fontSize: 15 }}>{g.label}</div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* MENU + PRICING */}
      <section id="menu" className="fy-section" style={{ padding: "40px 6% 110px" }}>
        <Reveal>
          <p style={{ color: "#F2A93B", fontWeight: 800, letterSpacing: 3, textTransform: "uppercase", fontSize: 13 }}>
            Sample menu
          </p>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="fy-display fy-heading" style={{ fontSize: "clamp(30px, 5vw, 56px)", margin: "10px 0 50px" }}>
            WHAT'S ON THE BUFFET
          </h2>
        </Reveal>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 24, marginBottom: 70 }}>
          {MENU.map((m, i) => (
            <Reveal delay={i * 0.08} key={m.cuisine}>
              <div style={{ border: "1px solid rgba(255,255,255,0.1)", borderRadius: 16, padding: "24px 26px" }}>
                <div className="fy-display" style={{ fontSize: 19, color: "#FF6B35", marginBottom: 14 }}>
                  {m.cuisine}
                </div>
                <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 10 }}>
                  {m.items.map((it) => (
                    <li key={it} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13.5, color: "#D8C7B4" }}>
                      <span style={{ width: 5, height: 5, borderRadius: "50%", background: "#F2A93B", flexShrink: 0 }} />
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <p style={{ color: "#F2A93B", fontWeight: 800, letterSpacing: 3, textTransform: "uppercase", fontSize: 13 }}>
            Per-head pricing
          </p>
        </Reveal>
        <Reveal delay={0.08}>
          <h3 className="fy-display" style={{ fontSize: "clamp(24px, 4vw, 38px)", margin: "10px 0 40px" }}>
            ROUGH BUDGET, BEFORE THE REAL QUOTE
          </h3>
        </Reveal>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 24 }}>
          {PRICING_TIERS.map((t) => (
            <div
              key={t.guests}
              className="fy-tier"
              onClick={() => setModal({ title: t.perHead, subtitle: `${t.guests} guests · ${t.note}`, items: t.inclusions })}
              style={{
                border: t.featured ? "1.5px solid #FF6B35" : "1px solid rgba(255,255,255,0.1)",
                borderRadius: 16,
                padding: "22px 24px",
                background: t.featured ? "linear-gradient(160deg, rgba(255,107,53,0.14), transparent)" : "rgba(255,255,255,0.02)",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                <span style={{ fontSize: 12.5, color: "#8A7B6E", fontWeight: 700, textTransform: "uppercase", letterSpacing: 0.5 }}>
                  {t.guests} guests
                </span>
                <span style={{ fontSize: 12, color: "#FF6B35", fontWeight: 800, textTransform: "uppercase", letterSpacing: 0.5, whiteSpace: "nowrap" }}>
                  Details →
                </span>
              </div>
              <div className="fy-display" style={{ fontSize: 22, marginBottom: 6, lineHeight: 1.15 }}>{t.perHead}</div>
              <div style={{ fontSize: 13, color: "#B8A896" }}>{t.note}</div>
            </div>
          ))}
        </div>
      </section>

      {/* PACKAGES */}
      <section id="packages" className="fy-section" style={{ padding: "40px 6% 110px" }}>
        <Reveal>
          <p style={{ color: "#F2A93B", fontWeight: 800, letterSpacing: 3, textTransform: "uppercase", fontSize: 13 }}>
            Built around your guest count
          </p>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="fy-display fy-heading" style={{ fontSize: "clamp(30px, 5vw, 56px)", margin: "10px 0 50px" }}>
            CHOOSE YOUR EVENT
          </h2>
        </Reveal>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 24 }}>
          {PACKAGES.map((p, i) => (
            <Reveal delay={i * 0.1} key={p.name}>
              <div
                className="fy-card"
                onClick={() => setModal({ title: p.name, subtitle: p.guests, items: p.inclusions })}
                style={{
                  border: p.featured ? "1.5px solid #FF6B35" : "1px solid rgba(255,255,255,0.1)",
                  borderRadius: 18,
                  padding: "34px 28px",
                  position: "relative",
                  cursor: "pointer",
                  background: p.featured ? "linear-gradient(160deg, rgba(255,107,53,0.14), transparent)" : "rgba(255,255,255,0.02)",
                }}
              >
                {p.featured && (
                  <span
                    style={{
                      position: "absolute",
                      top: -12,
                      left: 28,
                      background: "#FF6B35",
                      color: "#170F0B",
                      fontSize: 11,
                      fontWeight: 800,
                      padding: "4px 12px",
                      borderRadius: 20,
                      textTransform: "uppercase",
                      letterSpacing: 0.5,
                    }}
                  >
                    Most booked
                  </span>
                )}
                <div className="fy-display" style={{ fontSize: 26 }}>{p.name}</div>
                <div style={{ color: "#F2A93B", fontWeight: 700, fontSize: 13.5, margin: "10px 0 16px" }}>{p.guests}</div>
                <p style={{ fontSize: 14, color: "#B8A896", lineHeight: 1.6, margin: 0 }}>{p.blurb}</p>
                <a
                  href="https://wa.me/923343053031"
                  onClick={(e) => e.stopPropagation()}
                  className="fy-btn"
                  style={{
                    marginTop: 24,
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                    color: "#FF6B35",
                    fontWeight: 800,
                    fontSize: 13.5,
                    textDecoration: "none",
                    textTransform: "uppercase",
                    letterSpacing: 0.5,
                  }}
                >
                  Get a quote →
                </a>
                <div style={{ marginTop: 10, fontSize: 12, color: "#6E6155" }}>Tap card for full details</div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* REVIEWS MARQUEE */}
      <section id="reviews" style={{ padding: "60px 0", borderTop: "1px solid rgba(255,255,255,0.06)", borderBottom: "1px solid rgba(255,255,255,0.06)", overflow: "hidden" }}>
        <Reveal className="fy-hide-mobile" delay={0}>
          <p style={{ textAlign: "center", color: "#F2A93B", fontWeight: 800, letterSpacing: 3, textTransform: "uppercase", fontSize: 13, marginBottom: 34, padding: "0 6%" }}>
            What guests actually say
          </p>
        </Reveal>
        <div className="fy-marquee">
          {[...REVIEWS, ...REVIEWS].map((r, i) => (
            <div
              key={i}
              style={{
                minWidth: 320,
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: 16,
                padding: "24px 26px",
                background: "rgba(255,255,255,0.02)",
              }}
            >
              <div style={{ color: "#FF6B35", fontSize: 30, fontFamily: "Georgia, serif", lineHeight: 0.4 }}>"</div>
              <p style={{ fontSize: 14.5, lineHeight: 1.6, margin: "10px 0 16px", color: "#F0E4D4" }}>{r.quote}</p>
              <div style={{ fontSize: 13, fontWeight: 800 }}>{r.name}</div>
              <div style={{ fontSize: 12, color: "#8A7B6E" }}>{r.tag}</div>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT / CTA */}
      <section id="contact" className="fy-section" style={{ padding: "110px 6%", textAlign: "center" }}>
        <Reveal>
          <p style={{ color: "#F2A93B", fontWeight: 800, letterSpacing: 3, textTransform: "uppercase", fontSize: 13 }}>
            Let's plan your event
          </p>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="fy-display" style={{ fontSize: "clamp(32px, 6vw, 64px)", margin: "14px auto 36px", maxWidth: 820 }}>
            TELL US THE DATE. WE'LL BRING THE FIRE.
          </h2>
        </Reveal>
        <Reveal delay={0.16}>
          <div className="fy-hero-cta" style={{ display: "flex", gap: 18, justifyContent: "center", flexWrap: "wrap" }}>
            <a
              href="https://wa.me/923343053031"
              className="fy-btn"
              onMouseMove={magnetic}
              onMouseLeave={resetMagnetic}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                background: "linear-gradient(135deg, #FF6B35, #D62828)",
                color: "#170F0B",
                padding: "18px 34px",
                borderRadius: 44,
                fontWeight: 800,
                textDecoration: "none",
                fontSize: 16,
              }}
            >
              <Icon name="whatsapp" size={20} /> Message on WhatsApp
            </a>
            <a
              href="tel:+923343053031"
              className="fy-btn"
              onMouseMove={magnetic}
              onMouseLeave={resetMagnetic}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                background: "transparent",
                border: "1.5px solid rgba(247,236,221,0.35)",
                color: "#F7ECDD",
                padding: "18px 34px",
                borderRadius: 44,
                fontWeight: 800,
                textDecoration: "none",
                fontSize: 16,
              }}
            >
              <Icon name="phone" size={19} /> +92 334 3053031
            </a>
          </div>
        </Reveal>
      </section>

      {/* FOOTER */}
      <footer style={{ padding: "36px 6%", borderTop: "1px solid rgba(255,255,255,0.08)", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 18 }}>
        <div className="fy-display" style={{ fontSize: 17 }}>
          FOODYA <span style={{ color: "#FF6B35" }}>KARACHI</span>
        </div>
        <div style={{ display: "flex", gap: 18, color: "#B8A896" }}>
          <a href="https://instagram.com/foodyakarachi" style={{ color: "inherit" }} aria-label="Instagram">
            <Icon name="insta" size={20} />
          </a>
          <a href="https://facebook.com/foodyakarachi" style={{ color: "inherit" }} aria-label="Facebook">
            <Icon name="fb" size={20} />
          </a>
        </div>
        <div style={{ fontSize: 12.5, color: "#6E6155" }}>© 2026 Foodya Karachi. All rights reserved.</div>
      </footer>

      <Modal
        open={!!modal}
        onClose={() => setModal(null)}
        title={modal?.title}
        subtitle={modal?.subtitle}
        items={modal?.items || []}
      />
    </div>
  );
}