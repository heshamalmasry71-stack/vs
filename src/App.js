import React from 'react';
import { useState, useEffect, useRef, useCallback } from 'react';

const GOLD = '#C7A15A';
const BG = '#0D0D0D';
const WHITE = '#FFFFFF';
const GRAY = '#A0A0A0';
const DARK_GRAY = '#1A1A1A';
const BORDER = '#2A2A2A';

// ─── Utility ───────────────────────────────────────────────────────────────────
function useScrollReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setVisible(true);
      },
      { threshold: 0.15 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

function RevealDiv({ children, style, className, delay = 0 }) {
  const [ref, visible] = useScrollReveal();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(40px)',
        transition: `opacity 0.8s ease ${delay}s, transform 0.8s ease ${delay}s`,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

// ─── Global Styles ─────────────────────────────────────────────────────────────
const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=Manrope:wght@300;400;500;600;700;800&display=swap');
    * { margin: 0; padding: 0; box-sizing: border-box; }
    html { scroll-behavior: smooth; }
    body { background: ${BG}; color: ${WHITE}; font-family: 'Inter', sans-serif; overflow-x: hidden; }
    ::selection { background: ${GOLD}40; color: ${GOLD}; }
    ::-webkit-scrollbar { width: 3px; }
    ::-webkit-scrollbar-track { background: ${BG}; }
    ::-webkit-scrollbar-thumb { background: ${GOLD}; border-radius: 2px; }

    .nav-link {
      color: ${GRAY}; text-decoration: none; font-size: 13px; letter-spacing: 0.08em;
      text-transform: uppercase; font-family: 'Manrope', sans-serif; font-weight: 500;
      transition: color 0.3s ease; cursor: pointer;
    }
    .nav-link:hover { color: ${WHITE}; }
    .gold-text { color: ${GOLD}; }
    .btn-primary {
      display: inline-flex; align-items: center; gap: 8px;
      background: ${GOLD}; color: ${BG}; padding: 14px 32px;
      font-family: 'Manrope', sans-serif; font-weight: 600; font-size: 13px;
      letter-spacing: 0.1em; text-transform: uppercase; border: none; cursor: pointer;
      transition: all 0.3s ease; text-decoration: none;
    }
    .btn-primary:hover { background: #D4B470; transform: translateY(-1px); }
    .btn-outline {
      display: inline-flex; align-items: center; gap: 8px;
      background: transparent; color: ${WHITE}; padding: 13px 32px;
      font-family: 'Manrope', sans-serif; font-weight: 500; font-size: 13px;
      letter-spacing: 0.1em; text-transform: uppercase; border: 1px solid ${BORDER};
      cursor: pointer; transition: all 0.3s ease; text-decoration: none;
    }
    .btn-outline:hover { border-color: ${GOLD}; color: ${GOLD}; }
    .section-label {
      font-family: 'Manrope', sans-serif; font-size: 11px; font-weight: 600;
      letter-spacing: 0.25em; text-transform: uppercase; color: ${GOLD};
    }
    .display-title {
      font-family: 'Manrope', sans-serif; font-weight: 800;
      line-height: 1.05; letter-spacing: -0.02em; color: ${WHITE};
    }
    .glass {
      background: rgba(255,255,255,0.03); backdrop-filter: blur(20px);
      border: 1px solid rgba(255,255,255,0.06);
    }
    .service-card {
      background: ${DARK_GRAY}; border: 1px solid ${BORDER}; padding: 40px 32px;
      transition: all 0.4s ease; cursor: default; position: relative; overflow: hidden;
    }
    .service-card::before {
      content: ''; position: absolute; inset: 0;
      background: linear-gradient(135deg, ${GOLD}08 0%, transparent 60%);
      opacity: 0; transition: opacity 0.4s ease;
    }
    .service-card:hover { border-color: ${GOLD}40; transform: translateY(-4px); }
    .service-card:hover::before { opacity: 1; }
    .portfolio-item {
      position: relative; overflow: hidden; cursor: pointer;
    }
    .portfolio-item img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.6s ease; display: block; }
    .portfolio-item:hover img { transform: scale(1.05); }
    .portfolio-overlay {
      position: absolute; inset: 0; background: linear-gradient(to top, rgba(0,0,0,0.9) 0%, transparent 60%);
      opacity: 0; transition: opacity 0.4s ease; display: flex; flex-direction: column;
      justify-content: flex-end; padding: 24px;
    }
    .portfolio-item:hover .portfolio-overlay { opacity: 1; }
    .faq-item { border-bottom: 1px solid ${BORDER}; }
    .faq-question {
      display: flex; justify-content: space-between; align-items: center;
      padding: 24px 0; cursor: pointer; font-family: 'Manrope', sans-serif;
      font-weight: 500; font-size: 16px; color: ${WHITE}; transition: color 0.3s;
    }
    .faq-question:hover { color: ${GOLD}; }
    .faq-answer {
      overflow: hidden; transition: max-height 0.4s ease, opacity 0.4s ease;
      color: ${GRAY}; font-size: 15px; line-height: 1.8;
    }
    .testimonial-card {
      background: ${DARK_GRAY}; border: 1px solid ${BORDER}; padding: 40px;
      transition: border-color 0.3s ease;
    }
    .testimonial-card:hover { border-color: ${GOLD}40; }
    input, textarea, select {
      background: ${DARK_GRAY}; border: 1px solid ${BORDER}; color: ${WHITE};
      padding: 14px 18px; font-family: 'Inter', sans-serif; font-size: 14px;
      width: 100%; outline: none; transition: border-color 0.3s ease;
      appearance: none;
    }
    input:focus, textarea:focus, select:focus { border-color: ${GOLD}; }
    input::placeholder, textarea::placeholder { color: ${GRAY}; }
    select option { background: ${DARK_GRAY}; color: ${WHITE}; }
    label { font-size: 12px; font-family: 'Manrope', sans-serif; letter-spacing: 0.1em;
      text-transform: uppercase; color: ${GRAY}; display: block; margin-bottom: 8px; }
    .stat-number {
      font-family: 'Manrope', sans-serif; font-weight: 800; font-size: 52px;
      color: ${GOLD}; line-height: 1; letter-spacing: -0.03em;
    }
    .pricing-card {
      background: ${DARK_GRAY}; border: 1px solid ${BORDER}; padding: 48px 40px;
      transition: all 0.4s ease; position: relative;
    }
    .pricing-card.featured { border-color: ${GOLD}; background: #141414; }
    .pricing-card:hover { transform: translateY(-4px); }
    .step-number {
      width: 48px; height: 48px; border-radius: 50%; background: ${GOLD}15;
      border: 1px solid ${GOLD}40; display: flex; align-items: center; justify-content: center;
      font-family: 'Manrope', sans-serif; font-weight: 700; font-size: 14px; color: ${GOLD};
      flex-shrink: 0;
    }
    @keyframes fadeInUp { from { opacity:0; transform:translateY(30px); } to { opacity:1; transform:translateY(0); } }
    @keyframes fadeIn { from { opacity:0; } to { opacity:1; } }
    @keyframes pulse { 0%,100% { opacity:1; } 50% { opacity:0.5; } }
    @keyframes shimmer { 0% { transform: translateX(-100%); } 100% { transform: translateX(100%); } }
    .animate-fade-in { animation: fadeIn 1s ease forwards; }
    .animate-fade-up { animation: fadeInUp 1s ease forwards; }
    .whatsapp-float {
      position: fixed; bottom: 32px; right: 32px; z-index: 999;
      width: 56px; height: 56px; border-radius: 50%; background: #25D366;
      display: flex; align-items: center; justify-content: center;
      cursor: pointer; box-shadow: 0 8px 32px rgba(37,211,102,0.4);
      transition: all 0.3s ease; animation: fadeIn 1s ease 2s both;
    }
    .whatsapp-float:hover { transform: scale(1.1); }
    @media (max-width: 768px) {
      .display-title { font-size: clamp(36px, 8vw, 72px) !important; }
      .hero-btns { flex-direction: column; }
      .grid-2 { grid-template-columns: 1fr !important; }
      .grid-3 { grid-template-columns: 1fr !important; }
      .grid-4 { grid-template-columns: 1fr 1fr !important; }
      .nav-links-desktop { display: none !important; }
    }
  `}</style>
);

// ─── Navigation ────────────────────────────────────────────────────────────────
function Nav({ activeSection, onNav }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', h);
    return () => window.removeEventListener('scroll', h);
  }, []);
  const links = [
    'Services',
    'Portfolio',
    'About',
    'Spaces',
    'Pricing',
    'Contact',
  ];
  return (
    <nav
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        padding: '0 48px',
        height: '72px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        background: scrolled ? 'rgba(13,13,13,0.95)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? `1px solid ${BORDER}` : 'none',
        transition: 'all 0.4s ease',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          cursor: 'pointer',
        }}
        onClick={() => onNav('hero')}
      >
        <span
          style={{
            fontFamily: "'Manrope', sans-serif",
            fontWeight: 800,
            fontSize: 22,
            letterSpacing: '-0.02em',
            color: WHITE,
          }}
        >
          V<span style={{ color: GOLD }}>STUDIO</span>
        </span>
      </div>
      <div
        className="nav-links-desktop"
        style={{ display: 'flex', gap: 40, alignItems: 'center' }}
      >
        {links.map((l) => (
          <span
            key={l}
            className="nav-link"
            onClick={() => onNav(l.toLowerCase())}
          >
            {l}
          </span>
        ))}
        <button
          className="btn-primary"
          style={{ padding: '10px 24px', fontSize: 12 }}
          onClick={() => onNav('booking')}
        >
          Book Now
        </button>
      </div>
      <div
        style={{ display: 'none', cursor: 'pointer', padding: 8 }}
        className="nav-menu-btn"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <div
          style={{ width: 24, height: 2, background: WHITE, marginBottom: 5 }}
        />
        <div style={{ width: 16, height: 2, background: WHITE }} />
      </div>
    </nav>
  );
}

// ─── Hero ──────────────────────────────────────────────────────────────────────
function Hero({ onNav }) {
  return (
    <section
      id="hero"
      style={{
        minHeight: '100vh',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
      }}
    >
      {/* Cinematic BG */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 0,
          background: `radial-gradient(ellipse at 20% 50%, #1a1200 0%, ${BG} 50%),
                     radial-gradient(ellipse at 80% 20%, #0d0800 0%, transparent 60%)`,
        }}
      />
      {/* Grid overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 1,
          backgroundImage: `linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px),
                          linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px)`,
          backgroundSize: '80px 80px',
        }}
      />
      {/* Gold gradient orb */}
      <div
        style={{
          position: 'absolute',
          top: '20%',
          right: '10%',
          width: 600,
          height: 600,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${GOLD}12 0%, transparent 70%)`,
          zIndex: 1,
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          textAlign: 'center',
          padding: '0 24px',
          maxWidth: 1000,
        }}
      >
        <div
          style={{ marginBottom: 24, animation: 'fadeIn 1s ease 0.2s both' }}
        >
          <span className="section-label">Cairo's Premier Creative Studio</span>
        </div>
        <h1
          className="display-title"
          style={{
            fontSize: 'clamp(56px, 9vw, 112px)',
            marginBottom: 28,
            animation: 'fadeInUp 1s ease 0.4s both',
          }}
        >
          Create Without
          <br />
          <span style={{ color: GOLD }}>Limits.</span>
        </h1>
        <p
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 18,
            color: GRAY,
            maxWidth: 520,
            margin: '0 auto 48px',
            lineHeight: 1.7,
            animation: 'fadeInUp 1s ease 0.6s both',
          }}
        >
          A full-service creative studio built for storytellers, brands, and
          visionaries who demand the extraordinary.
        </p>
        <div
          className="hero-btns"
          style={{
            display: 'flex',
            gap: 16,
            justifyContent: 'center',
            flexWrap: 'wrap',
            animation: 'fadeInUp 1s ease 0.8s both',
          }}
        >
          <button className="btn-primary" onClick={() => onNav('booking')}>
            Book a Session
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </button>
          <button className="btn-outline" onClick={() => onNav('portfolio')}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 6.82v10.36c0 .79.87 1.27 1.54.84l8.14-5.18a1 1 0 000-1.69L9.54 5.98A.998.998 0 008 6.82z" />
            </svg>
            Watch Showreel
          </button>
        </div>
      </div>
      {/* Scroll indicator */}
      <div
        style={{
          position: 'absolute',
          bottom: 40,
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 8,
          animation: 'fadeIn 1s ease 1.5s both',
          zIndex: 2,
        }}
      >
        <span
          style={{
            fontSize: 11,
            letterSpacing: '0.2em',
            color: GRAY,
            textTransform: 'uppercase',
          }}
        >
          Scroll
        </span>
        <div
          style={{
            width: 1,
            height: 60,
            background: `linear-gradient(to bottom, ${GOLD}, transparent)`,
            animation: 'pulse 2s infinite',
          }}
        />
      </div>
    </section>
  );
}

// ─── Services ──────────────────────────────────────────────────────────────────
const SERVICES = [
  {
    icon: '📷',
    name: 'Photography',
    desc: 'Editorial, portrait, and product photography that tells your story with precision and artistry.',
  },
  {
    icon: '🎬',
    name: 'Videography',
    desc: 'Cinematic video production from concept to final cut — music videos, brand films, and documentaries.',
  },
  {
    icon: '🎙️',
    name: 'Podcast Studio',
    desc: 'Professional podcast recording with top-tier acoustics, 4K cameras, and full post-production.',
  },
  {
    icon: '🏢',
    name: 'Studio Rental',
    desc: 'Rent our fully-equipped spaces by the hour, half-day, or day for any creative project.',
  },
  {
    icon: '📺',
    name: 'Commercial Ads',
    desc: 'High-impact commercial productions for TV, digital, and social media campaigns.',
  },
  {
    icon: '📦',
    name: 'Product Photography',
    desc: 'Studio-grade product shots that convert — e-commerce, catalog, and hero imagery.',
  },
  {
    icon: '📱',
    name: 'Social Content',
    desc: 'Thumb-stopping content optimized for Instagram, TikTok, YouTube, and beyond.',
  },
  {
    icon: '🎉',
    name: 'Event Coverage',
    desc: 'Full-team coverage for corporate events, launches, conferences, and private occasions.',
  },
];

function Services() {
  return (
    <section id="services" style={{ padding: '120px 48px', background: BG }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <RevealDiv
          style={{
            marginBottom: 64,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            flexWrap: 'wrap',
            gap: 24,
          }}
        >
          <div>
            <div className="section-label" style={{ marginBottom: 16 }}>
              What We Do
            </div>
            <h2
              className="display-title"
              style={{ fontSize: 'clamp(36px, 5vw, 56px)' }}
            >
              Full-Spectrum
              <br />
              Creative Services
            </h2>
          </div>
          <p
            style={{
              color: GRAY,
              fontSize: 16,
              lineHeight: 1.7,
              maxWidth: 340,
            }}
          >
            Every tool. Every talent. Every vision — brought to life under one
            roof.
          </p>
        </RevealDiv>
        <div
          className="grid-4"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
            gap: 1,
            background: BORDER,
          }}
        >
          {SERVICES.map((s, i) => (
            <RevealDiv key={s.name} delay={i * 0.05} style={{ background: BG }}>
              <div className="service-card" style={{ height: '100%' }}>
                <div style={{ fontSize: 36, marginBottom: 24 }}>{s.icon}</div>
                <h3
                  style={{
                    fontFamily: "'Manrope', sans-serif",
                    fontWeight: 700,
                    fontSize: 18,
                    marginBottom: 12,
                    color: WHITE,
                  }}
                >
                  {s.name}
                </h3>
                <p style={{ color: GRAY, fontSize: 14, lineHeight: 1.7 }}>
                  {s.desc}
                </p>
                <div
                  style={{
                    marginTop: 24,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    color: GOLD,
                    fontSize: 13,
                    fontFamily: "'Manrope', sans-serif",
                    fontWeight: 500,
                  }}
                >
                  Learn more
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </RevealDiv>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Portfolio ─────────────────────────────────────────────────────────────────
const PORTFOLIO_ITEMS = [
  {
    id: 1,
    cat: 'Photography',
    title: 'Azure Fashion',
    size: 'tall',
    bg: 'linear-gradient(135deg, #1a0a2e, #0d1a3a)',
    emoji: '👗',
  },
  {
    id: 2,
    cat: 'Video',
    title: 'Brand Film — LUXE',
    size: 'wide',
    bg: 'linear-gradient(135deg, #0a1a0a, #1a2a0a)',
    emoji: '🎬',
  },
  {
    id: 3,
    cat: 'Commercial',
    title: 'TechX Product Ad',
    size: 'normal',
    bg: 'linear-gradient(135deg, #1a0a0a, #2a1a0a)',
    emoji: '📱',
  },
  {
    id: 4,
    cat: 'Photography',
    title: 'Minimal Architecture',
    size: 'normal',
    bg: 'linear-gradient(135deg, #0a0a1a, #1a0a2e)',
    emoji: '🏛️',
  },
  {
    id: 5,
    cat: 'Events',
    title: 'Summit 2024',
    size: 'tall',
    bg: 'linear-gradient(135deg, #1a1a0a, #2a2a0a)',
    emoji: '🎤',
  },
  {
    id: 6,
    cat: 'Podcast',
    title: 'The Creative Hour',
    size: 'wide',
    bg: 'linear-gradient(135deg, #0a1a1a, #0a2a2a)',
    emoji: '🎙️',
  },
  {
    id: 7,
    cat: 'Commercial',
    title: 'Nile Collection',
    size: 'normal',
    bg: 'linear-gradient(135deg, #200a0a, #0a0a20)',
    emoji: '✨',
  },
  {
    id: 8,
    cat: 'Photography',
    title: 'Desert Light',
    size: 'normal',
    bg: 'linear-gradient(135deg, #1a0f00, #0a0a0a)',
    emoji: '🏜️',
  },
];
const FILTERS = [
  'All',
  'Photography',
  'Video',
  'Podcast',
  'Commercial',
  'Events',
];

function Portfolio() {
  const [filter, setFilter] = useState('All');
  const [lightbox, setLightbox] = useState(null);
  const filtered =
    filter === 'All'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((i) => i.cat === filter);
  return (
    <section
      id="portfolio"
      style={{ padding: '120px 48px', background: '#080808' }}
    >
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <RevealDiv style={{ marginBottom: 56, textAlign: 'center' }}>
          <div className="section-label" style={{ marginBottom: 16 }}>
            Our Work
          </div>
          <h2
            className="display-title"
            style={{ fontSize: 'clamp(36px, 5vw, 56px)', marginBottom: 40 }}
          >
            Selected Projects
          </h2>
          <div
            style={{
              display: 'flex',
              gap: 4,
              justifyContent: 'center',
              flexWrap: 'wrap',
            }}
          >
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                style={{
                  background: filter === f ? GOLD : 'transparent',
                  color: filter === f ? BG : GRAY,
                  border: `1px solid ${filter === f ? GOLD : BORDER}`,
                  padding: '8px 20px',
                  cursor: 'pointer',
                  fontFamily: "'Manrope', sans-serif",
                  fontSize: 12,
                  fontWeight: 600,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  transition: 'all 0.3s ease',
                }}
              >
                {f}
              </button>
            ))}
          </div>
        </RevealDiv>
        {/* Masonry-style grid */}
        <div style={{ columns: '3 280px', gap: 12 }}>
          {filtered.map((item, i) => (
            <RevealDiv
              key={item.id}
              delay={i * 0.05}
              style={{ marginBottom: 12, breakInside: 'avoid' }}
            >
              <div
                className="portfolio-item"
                style={{
                  height:
                    item.size === 'tall'
                      ? 420
                      : item.size === 'wide'
                      ? 260
                      : 300,
                  background: item.bg,
                }}
                onClick={() => setLightbox(item)}
              >
                <div
                  style={{
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 80,
                    position: 'relative',
                  }}
                >
                  <span style={{ fontSize: 72, opacity: 0.6 }}>
                    {item.emoji}
                  </span>
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background:
                        'linear-gradient(135deg, transparent, rgba(0,0,0,0.2))',
                    }}
                  />
                </div>
                <div className="portfolio-overlay">
                  <span
                    style={{
                      fontSize: 11,
                      color: GOLD,
                      fontFamily: "'Manrope', sans-serif",
                      letterSpacing: '0.2em',
                      textTransform: 'uppercase',
                      marginBottom: 4,
                    }}
                  >
                    {item.cat}
                  </span>
                  <span
                    style={{
                      fontSize: 16,
                      fontFamily: "'Manrope', sans-serif",
                      fontWeight: 600,
                    }}
                  >
                    {item.title}
                  </span>
                </div>
              </div>
            </RevealDiv>
          ))}
        </div>
      </div>
      {/* Lightbox */}
      {lightbox && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 200,
            background: 'rgba(0,0,0,0.95)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            animation: 'fadeIn 0.3s ease',
          }}
          onClick={() => setLightbox(null)}
        >
          <div
            style={{
              maxWidth: 800,
              width: '90vw',
              background: DARK_GRAY,
              border: `1px solid ${BORDER}`,
              padding: 48,
              position: 'relative',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setLightbox(null)}
              style={{
                position: 'absolute',
                top: 16,
                right: 16,
                background: 'transparent',
                border: 'none',
                color: GRAY,
                cursor: 'pointer',
                fontSize: 24,
              }}
            >
              ✕
            </button>
            <div
              style={{
                height: 360,
                background: lightbox.bg,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 100,
                marginBottom: 32,
              }}
            >
              {lightbox.emoji}
            </div>
            <span
              className="section-label"
              style={{ marginBottom: 8, display: 'block' }}
            >
              {lightbox.cat}
            </span>
            <h3
              style={{
                fontFamily: "'Manrope', sans-serif",
                fontWeight: 700,
                fontSize: 28,
                marginBottom: 16,
              }}
            >
              {lightbox.title}
            </h3>
            <p style={{ color: GRAY, lineHeight: 1.7 }}>
              A cinematic production showcasing our team's mastery of light,
              composition, and storytelling. Delivered on time, on brief, and
              beyond expectations.
            </p>
            <div style={{ marginTop: 24, display: 'flex', gap: 12 }}>
              <button
                className="btn-primary"
                style={{ fontSize: 12, padding: '10px 24px' }}
              >
                View Full Project
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

// ─── About ─────────────────────────────────────────────────────────────────────
const STATS = [
  { value: '500+', label: 'Projects Delivered' },
  { value: '8+', label: 'Years of Excellence' },
  { value: '150+', label: 'Happy Clients' },
  { value: '12', label: 'Studio Spaces' },
];

function About() {
  return (
    <section id="about" style={{ padding: '120px 48px', background: BG }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div
          className="grid-2"
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 96,
            alignItems: 'center',
          }}
        >
          <RevealDiv>
            <div className="section-label" style={{ marginBottom: 24 }}>
              Our Story
            </div>
            <h2
              className="display-title"
              style={{ fontSize: 'clamp(36px, 4vw, 52px)', marginBottom: 32 }}
            >
              Where Vision
              <br />
              Becomes <span style={{ color: GOLD }}>Iconic</span>
            </h2>
            <p
              style={{
                color: GRAY,
                fontSize: 16,
                lineHeight: 1.8,
                marginBottom: 24,
              }}
            >
              Founded in Cairo, V Studio was born from a simple conviction: that
              world-class creative production should exist in the heart of the
              Arab world. We built the infrastructure, assembled the talent, and
              set the standard.
            </p>
            <p
              style={{
                color: GRAY,
                fontSize: 16,
                lineHeight: 1.8,
                marginBottom: 40,
              }}
            >
              Today, we are Egypt's most sought-after creative studio — home to
              photographers, directors, podcasters, and brands who refuse to
              settle for ordinary.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
              {[
                { year: '2016', event: 'Studio Founded in Cairo' },
                { year: '2018', event: 'Expanded to 4 Studio Rooms' },
                { year: '2020', event: 'Launched Podcast Division' },
                { year: '2022', event: 'Opened Commercial Production Wing' },
                { year: '2024', event: '500+ Projects Milestone' },
              ].map((item, i) => (
                <div
                  key={i}
                  style={{
                    display: 'flex',
                    gap: 24,
                    padding: '16px 0',
                    borderBottom: `1px solid ${BORDER}`,
                  }}
                >
                  <span
                    style={{
                      color: GOLD,
                      fontFamily: "'Manrope', sans-serif",
                      fontWeight: 700,
                      fontSize: 13,
                      minWidth: 40,
                    }}
                  >
                    {item.year}
                  </span>
                  <span style={{ color: GRAY, fontSize: 15 }}>
                    {item.event}
                  </span>
                </div>
              ))}
            </div>
          </RevealDiv>
          <div>
            <RevealDiv
              delay={0.2}
              style={{
                marginBottom: 1,
                background: '#111',
                aspectRatio: '4/3',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 100,
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(135deg, #1a0d00, #0d1a00)',
                }}
              />
              <span style={{ position: 'relative', zIndex: 1 }}>🏛️</span>
              <div
                style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  right: 0,
                  padding: 24,
                  background:
                    'linear-gradient(to top, rgba(0,0,0,0.9), transparent)',
                }}
              >
                <p
                  style={{
                    fontFamily: "'Manrope', sans-serif",
                    fontWeight: 600,
                    color: WHITE,
                    fontSize: 14,
                  }}
                >
                  V Studio — Main Hall
                </p>
              </div>
            </RevealDiv>
            <RevealDiv
              delay={0.3}
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: 1,
              }}
            >
              {STATS.map((s, i) => (
                <div
                  key={i}
                  style={{
                    background: i % 2 === 0 ? DARK_GRAY : '#111',
                    padding: 32,
                    border: `1px solid ${BORDER}`,
                  }}
                >
                  <div className="stat-number" style={{ fontSize: 40 }}>
                    {s.value}
                  </div>
                  <div
                    style={{
                      color: GRAY,
                      fontSize: 13,
                      marginTop: 8,
                      fontFamily: "'Manrope', sans-serif",
                    }}
                  >
                    {s.label}
                  </div>
                </div>
              ))}
            </RevealDiv>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Studio Spaces ─────────────────────────────────────────────────────────────
const SPACES = [
  {
    name: 'The Black Box',
    desc: 'Infinite black cyc wall for dramatic product and fashion shoots.',
    price: 150,
    capacity: 8,
    emoji: '⬛',
    bg: 'linear-gradient(135deg, #0a0a0a, #1a0a1a)',
    equipment: [
      '4 Profoto D2 Monolights',
      'V-Flat Boards',
      'Grip Equipment',
      'Full Backdrop System',
    ],
  },
  {
    name: 'Podcast Suite A',
    desc: 'Acoustically treated room for professional podcast and interview recording.',
    price: 120,
    capacity: 4,
    emoji: '🎙️',
    bg: 'linear-gradient(135deg, #0a1a0a, #0a0a1a)',
    equipment: [
      'Shure SM7B Microphones',
      'RODECaster Pro II',
      '4K Camera Setup',
      'LED Ring Lights',
    ],
  },
  {
    name: 'Daylight Studio',
    desc: 'North-facing natural light studio with motorized blackout blinds.',
    price: 200,
    capacity: 12,
    emoji: '☀️',
    bg: 'linear-gradient(135deg, #1a1500, #0a0a0a)',
    equipment: [
      'HMI Daylight Fixtures',
      'Large Format Diffusion',
      'Reflector Set',
      'Shooting Tables',
    ],
  },
  {
    name: 'Production Suite',
    desc: "Full production control room with director's booth and green screen.",
    price: 350,
    capacity: 20,
    emoji: '🎬',
    bg: 'linear-gradient(135deg, #1a0000, #0a0a1a)',
    equipment: [
      'Blackmagic ATEM',
      'Green Screen 8m×5m',
      'Teleprompter',
      "Director's Monitor Wall",
    ],
  },
];

function Spaces({ onBook }) {
  return (
    <section
      id="spaces"
      style={{ padding: '120px 48px', background: '#060606' }}
    >
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <RevealDiv style={{ textAlign: 'center', marginBottom: 72 }}>
          <div className="section-label" style={{ marginBottom: 16 }}>
            The Spaces
          </div>
          <h2
            className="display-title"
            style={{ fontSize: 'clamp(36px, 5vw, 56px)' }}
          >
            Built for Every Vision
          </h2>
        </RevealDiv>
        <div
          className="grid-2"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(520px, 1fr))',
            gap: 24,
          }}
        >
          {SPACES.map((space, i) => (
            <RevealDiv key={space.name} delay={i * 0.1}>
              <div
                style={{
                  background: DARK_GRAY,
                  border: `1px solid ${BORDER}`,
                  overflow: 'hidden',
                  transition: 'border-color 0.3s ease',
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.borderColor = GOLD + '60')
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.borderColor = BORDER)
                }
              >
                <div
                  style={{
                    height: 220,
                    background: space.bg,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 80,
                    position: 'relative',
                  }}
                >
                  <span style={{ opacity: 0.7 }}>{space.emoji}</span>
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background:
                        'linear-gradient(135deg, rgba(255,255,255,0.02), transparent)',
                    }}
                  />
                </div>
                <div style={{ padding: 36 }}>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'flex-start',
                      marginBottom: 12,
                    }}
                  >
                    <h3
                      style={{
                        fontFamily: "'Manrope', sans-serif",
                        fontWeight: 700,
                        fontSize: 22,
                      }}
                    >
                      {space.name}
                    </h3>
                    <div style={{ textAlign: 'right' }}>
                      <div
                        style={{
                          color: GOLD,
                          fontFamily: "'Manrope', sans-serif",
                          fontWeight: 700,
                          fontSize: 22,
                        }}
                      >
                        ${space.price}
                      </div>
                      <div style={{ color: GRAY, fontSize: 12 }}>/ hour</div>
                    </div>
                  </div>
                  <p
                    style={{
                      color: GRAY,
                      fontSize: 14,
                      lineHeight: 1.7,
                      marginBottom: 20,
                    }}
                  >
                    {space.desc}
                  </p>
                  <div style={{ display: 'flex', gap: 24, marginBottom: 20 }}>
                    <div style={{ display: 'flex', align: 'center', gap: 6 }}>
                      <span style={{ color: GRAY, fontSize: 13 }}>
                        👥 Up to {space.capacity} people
                      </span>
                    </div>
                  </div>
                  <div style={{ marginBottom: 24 }}>
                    <div
                      style={{
                        fontSize: 11,
                        color: GOLD,
                        fontFamily: "'Manrope', sans-serif",
                        letterSpacing: '0.15em',
                        textTransform: 'uppercase',
                        marginBottom: 10,
                      }}
                    >
                      Included Equipment
                    </div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                      {space.equipment.map((eq) => (
                        <span
                          key={eq}
                          style={{
                            background: '#222',
                            border: `1px solid ${BORDER}`,
                            color: GRAY,
                            fontSize: 11,
                            padding: '4px 10px',
                            fontFamily: "'Manrope', sans-serif",
                          }}
                        >
                          {eq}
                        </span>
                      ))}
                    </div>
                  </div>
                  <button
                    className="btn-primary"
                    style={{
                      width: '100%',
                      justifyContent: 'center',
                      fontSize: 12,
                    }}
                    onClick={() => onBook(space)}
                  >
                    Book This Space
                  </button>
                </div>
              </div>
            </RevealDiv>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Pricing ───────────────────────────────────────────────────────────────────
const PACKAGES = [
  {
    name: 'Hourly',
    price: 150,
    unit: '/ hour',
    featured: false,
    features: [
      'Any single studio',
      'Basic lighting setup',
      '1 assistant',
      'Digital files delivery',
    ],
  },
  {
    name: 'Half Day',
    price: 550,
    unit: '4 hours',
    featured: true,
    features: [
      'Studio of your choice',
      'Full lighting & grip',
      '2 assistants',
      'Color grading included',
      'Same-day previews',
      'Online gallery',
    ],
  },
  {
    name: 'Full Day',
    price: 950,
    unit: '8 hours',
    featured: false,
    features: [
      'Multi-studio access',
      'Complete equipment',
      'Dedicated crew',
      'Full post-production',
      'Rush delivery option',
    ],
  },
  {
    name: 'Custom',
    price: null,
    unit: 'Get a quote',
    featured: false,
    features: [
      'Tailored to your needs',
      'Multi-day shoots',
      'Brand partnerships',
      'Commercial campaigns',
      'Dedicated producer',
    ],
  },
];

function Pricing({ onBook }) {
  return (
    <section id="pricing" style={{ padding: '120px 48px', background: BG }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <RevealDiv style={{ textAlign: 'center', marginBottom: 72 }}>
          <div className="section-label" style={{ marginBottom: 16 }}>
            Simple Pricing
          </div>
          <h2
            className="display-title"
            style={{ fontSize: 'clamp(36px, 5vw, 56px)' }}
          >
            Transparent, Fair, Flexible
          </h2>
        </RevealDiv>
        <div
          className="grid-4"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
            gap: 1,
            background: BORDER,
          }}
        >
          {PACKAGES.map((pkg, i) => (
            <RevealDiv
              key={pkg.name}
              delay={i * 0.1}
              style={{ background: BG }}
            >
              <div
                className={`pricing-card ${pkg.featured ? 'featured' : ''}`}
                style={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                {pkg.featured && (
                  <div
                    style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      right: 0,
                      background: GOLD,
                      color: BG,
                      textAlign: 'center',
                      padding: '6px',
                      fontSize: 11,
                      fontFamily: "'Manrope', sans-serif",
                      fontWeight: 700,
                      letterSpacing: '0.15em',
                      textTransform: 'uppercase',
                    }}
                  >
                    Most Popular
                  </div>
                )}
                <div style={{ paddingTop: pkg.featured ? 24 : 0, flex: 1 }}>
                  <div
                    style={{
                      color: GRAY,
                      fontSize: 12,
                      fontFamily: "'Manrope', sans-serif",
                      letterSpacing: '0.15em',
                      textTransform: 'uppercase',
                      marginBottom: 16,
                    }}
                  >
                    {pkg.name}
                  </div>
                  <div style={{ marginBottom: 32 }}>
                    {pkg.price ? (
                      <>
                        <span
                          style={{
                            color: WHITE,
                            fontFamily: "'Manrope', sans-serif",
                            fontWeight: 800,
                            fontSize: 48,
                          }}
                        >
                          ${pkg.price}
                        </span>
                        <span
                          style={{ color: GRAY, fontSize: 14, marginLeft: 4 }}
                        >
                          {pkg.unit}
                        </span>
                      </>
                    ) : (
                      <span
                        style={{
                          color: GOLD,
                          fontFamily: "'Manrope', sans-serif",
                          fontWeight: 700,
                          fontSize: 24,
                        }}
                      >
                        Custom Quote
                      </span>
                    )}
                  </div>
                  <div
                    style={{
                      borderTop: `1px solid ${BORDER}`,
                      paddingTop: 24,
                      marginBottom: 32,
                    }}
                  >
                    {pkg.features.map((f) => (
                      <div
                        key={f}
                        style={{
                          display: 'flex',
                          gap: 10,
                          alignItems: 'flex-start',
                          marginBottom: 12,
                        }}
                      >
                        <span
                          style={{ color: GOLD, fontSize: 14, marginTop: 1 }}
                        >
                          ✓
                        </span>
                        <span
                          style={{ color: GRAY, fontSize: 14, lineHeight: 1.5 }}
                        >
                          {f}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
                <button
                  className={pkg.featured ? 'btn-primary' : 'btn-outline'}
                  style={{
                    width: '100%',
                    justifyContent: 'center',
                    fontSize: 12,
                  }}
                  onClick={() => onBook(null, pkg)}
                >
                  {pkg.price ? 'Book Now' : 'Get Quote'}
                </button>
              </div>
            </RevealDiv>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Testimonials ──────────────────────────────────────────────────────────────
const TESTIMONIALS = [
  {
    name: 'Sara Al-Rashidi',
    role: 'Creative Director, Vogue Arabia',
    quote:
      "V Studio redefined what I thought was possible in Cairo. The production value rivals anything we've shot in New York or Paris.",
    rating: 5,
  },
  {
    name: 'Khaled Mansour',
    role: 'Founder, KM Brands',
    quote:
      "We've shot three commercial campaigns here. Every time, the team delivers beyond the brief. Exceptional attention to detail.",
    rating: 5,
  },
  {
    name: 'Nadia Farouk',
    role: 'Podcast Host — The Cairo Cast',
    quote:
      "Our podcast went from 10K to 200K listeners after moving production to V Studio's podcast suite. The quality speaks for itself.",
    rating: 5,
  },
  {
    name: 'Omar Tawfik',
    role: 'CEO, Delta Ventures',
    quote:
      'For our company rebrand, we needed a studio partner we could trust completely. V Studio was that partner — and then some.',
    rating: 5,
  },
];

function Testimonials() {
  return (
    <section style={{ padding: '120px 48px', background: '#060606' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <RevealDiv style={{ textAlign: 'center', marginBottom: 72 }}>
          <div className="section-label" style={{ marginBottom: 16 }}>
            Client Words
          </div>
          <h2
            className="display-title"
            style={{ fontSize: 'clamp(36px, 5vw, 56px)' }}
          >
            What They Say
          </h2>
        </RevealDiv>
        <div
          className="grid-2"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(480px, 1fr))',
            gap: 24,
          }}
        >
          {TESTIMONIALS.map((t, i) => (
            <RevealDiv key={t.name} delay={i * 0.1}>
              <div className="testimonial-card">
                <div style={{ display: 'flex', gap: 4, marginBottom: 24 }}>
                  {[...Array(t.rating)].map((_, j) => (
                    <span key={j} style={{ color: GOLD, fontSize: 14 }}>
                      ★
                    </span>
                  ))}
                </div>
                <p
                  style={{
                    color: WHITE,
                    fontSize: 17,
                    lineHeight: 1.7,
                    fontStyle: 'italic',
                    marginBottom: 32,
                    fontFamily: "'Manrope', sans-serif",
                  }}
                >
                  "{t.quote}"
                </p>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 16,
                    borderTop: `1px solid ${BORDER}`,
                    paddingTop: 24,
                  }}
                >
                  <div
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: '50%',
                      background: `${GOLD}20`,
                      border: `1px solid ${GOLD}40`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: GOLD,
                      fontFamily: "'Manrope', sans-serif",
                      fontWeight: 700,
                      fontSize: 16,
                    }}
                  >
                    {t.name[0]}
                  </div>
                  <div>
                    <div
                      style={{
                        fontFamily: "'Manrope', sans-serif",
                        fontWeight: 600,
                        fontSize: 15,
                        color: WHITE,
                      }}
                    >
                      {t.name}
                    </div>
                    <div style={{ color: GRAY, fontSize: 13 }}>{t.role}</div>
                  </div>
                </div>
              </div>
            </RevealDiv>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── FAQ ───────────────────────────────────────────────────────────────────────
const FAQS = [
  {
    q: "What's included in every booking?",
    a: 'All bookings include studio access, basic lighting setup, free parking, and a studio assistant. Additional equipment, crew, and post-production services can be added to any package.',
  },
  {
    q: 'How far in advance should I book?',
    a: 'We recommend booking at least 5–7 days in advance for standard sessions. For large-scale commercial productions or weekend bookings, 2–3 weeks is preferred to guarantee your preferred studio and time slot.',
  },
  {
    q: 'Do you provide photography and videography crew?',
    a: 'Yes — we have an in-house roster of world-class photographers, cinematographers, directors, and editors available to hire per project. Or bring your own crew to our spaces.',
  },
  {
    q: 'What is your cancellation policy?',
    a: "Cancellations made 48+ hours before a session receive a full refund. Cancellations within 48 hours forfeit the deposit. We offer one free reschedule per booking with 24 hours' notice.",
  },
  {
    q: 'Can I visit the studio before booking?',
    a: 'Absolutely. We offer complimentary 30-minute studio tours Monday through Saturday by appointment. Contact us to schedule yours.',
  },
  {
    q: 'Do you offer corporate and long-term packages?',
    a: 'Yes — we offer custom monthly retainer packages and corporate rates for companies that shoot regularly. These include priority booking, dedicated account management, and significant discounts.',
  },
];

function FAQ() {
  const [open, setOpen] = useState(null);
  return (
    <section id="faq" style={{ padding: '120px 48px', background: BG }}>
      <div style={{ maxWidth: 800, margin: '0 auto' }}>
        <RevealDiv style={{ textAlign: 'center', marginBottom: 64 }}>
          <div className="section-label" style={{ marginBottom: 16 }}>
            FAQ
          </div>
          <h2
            className="display-title"
            style={{ fontSize: 'clamp(36px, 5vw, 52px)' }}
          >
            Questions Answered
          </h2>
        </RevealDiv>
        {FAQS.map((faq, i) => (
          <RevealDiv key={i} delay={i * 0.05}>
            <div className="faq-item">
              <div
                className="faq-question"
                onClick={() => setOpen(open === i ? null : i)}
              >
                <span>{faq.q}</span>
                <span
                  style={{
                    color: GOLD,
                    fontSize: 20,
                    transition: 'transform 0.3s',
                    transform: open === i ? 'rotate(45deg)' : 'none',
                    display: 'inline-block',
                  }}
                >
                  +
                </span>
              </div>
              <div
                className="faq-answer"
                style={{
                  maxHeight: open === i ? '200px' : 0,
                  opacity: open === i ? 1 : 0,
                  paddingBottom: open === i ? 24 : 0,
                }}
              >
                {faq.a}
              </div>
            </div>
          </RevealDiv>
        ))}
      </div>
    </section>
  );
}

// ─── Contact ───────────────────────────────────────────────────────────────────
function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [sent, setSent] = useState(false);
  const handleSubmit = () => {
    if (form.name && form.email && form.message) setSent(true);
  };
  return (
    <section
      id="contact"
      style={{ padding: '120px 48px', background: '#060606' }}
    >
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div
          className="grid-2"
          style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: 96 }}
        >
          <RevealDiv>
            <div className="section-label" style={{ marginBottom: 24 }}>
              Get in Touch
            </div>
            <h2
              className="display-title"
              style={{ fontSize: 'clamp(32px, 4vw, 48px)', marginBottom: 32 }}
            >
              Let's Create Something{' '}
              <span style={{ color: GOLD }}>Extraordinary</span>
            </h2>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 24,
                marginBottom: 48,
              }}
            >
              {[
                {
                  icon: '📍',
                  label: 'Location',
                  value: '6 October City, Giza, Egypt',
                },
                { icon: '📞', label: 'Phone', value: '+20 100 000 0000' },
                { icon: '✉️', label: 'Email', value: 'hello@vstudio.eg' },
                { icon: '📸', label: 'Instagram', value: '@vstudio.eg' },
              ].map((c) => (
                <div
                  key={c.label}
                  style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}
                >
                  <span style={{ fontSize: 20 }}>{c.icon}</span>
                  <div>
                    <div
                      style={{
                        color: GRAY,
                        fontSize: 11,
                        fontFamily: "'Manrope', sans-serif",
                        letterSpacing: '0.15em',
                        textTransform: 'uppercase',
                        marginBottom: 4,
                      }}
                    >
                      {c.label}
                    </div>
                    <div style={{ color: WHITE, fontSize: 15 }}>{c.value}</div>
                  </div>
                </div>
              ))}
            </div>
            {/* Map placeholder */}
            <div
              style={{
                height: 200,
                background: '#111',
                border: `1px solid ${BORDER}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  backgroundImage: `linear-gradient(${BORDER} 1px, transparent 1px), linear-gradient(90deg, ${BORDER} 1px, transparent 1px)`,
                  backgroundSize: '40px 40px',
                }}
              />
              <div style={{ position: 'relative', textAlign: 'center' }}>
                <div style={{ fontSize: 32, marginBottom: 8 }}>📍</div>
                <div style={{ color: GRAY, fontSize: 13 }}>
                  6 October City, Giza
                </div>
              </div>
            </div>
          </RevealDiv>
          <RevealDiv delay={0.2}>
            {sent ? (
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  height: '100%',
                  textAlign: 'center',
                  padding: 48,
                }}
              >
                <div style={{ fontSize: 64, marginBottom: 24 }}>✓</div>
                <h3
                  style={{
                    fontFamily: "'Manrope', sans-serif",
                    fontWeight: 700,
                    fontSize: 24,
                    marginBottom: 12,
                    color: GOLD,
                  }}
                >
                  Message Sent
                </h3>
                <p style={{ color: GRAY, lineHeight: 1.7 }}>
                  We'll be in touch within 24 hours. For urgent inquiries,
                  WhatsApp us directly.
                </p>
              </div>
            ) : (
              <div
                style={{
                  background: DARK_GRAY,
                  border: `1px solid ${BORDER}`,
                  padding: 48,
                }}
              >
                <h3
                  style={{
                    fontFamily: "'Manrope', sans-serif",
                    fontWeight: 700,
                    fontSize: 22,
                    marginBottom: 32,
                  }}
                >
                  Send a Message
                </h3>
                <div
                  style={{ display: 'flex', flexDirection: 'column', gap: 20 }}
                >
                  <div>
                    <label>Full Name</label>
                    <input
                      value={form.name}
                      onChange={(e) =>
                        setForm({ ...form, name: e.target.value })
                      }
                      placeholder="Your name"
                    />
                  </div>
                  <div
                    className="grid-2"
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '1fr 1fr',
                      gap: 16,
                    }}
                  >
                    <div>
                      <label>Email</label>
                      <input
                        value={form.email}
                        onChange={(e) =>
                          setForm({ ...form, email: e.target.value })
                        }
                        placeholder="you@email.com"
                        type="email"
                      />
                    </div>
                    <div>
                      <label>Phone</label>
                      <input
                        value={form.phone}
                        onChange={(e) =>
                          setForm({ ...form, phone: e.target.value })
                        }
                        placeholder="+20..."
                      />
                    </div>
                  </div>
                  <div>
                    <label>Message</label>
                    <textarea
                      value={form.message}
                      onChange={(e) =>
                        setForm({ ...form, message: e.target.value })
                      }
                      placeholder="Tell us about your project..."
                      rows={5}
                    />
                  </div>
                  <button
                    className="btn-primary"
                    style={{
                      width: '100%',
                      justifyContent: 'center',
                      padding: '16px',
                    }}
                    onClick={handleSubmit}
                  >
                    Send Message
                  </button>
                </div>
              </div>
            )}
          </RevealDiv>
        </div>
      </div>
    </section>
  );
}

// ─── Booking System ────────────────────────────────────────────────────────────
const TIME_SLOTS = [
  '09:00',
  '10:00',
  '11:00',
  '12:00',
  '13:00',
  '14:00',
  '15:00',
  '16:00',
  '17:00',
  '18:00',
  '19:00',
  '20:00',
];
const BOOKED = ['10:00', '14:00', '15:00'];
const EXTRAS = [
  { id: 'makeup', name: 'Hair & Makeup Artist', price: 150 },
  { id: 'edit', name: 'Same-Day Editing', price: 200 },
  { id: 'drone', name: 'Drone Operator', price: 300 },
  { id: 'catering', name: 'Crew Catering', price: 80 },
];

function BookingSystem({ initialSpace, initialPackage, onClose }) {
  const [step, setStep] = useState(1);
  const [booking, setBooking] = useState({
    service: '',
    studio: initialSpace?.name || '',
    date: '',
    time: '',
    duration: 2,
    extras: [],
    people: 1,
    notes: '',
    name: '',
    phone: '',
    email: '',
  });
  const baseRate = initialPackage?.price || initialSpace?.price || 150;
  const extrasTotal = booking.extras.reduce(
    (sum, id) => sum + (EXTRAS.find((e) => e.id === id)?.price || 0),
    0
  );
  const total = booking.duration * baseRate + extrasTotal;
  const steps = ['Service', 'Schedule', 'Extras', 'Details', 'Confirm'];

  const updateBooking = (key, val) =>
    setBooking((prev) => ({ ...prev, [key]: val }));
  const toggleExtra = (id) => {
    const has = booking.extras.includes(id);
    updateBooking(
      'extras',
      has ? booking.extras.filter((e) => e !== id) : [...booking.extras, id]
    );
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 300,
        background: 'rgba(0,0,0,0.97)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        animation: 'fadeIn 0.3s ease',
        overflowY: 'auto',
        padding: '20px',
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: 720,
          background: DARK_GRAY,
          border: `1px solid ${BORDER}`,
        }}
      >
        {/* Header */}
        <div
          style={{
            padding: '32px 40px',
            borderBottom: `1px solid ${BORDER}`,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <div>
            <div className="section-label" style={{ marginBottom: 4 }}>
              Booking System
            </div>
            <h3
              style={{
                fontFamily: "'Manrope', sans-serif",
                fontWeight: 700,
                fontSize: 22,
              }}
            >
              Reserve Your Session
            </h3>
          </div>
          <button
            onClick={onClose}
            style={{
              background: 'transparent',
              border: 'none',
              color: GRAY,
              cursor: 'pointer',
              fontSize: 22,
            }}
          >
            ✕
          </button>
        </div>
        {/* Progress */}
        <div
          style={{
            padding: '24px 40px',
            borderBottom: `1px solid ${BORDER}`,
            display: 'flex',
            gap: 8,
          }}
        >
          {steps.map((s, i) => (
            <div
              key={s}
              style={{ display: 'flex', alignItems: 'center', gap: 8, flex: 1 }}
            >
              <div
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 12,
                  fontWeight: 700,
                  fontFamily: "'Manrope', sans-serif",
                  flexShrink: 0,
                  background:
                    i + 1 < step ? GOLD : i + 1 === step ? GOLD + '20' : '#222',
                  border: `1px solid ${i + 1 <= step ? GOLD : BORDER}`,
                  color: i + 1 < step ? BG : i + 1 === step ? GOLD : GRAY,
                }}
              >
                {i + 1 < step ? '✓' : i + 1}
              </div>
              <span
                style={{
                  fontSize: 11,
                  color: i + 1 === step ? WHITE : GRAY,
                  fontFamily: "'Manrope', sans-serif",
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  whiteSpace: 'nowrap',
                }}
              >
                {s}
              </span>
              {i < steps.length - 1 && (
                <div
                  style={{
                    flex: 1,
                    height: 1,
                    background: i + 1 < step ? GOLD : BORDER,
                  }}
                />
              )}
            </div>
          ))}
        </div>
        {/* Content */}
        <div style={{ padding: 40 }}>
          {step === 1 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              <h4
                style={{
                  fontFamily: "'Manrope', sans-serif",
                  fontWeight: 600,
                  fontSize: 18,
                  marginBottom: 8,
                }}
              >
                Select Service & Studio
              </h4>
              <div>
                <label>Service Type</label>
                <select
                  value={booking.service}
                  onChange={(e) => updateBooking('service', e.target.value)}
                >
                  <option value="">Choose a service...</option>
                  {SERVICES.map((s) => (
                    <option key={s.name} value={s.name}>
                      {s.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label>Studio Space</label>
                <select
                  value={booking.studio}
                  onChange={(e) => updateBooking('studio', e.target.value)}
                >
                  <option value="">Choose a studio...</option>
                  {SPACES.map((s) => (
                    <option key={s.name} value={s.name}>
                      {s.name} — ${s.price}/hr
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label>Number of People</label>
                <input
                  type="number"
                  min={1}
                  max={20}
                  value={booking.people}
                  onChange={(e) => updateBooking('people', e.target.value)}
                />
              </div>
            </div>
          )}
          {step === 2 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              <h4
                style={{
                  fontFamily: "'Manrope', sans-serif",
                  fontWeight: 600,
                  fontSize: 18,
                  marginBottom: 8,
                }}
              >
                Pick Your Date & Time
              </h4>
              <div>
                <label>Date</label>
                <input
                  type="date"
                  value={booking.date}
                  onChange={(e) => updateBooking('date', e.target.value)}
                  min={new Date().toISOString().split('T')[0]}
                />
              </div>
              <div>
                <label>Duration (hours)</label>
                <div style={{ display: 'flex', gap: 8 }}>
                  {[1, 2, 3, 4, 5, 6, 8].map((h) => (
                    <button
                      key={h}
                      onClick={() => updateBooking('duration', h)}
                      style={{
                        padding: '10px 16px',
                        border: `1px solid ${
                          booking.duration === h ? GOLD : BORDER
                        }`,
                        background:
                          booking.duration === h ? GOLD + '20' : 'transparent',
                        color: booking.duration === h ? GOLD : GRAY,
                        cursor: 'pointer',
                        fontFamily: "'Manrope', sans-serif",
                        fontSize: 14,
                        fontWeight: 500,
                      }}
                    >
                      {h}h
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label>Start Time</label>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(4, 1fr)',
                    gap: 8,
                  }}
                >
                  {TIME_SLOTS.map((t) => {
                    const isBooked = BOOKED.includes(t);
                    return (
                      <button
                        key={t}
                        disabled={isBooked}
                        onClick={() => updateBooking('time', t)}
                        style={{
                          padding: '10px',
                          border: `1px solid ${
                            isBooked
                              ? '#333'
                              : booking.time === t
                              ? GOLD
                              : BORDER
                          }`,
                          background: isBooked
                            ? '#111'
                            : booking.time === t
                            ? GOLD + '20'
                            : 'transparent',
                          color: isBooked
                            ? '#444'
                            : booking.time === t
                            ? GOLD
                            : GRAY,
                          cursor: isBooked ? 'not-allowed' : 'pointer',
                          fontFamily: "'Manrope', sans-serif",
                          fontSize: 13,
                          position: 'relative',
                        }}
                      >
                        {t}
                        {isBooked && (
                          <div
                            style={{
                              position: 'absolute',
                              inset: 0,
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              background: '#11111199',
                            }}
                          >
                            <span
                              style={{
                                fontSize: 9,
                                color: '#555',
                                textTransform: 'uppercase',
                                letterSpacing: '0.1em',
                              }}
                            >
                              Booked
                            </span>
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
          {step === 3 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              <h4
                style={{
                  fontFamily: "'Manrope', sans-serif",
                  fontWeight: 600,
                  fontSize: 18,
                  marginBottom: 8,
                }}
              >
                Add-Ons & Extras
              </h4>
              <div
                style={{ display: 'flex', flexDirection: 'column', gap: 12 }}
              >
                {EXTRAS.map((extra) => (
                  <div
                    key={extra.id}
                    onClick={() => toggleExtra(extra.id)}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      padding: '20px 24px',
                      border: `1px solid ${
                        booking.extras.includes(extra.id) ? GOLD : BORDER
                      }`,
                      cursor: 'pointer',
                      background: booking.extras.includes(extra.id)
                        ? GOLD + '08'
                        : 'transparent',
                      transition: 'all 0.2s ease',
                    }}
                  >
                    <div
                      style={{ display: 'flex', alignItems: 'center', gap: 12 }}
                    >
                      <div
                        style={{
                          width: 20,
                          height: 20,
                          border: `1px solid ${
                            booking.extras.includes(extra.id) ? GOLD : BORDER
                          }`,
                          background: booking.extras.includes(extra.id)
                            ? GOLD
                            : 'transparent',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: 12,
                          color: BG,
                        }}
                      >
                        {booking.extras.includes(extra.id) ? '✓' : ''}
                      </div>
                      <span
                        style={{
                          fontFamily: "'Manrope', sans-serif",
                          fontWeight: 500,
                          color: WHITE,
                        }}
                      >
                        {extra.name}
                      </span>
                    </div>
                    <span
                      style={{
                        color: GOLD,
                        fontFamily: "'Manrope', sans-serif",
                        fontWeight: 600,
                      }}
                    >
                      +${extra.price}
                    </span>
                  </div>
                ))}
              </div>
              <div>
                <label>Special Notes</label>
                <textarea
                  value={booking.notes}
                  onChange={(e) => updateBooking('notes', e.target.value)}
                  placeholder="Any special requirements or requests..."
                  rows={3}
                />
              </div>
            </div>
          )}
          {step === 4 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              <h4
                style={{
                  fontFamily: "'Manrope', sans-serif",
                  fontWeight: 600,
                  fontSize: 18,
                  marginBottom: 8,
                }}
              >
                Your Details
              </h4>
              <div>
                <label>Full Name</label>
                <input
                  value={booking.name}
                  onChange={(e) => updateBooking('name', e.target.value)}
                  placeholder="Your full name"
                />
              </div>
              <div
                className="grid-2"
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: 16,
                }}
              >
                <div>
                  <label>Email</label>
                  <input
                    type="email"
                    value={booking.email}
                    onChange={(e) => updateBooking('email', e.target.value)}
                    placeholder="you@email.com"
                  />
                </div>
                <div>
                  <label>Phone</label>
                  <input
                    value={booking.phone}
                    onChange={(e) => updateBooking('phone', e.target.value)}
                    placeholder="+20..."
                  />
                </div>
              </div>
            </div>
          )}
          {step === 5 && (
            <div>
              <h4
                style={{
                  fontFamily: "'Manrope', sans-serif",
                  fontWeight: 600,
                  fontSize: 18,
                  marginBottom: 24,
                }}
              >
                Booking Summary
              </h4>
              <div
                style={{
                  background: '#111',
                  border: `1px solid ${BORDER}`,
                  padding: 28,
                  marginBottom: 24,
                }}
              >
                {[
                  ['Service', booking.service || '—'],
                  ['Studio', booking.studio || '—'],
                  ['Date', booking.date || '—'],
                  [
                    'Time',
                    booking.time
                      ? `${booking.time} — ${booking.duration}h session`
                      : '—',
                  ],
                  ['People', booking.people],
                  ['Name', booking.name || '—'],
                  ['Email', booking.email || '—'],
                ].map(([k, v]) => (
                  <div
                    key={k}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      padding: '10px 0',
                      borderBottom: `1px solid ${BORDER}`,
                    }}
                  >
                    <span style={{ color: GRAY, fontSize: 14 }}>{k}</span>
                    <span
                      style={{
                        color: WHITE,
                        fontSize: 14,
                        fontFamily: "'Manrope', sans-serif",
                        fontWeight: 500,
                      }}
                    >
                      {v}
                    </span>
                  </div>
                ))}
                {booking.extras.length > 0 && (
                  <div
                    style={{
                      padding: '10px 0',
                      borderBottom: `1px solid ${BORDER}`,
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                      }}
                    >
                      <span style={{ color: GRAY, fontSize: 14 }}>Add-ons</span>
                      <span style={{ color: WHITE, fontSize: 14 }}>
                        {booking.extras
                          .map((id) => EXTRAS.find((e) => e.id === id)?.name)
                          .join(', ')}
                      </span>
                    </div>
                  </div>
                )}
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    padding: '16px 0 0',
                  }}
                >
                  <span
                    style={{
                      fontFamily: "'Manrope', sans-serif",
                      fontWeight: 700,
                      fontSize: 16,
                    }}
                  >
                    Total
                  </span>
                  <span
                    style={{
                      color: GOLD,
                      fontFamily: "'Manrope', sans-serif",
                      fontWeight: 800,
                      fontSize: 22,
                    }}
                  >
                    ${total}
                  </span>
                </div>
              </div>
              <div
                style={{
                  background: GOLD + '10',
                  border: `1px solid ${GOLD}30`,
                  padding: 16,
                  marginBottom: 24,
                }}
              >
                <p style={{ color: GRAY, fontSize: 13, lineHeight: 1.6 }}>
                  A 50% deposit (${Math.round(total / 2)}) is required to
                  confirm your booking. The remaining balance is due on the day
                  of your session.
                </p>
              </div>
            </div>
          )}
        </div>
        {/* Footer nav */}
        <div
          style={{
            padding: '24px 40px',
            borderTop: `1px solid ${BORDER}`,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <div
            style={{
              color: GOLD,
              fontFamily: "'Manrope', sans-serif",
              fontWeight: 700,
              fontSize: 18,
            }}
          >
            Total: ${total}
          </div>
          <div style={{ display: 'flex', gap: 12 }}>
            {step > 1 && (
              <button
                className="btn-outline"
                style={{ padding: '12px 24px', fontSize: 12 }}
                onClick={() => setStep((s) => s - 1)}
              >
                Back
              </button>
            )}
            {step < 5 ? (
              <button
                className="btn-primary"
                style={{ padding: '12px 28px', fontSize: 12 }}
                onClick={() => setStep((s) => s + 1)}
              >
                Continue →
              </button>
            ) : (
              <button
                className="btn-primary"
                style={{ padding: '12px 28px', fontSize: 12 }}
                onClick={onClose}
              >
                Confirm & Pay Deposit
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Footer ────────────────────────────────────────────────────────────────────
function Footer({ onNav }) {
  return (
    <footer
      style={{
        background: '#030303',
        borderTop: `1px solid ${BORDER}`,
        padding: '80px 48px 40px',
      }}
    >
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div
          className="grid-4"
          style={{
            display: 'grid',
            gridTemplateColumns: '2fr 1fr 1fr 1fr',
            gap: 64,
            marginBottom: 64,
          }}
        >
          <div>
            <div
              style={{
                fontFamily: "'Manrope', sans-serif",
                fontWeight: 800,
                fontSize: 24,
                letterSpacing: '-0.02em',
                marginBottom: 16,
              }}
            >
              V<span style={{ color: GOLD }}>STUDIO</span>
            </div>
            <p
              style={{
                color: GRAY,
                fontSize: 14,
                lineHeight: 1.8,
                maxWidth: 260,
                marginBottom: 24,
              }}
            >
              Cairo's leading creative studio for photography, film, podcast,
              and brand production.
            </p>
            <div style={{ display: 'flex', gap: 12 }}>
              {['📸', '🎬', '🎵', '💼'].map((icon, i) => (
                <div
                  key={i}
                  style={{
                    width: 36,
                    height: 36,
                    border: `1px solid ${BORDER}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    fontSize: 16,
                    transition: 'border-color 0.3s',
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.borderColor = GOLD)
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.borderColor = BORDER)
                  }
                >
                  {icon}
                </div>
              ))}
            </div>
          </div>
          {[
            {
              title: 'Studio',
              links: ['Photography', 'Videography', 'Podcasting', 'Commercial'],
            },
            {
              title: 'Company',
              links: ['About Us', 'Portfolio', 'Careers', 'Blog'],
            },
            {
              title: 'Support',
              links: ['FAQ', 'Pricing', 'Contact', 'Book a Tour'],
            },
          ].map((col) => (
            <div key={col.title}>
              <div
                style={{
                  fontFamily: "'Manrope', sans-serif",
                  fontWeight: 700,
                  fontSize: 13,
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  color: WHITE,
                  marginBottom: 20,
                }}
              >
                {col.title}
              </div>
              {col.links.map((l) => (
                <div
                  key={l}
                  style={{
                    color: GRAY,
                    fontSize: 14,
                    marginBottom: 12,
                    cursor: 'pointer',
                    transition: 'color 0.2s',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = WHITE)}
                  onMouseLeave={(e) => (e.currentTarget.style.color = GRAY)}
                >
                  {l}
                </div>
              ))}
            </div>
          ))}
        </div>
        <div
          style={{
            borderTop: `1px solid ${BORDER}`,
            paddingTop: 32,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 16,
          }}
        >
          <span style={{ color: GRAY, fontSize: 13 }}>
            © 2024 V Studio. All rights reserved.
          </span>
          <span style={{ color: GRAY, fontSize: 13 }}>
            6 October City, Giza, Egypt
          </span>
        </div>
      </div>
    </footer>
  );
}

// ─── App ───────────────────────────────────────────────────────────────────────
export default function App() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingSpace, setBookingSpace] = useState(null);
  const [bookingPackage, setBookingPackage] = useState(null);

  const handleNav = useCallback((section) => {
    if (section === 'booking') {
      setBookingOpen(true);
      return;
    }
    const el = document.getElementById(section);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const handleBookSpace = (space, pkg) => {
    setBookingSpace(space || null);
    setBookingPackage(pkg || null);
    setBookingOpen(true);
  };

  return (
    <>
      <GlobalStyles />
      <Nav onNav={handleNav} />
      <Hero onNav={handleNav} />
      <Services />
      <Portfolio />
      <About />
      <Spaces onBook={handleBookSpace} />
      <Pricing onBook={handleBookSpace} />
      <Testimonials />
      <FAQ />
      <Contact />
      <Footer onNav={handleNav} />

      {/* WhatsApp Float */}
      <div
        className="whatsapp-float"
        title="Chat on WhatsApp"
        onClick={() => window.open('https://wa.me/201000000000', '_blank')}
      >
        <svg width="28" height="28" viewBox="0 0 24 24" fill="white">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
      </div>

      {/* Booking Modal */}
      {bookingOpen && (
        <BookingSystem
          initialSpace={bookingSpace}
          initialPackage={bookingPackage}
          onClose={() => {
            setBookingOpen(false);
            setBookingSpace(null);
            setBookingPackage(null);
          }}
        />
      )}
    </>
  );
}
