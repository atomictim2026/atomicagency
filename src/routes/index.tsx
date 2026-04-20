import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'

export const Route = createFileRoute('/')({
  component: HomeComponent,
})

function HomeComponent() {
  const [programsOpen, setProgramsOpen] = useState(false)

  return (
    <div
      style={{
        fontFamily: "'DM Sans', sans-serif",
        background: '#0c0c0b',
        color: '#f0ede6',
        minHeight: '100vh',
        overflowX: 'hidden',
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;1,9..40,300&display=swap');

        * { box-sizing: border-box; }

        .bebas { font-family: 'Bebas Neue', sans-serif; }

        .gold { color: #c9a052; }
        .gold-bg { background: #c9a052; }
        .gold-border { border-color: #c9a052; }
        .blood { color: #a8321e; }

        .btn-gold {
          background: #c9a052;
          color: #0c0c0b;
          font-weight: 600;
          font-size: 0.82rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          padding: 0.85rem 2.2rem;
          border: none;
          cursor: pointer;
          transition: background 0.2s, transform 0.15s;
          display: inline-block;
          text-decoration: none;
        }
        .btn-gold:hover { background: #e0b86a; transform: translateY(-1px); }

        .btn-outline {
          background: transparent;
          color: #f0ede6;
          font-weight: 600;
          font-size: 0.82rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          padding: 0.85rem 2.2rem;
          border: 1px solid rgba(240,237,230,0.4);
          cursor: pointer;
          transition: border-color 0.2s, color 0.2s;
          display: inline-block;
          text-decoration: none;
        }
        .btn-outline:hover { border-color: #c9a052; color: #c9a052; }

        .section-label {
          font-size: 0.72rem;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: #c9a052;
          font-weight: 500;
          display: block;
          margin-bottom: 1rem;
        }

        .divider {
          width: 3rem;
          height: 2px;
          background: #c9a052;
          margin: 1.5rem 0;
        }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(28px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        .fade-up { animation: fadeUp 0.9s ease both; }
        .fade-up-1 { animation-delay: 0.1s; }
        .fade-up-2 { animation-delay: 0.28s; }
        .fade-up-3 { animation-delay: 0.44s; }
        .fade-up-4 { animation-delay: 0.6s; }

        .program-card {
          background: #141413;
          border: 1px solid #222220;
          padding: 2.5rem;
          transition: border-color 0.25s, transform 0.25s;
          position: relative;
          overflow: hidden;
        }
        .program-card::before {
          content: '';
          position: absolute;
          top: 0; left: 0;
          width: 3px;
          height: 100%;
          background: #c9a052;
          transform: scaleY(0);
          transform-origin: top;
          transition: transform 0.3s ease;
        }
        .program-card:hover { border-color: #333330; transform: translateY(-4px); }
        .program-card:hover::before { transform: scaleY(1); }

        .player-card {
          background: #111110;
          border: 1px solid #1e1e1c;
          transition: border-color 0.25s, transform 0.2s;
          overflow: hidden;
        }
        .player-card:hover { border-color: #c9a052; transform: translateY(-3px); }

        .team-card {
          background: #141413;
          border: 1px solid #1e1e1c;
          transition: border-color 0.25s;
          overflow: hidden;
          text-align: center;
          padding: 2rem 1.5rem;
        }
        .team-card:hover { border-color: #c9a052; }

        .stat-pill {
          background: #1a1a18;
          border: 1px solid #2a2a28;
          padding: 0.3rem 0.8rem;
          font-size: 0.72rem;
          letter-spacing: 0.06em;
          color: #a0998c;
        }

        .noise-overlay {
          position: fixed;
          inset: 0;
          pointer-events: none;
          z-index: 0;
          opacity: 0.025;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
        }

        .nav-link {
          font-size: 0.75rem;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: #9a9388;
          text-decoration: none;
          transition: color 0.2s;
          font-weight: 500;
          background: none;
          border: none;
          cursor: pointer;
          font-family: inherit;
          padding: 0;
        }
        .nav-link:hover { color: #c9a052; }

        .dropdown {
          position: relative;
        }
        .dropdown-menu {
          position: absolute;
          top: calc(100% + 1rem);
          left: 50%;
          transform: translateX(-50%);
          background: #111110;
          border: 1px solid #1e1e1c;
          min-width: 260px;
          padding: 0.5rem 0;
          opacity: 0;
          visibility: hidden;
          transition: opacity 0.2s, visibility 0.2s, transform 0.2s;
          box-shadow: 0 20px 60px rgba(0,0,0,0.5);
          z-index: 200;
        }
        .dropdown-menu.open {
          opacity: 1;
          visibility: visible;
          transform: translateX(-50%) translateY(2px);
        }
        .dropdown-menu::before {
          content: '';
          position: absolute;
          top: -6px;
          left: 50%;
          transform: translateX(-50%) rotate(45deg);
          width: 10px;
          height: 10px;
          background: #111110;
          border-left: 1px solid #1e1e1c;
          border-top: 1px solid #1e1e1c;
        }
        .dropdown-item {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.85rem 1.25rem;
          text-decoration: none;
          color: #9a9388;
          font-size: 0.82rem;
          letter-spacing: 0.04em;
          transition: background 0.15s, color 0.15s;
          border-left: 2px solid transparent;
        }
        .dropdown-item:hover {
          background: #181816;
          color: #f0ede6;
          border-left-color: #c9a052;
        }
        .dropdown-item .dot {
          width: 6px; height: 6px;
          background: #c9a052;
          border-radius: 50%;
          flex-shrink: 0;
        }
        .dropdown-item .item-desc {
          display: block;
          color: #5c5750;
          font-size: 0.7rem;
          text-transform: none;
          letter-spacing: 0.02em;
          margin-top: 0.15rem;
        }

        .cta-band {
          background: linear-gradient(135deg, #151513 0%, #1c1b18 100%);
          border-top: 1px solid #1e1e1c;
          border-bottom: 1px solid #1e1e1c;
        }

        .hero-number {
          font-family: 'Bebas Neue', sans-serif;
          font-size: clamp(5rem, 18vw, 16rem);
          line-height: 0.85;
          color: transparent;
          -webkit-text-stroke: 1px rgba(201,160,82,0.18);
          position: absolute;
          right: -2rem;
          top: 50%;
          transform: translateY(-50%);
          pointer-events: none;
          user-select: none;
        }

        .transfermarkt-link {
          font-size: 0.68rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: #5a8aff;
          text-decoration: none;
          font-weight: 500;
        }
        .transfermarkt-link:hover { color: #7aa2ff; text-decoration: underline; }

        /* SPARTAN section */
        .spartan-section {
          position: relative;
          background: #060606;
          padding: 9rem 2.5rem;
          border-top: 1px solid #1a1a18;
          border-bottom: 1px solid #1a1a18;
          overflow: hidden;
        }
        .spartan-bg {
          position: absolute;
          inset: 0;
          background-image: url('/images/pitch-aerial.jpg');
          background-size: cover;
          background-position: center;
          opacity: 0.18;
          filter: grayscale(0.6) contrast(1.15);
          z-index: 0;
        }
        .spartan-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, rgba(6,6,6,0.92) 0%, rgba(12,12,11,0.88) 60%, rgba(6,6,6,0.96) 100%);
          z-index: 1;
        }
        .spartan-inner {
          position: relative;
          z-index: 2;
          max-width: 1200px;
          margin: 0 auto;
        }
        .spartan-pillar {
          background: rgba(17,17,16,0.85);
          border: 1px solid #222220;
          border-top: 3px solid #c9a052;
          padding: 2rem 1.75rem;
          backdrop-filter: blur(6px);
          transition: transform 0.3s, border-color 0.3s;
        }
        .spartan-pillar:hover { transform: translateY(-4px); border-top-color: #e0b86a; }
        .spartan-pillar .num {
          font-family: 'Bebas Neue', sans-serif;
          font-size: 3.2rem;
          color: rgba(201,160,82,0.35);
          line-height: 1;
          margin-bottom: 1rem;
          display: block;
        }

        .spartan-watermark {
          font-family: 'Bebas Neue', sans-serif;
          font-size: clamp(6rem, 18vw, 22rem);
          color: transparent;
          -webkit-text-stroke: 1px rgba(201,160,82,0.1);
          position: absolute;
          left: -1rem;
          bottom: -3rem;
          line-height: 0.8;
          pointer-events: none;
          user-select: none;
          z-index: 1;
          letter-spacing: 0.02em;
        }

        .spartan-warrior {
          position: absolute;
          right: -4rem;
          top: 50%;
          transform: translateY(-50%);
          height: 110%;
          width: auto;
          max-width: 46%;
          object-fit: contain;
          object-position: right center;
          opacity: 0.22;
          filter: grayscale(0.75) contrast(1.15) sepia(0.35) brightness(0.85);
          z-index: 1;
          pointer-events: none;
          mask-image: linear-gradient(to left, rgba(0,0,0,1) 40%, rgba(0,0,0,0) 100%);
          -webkit-mask-image: linear-gradient(to left, rgba(0,0,0,1) 40%, rgba(0,0,0,0) 100%);
        }
        @media (max-width: 880px) {
          .spartan-warrior { display: none; }
        }

        .quote-strike {
          font-family: 'Bebas Neue', sans-serif;
          font-size: clamp(1.6rem, 3vw, 2.4rem);
          letter-spacing: 0.04em;
          line-height: 1.2;
          color: #f0ede6;
          border-left: 3px solid #c9a052;
          padding: 0.5rem 0 0.5rem 1.5rem;
          max-width: 760px;
        }

        .spartan-daily {
          background: rgba(10,10,9,0.7);
          border: 1px solid #1e1e1c;
          padding: 2rem;
          display: grid;
          grid-template-columns: auto 1fr auto;
          gap: 1.25rem;
          align-items: center;
        }
        .spartan-daily .time {
          font-family: 'Bebas Neue', sans-serif;
          font-size: 1.3rem;
          color: #c9a052;
          letter-spacing: 0.08em;
          min-width: 60px;
        }
        .spartan-daily .activity {
          color: #f0ede6;
          font-weight: 500;
          font-size: 0.95rem;
        }
        .spartan-daily .activity small {
          display: block;
          color: #6a6460;
          font-weight: 300;
          font-size: 0.8rem;
          margin-top: 0.25rem;
        }
        .spartan-daily .intensity {
          font-size: 0.68rem;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: #a8321e;
          font-weight: 600;
        }

        .slogan-strip {
          background: #c9a052;
          color: #0c0c0b;
          padding: 1.5rem 2rem;
          text-align: center;
          font-family: 'Bebas Neue', sans-serif;
          font-size: clamp(1.4rem, 3vw, 2.2rem);
          letter-spacing: 0.25em;
          border-top: 1px solid #0c0c0b;
          border-bottom: 1px solid #0c0c0b;
        }
        .slogan-strip .sep {
          color: rgba(12,12,11,0.35);
          margin: 0 0.9rem;
          font-weight: 300;
        }

        .media-tile { cursor: default; }
        .media-tile:hover img { transform: scale(1.04); filter: grayscale(0) contrast(1.1); }
        .media-tile.col-2 { grid-column: span 2; }
        .media-tile.row-2 { grid-row: span 2; }
        @media (max-width: 880px) {
          .media-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .media-tile.col-2 { grid-column: span 2; }
          .media-tile.row-2 { grid-row: span 1; }
        }

        /* Qualification form */
        .form-fieldset {
          border: none;
          padding: 0;
          margin: 0 0 2rem;
          border-top: 1px solid #1e1e1c;
          padding-top: 1.75rem;
        }
        .form-fieldset:first-of-type { border-top: none; padding-top: 0; }
        .form-fieldset legend {
          font-size: 0.72rem;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: #c9a052;
          font-weight: 600;
          margin-bottom: 1.25rem;
          padding: 0;
        }
        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
          margin-bottom: 1rem;
        }
        .form-field {
          display: flex;
          flex-direction: column;
          gap: 0.4rem;
          margin-bottom: 1rem;
          color: #c9c2b5;
        }
        .form-field > span {
          font-size: 0.8rem;
          color: #9a9388;
          letter-spacing: 0.02em;
        }
        .form-field input[type="text"],
        .form-field input[type="email"],
        .form-field input[type="tel"],
        .form-field input[type="url"],
        .form-field input[type="date"],
        .form-field select,
        .form-field textarea {
          background: #0c0c0b;
          border: 1px solid #2a2a28;
          color: #f0ede6;
          font-family: inherit;
          font-size: 0.9rem;
          padding: 0.7rem 0.85rem;
          width: 100%;
          transition: border-color 0.2s;
        }
        .form-field input:focus,
        .form-field select:focus,
        .form-field textarea:focus {
          outline: none;
          border-color: #c9a052;
        }
        .form-field textarea { resize: vertical; min-height: 56px; }
        .form-inline {
          display: flex;
          gap: 1rem;
          flex-wrap: wrap;
          padding: 0.45rem 0 0.15rem;
        }
        .form-radio {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          font-size: 0.85rem;
          color: #c9c2b5;
          cursor: pointer;
        }
        .form-radio input {
          accent-color: #c9a052;
          cursor: pointer;
        }
        .form-checkbox {
          flex-direction: row;
          align-items: flex-start;
          gap: 0.7rem;
        }
        .form-checkbox input {
          margin-top: 0.2rem;
          accent-color: #c9a052;
        }
        .form-checkbox > span {
          font-size: 0.82rem;
          color: #8a847a;
          line-height: 1.5;
        }
        @media (max-width: 720px) {
          .form-row { grid-template-columns: 1fr; }
        }

        .mobile-menu-btn { display: none; }

        @media (max-width: 880px) {
          .nav-desktop { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }

        @media (max-width: 768px) {
          .hero-number { display: none; }
          .program-grid { grid-template-columns: 1fr !important; }
          .player-grid { grid-template-columns: 1fr 1fr !important; }
          .team-grid { grid-template-columns: 1fr 1fr !important; }
          .about-grid { grid-template-columns: 1fr !important; }
          .stats-row { grid-template-columns: 1fr 1fr !important; }
          .cta-inner { flex-direction: column !important; gap: 1rem !important; }
          .spartan-pillars { grid-template-columns: 1fr !important; }
          .spartan-daily { grid-template-columns: auto 1fr !important; }
          .spartan-daily .intensity { grid-column: 1 / -1; }
        }
        @media (max-width: 480px) {
          .player-grid { grid-template-columns: 1fr !important; }
          .team-grid { grid-template-columns: 1fr !important; }
          .stats-row { grid-template-columns: 1fr !important; }
        }
      `}</style>

      {/* Noise texture overlay */}
      <div className="noise-overlay" />

      {/* ──────────────── NAVIGATION ──────────────── */}
      <nav
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          padding: '1.25rem 2.5rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          background: 'rgba(12,12,11,0.92)',
          backdropFilter: 'blur(12px)',
          borderBottom: '1px solid rgba(255,255,255,0.05)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          {/* Logo mark — atomic */}
          <svg width="30" height="30" viewBox="0 0 32 32" fill="none">
            <circle cx="16" cy="16" r="2.4" fill="#c9a052"/>
            <ellipse cx="16" cy="16" rx="13" ry="5" stroke="#c9a052" strokeWidth="1.2" fill="none"/>
            <ellipse cx="16" cy="16" rx="13" ry="5" stroke="#c9a052" strokeWidth="1.2" fill="none" transform="rotate(60 16 16)"/>
            <ellipse cx="16" cy="16" rx="13" ry="5" stroke="#c9a052" strokeWidth="1.2" fill="none" transform="rotate(120 16 16)"/>
          </svg>
          <span className="bebas" style={{ fontSize: '1.3rem', letterSpacing: '0.14em', color: '#f0ede6' }}>
            ATOMIC <span className="gold">AGENCY</span>
          </span>
        </div>

        <div className="nav-desktop" style={{ display: 'flex', gap: '2.5rem', alignItems: 'center' }}>
          {/* Dropdown trigger */}
          <div
            className="dropdown"
            onMouseEnter={() => setProgramsOpen(true)}
            onMouseLeave={() => setProgramsOpen(false)}
          >
            <button
              className="nav-link"
              onClick={() => setProgramsOpen((v) => !v)}
              aria-expanded={programsOpen}
              aria-haspopup="menu"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}
            >
              Programs
              <svg
                width="9" height="9" viewBox="0 0 10 10"
                style={{ transition: 'transform 0.2s', transform: programsOpen ? 'rotate(180deg)' : 'none' }}
              >
                <path d="M1.5 3.5 L5 7 L8.5 3.5" stroke="currentColor" strokeWidth="1.4" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            <div className={`dropdown-menu ${programsOpen ? 'open' : ''}`} role="menu">
              <a href="#representation" className="dropdown-item" role="menuitem">
                <span className="dot" />
                <span>
                  Player Representation
                  <small className="item-desc">Contracts, transfers, career management</small>
                </span>
              </a>
              <a href="#spartan" className="dropdown-item" role="menuitem">
                <span className="dot" />
                <span>
                  Atomic Performance Program
                  <small className="item-desc">Selective · 5–10 players · up to 3 months</small>
                </span>
              </a>
              <a href="#standards" className="dropdown-item" role="menuitem">
                <span className="dot" />
                <span>
                  Atomic Standards
                  <small className="item-desc">How we work · what we guarantee</small>
                </span>
              </a>
              <a href="#success" className="dropdown-item" role="menuitem">
                <span className="dot" />
                <span>
                  Success Stories
                  <small className="item-desc">Transfers · contract renewals · case studies</small>
                </span>
              </a>
              <a href="#locations" className="dropdown-item" role="menuitem">
                <span className="dot" />
                <span>
                  Markets &amp; Locations
                  <small className="item-desc">Where we operate across Europe</small>
                </span>
              </a>
            </div>
          </div>

          <a href="#players" className="nav-link">Players</a>
          <a href="#team" className="nav-link">Team</a>
          <a href="#news" className="nav-link">News</a>
          <a href="#contact" className="nav-link">Contact</a>
          <a href="#apply" className="btn-gold" style={{ padding: '0.6rem 1.5rem' }}>Request Evaluation</a>
        </div>

        <button
          className="mobile-menu-btn nav-link"
          onClick={() => setProgramsOpen((v) => !v)}
          aria-label="Toggle menu"
          style={{ display: 'none', alignItems: 'center', gap: '0.4rem' }}
        >
          Menu
          <svg width="14" height="10" viewBox="0 0 14 10">
            <path d="M0 1 H14 M0 5 H14 M0 9 H14" stroke="currentColor" strokeWidth="1.2"/>
          </svg>
        </button>
      </nav>

      {/* ──────────────── HERO ──────────────── */}
      <section
        style={{
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '10rem 2.5rem 6rem',
          maxWidth: '1400px',
          margin: '0 auto',
          position: 'relative',
        }}
      >
        {/* Hero background imagery */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: "url('/images/stadium-night.jpg')",
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            opacity: 0.28,
            zIndex: 0,
            filter: 'grayscale(0.3)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(180deg, rgba(12,12,11,0.55) 0%, rgba(12,12,11,0.88) 70%, #0c0c0b 100%)',
            zIndex: 1,
          }}
        />

        <div style={{ position: 'relative', zIndex: 2 }}>
          <div className="hero-number">XI</div>

          <span className="section-label fade-up fade-up-1">Football Agency · Player Representation</span>

          <h1
            className="bebas fade-up fade-up-2"
            style={{
              fontSize: 'clamp(3.5rem, 9vw, 8.5rem)',
              lineHeight: '0.9',
              margin: '0 0 1.5rem',
              maxWidth: '880px',
              letterSpacing: '0.02em',
            }}
          >
            DISCIPLINE.<br />
            <span className="gold">CHARACTER.</span><br />
            PROFESSIONALISM.
          </h1>

          <p
            className="fade-up fade-up-3"
            style={{
              fontSize: '1.25rem',
              color: '#c9a052',
              maxWidth: '640px',
              lineHeight: 1.4,
              fontWeight: 400,
              marginBottom: '1.25rem',
              letterSpacing: '0.02em',
            }}
          >
            We represent football talents.
          </p>

          <p
            className="fade-up fade-up-3"
            style={{
              fontSize: '1.05rem',
              color: '#9a9388',
              maxWidth: '560px',
              lineHeight: 1.65,
              fontWeight: 300,
              marginBottom: '2.5rem',
            }}
          >
            A selective football agency for players who already come from a professional
            or senior academy context. Individual plans, limited capacity, measurable
            outcomes — on the pitch and off.
          </p>

          <div className="fade-up fade-up-4" style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <a href="#apply" className="btn-gold">Request Evaluation</a>
            <a href="#representation" className="btn-outline">Player Representation</a>
            <a href="#spartan" className="btn-outline">Performance Program</a>
          </div>

          {/* Micro stats */}
          <div
            className="stats-row fade-up fade-up-4"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, auto)',
              gap: '3rem',
              marginTop: '5rem',
              paddingTop: '3rem',
              borderTop: '1px solid #1e1e1c',
              width: 'fit-content',
            }}
          >
            {[
              { val: '47', unit: '+', label: 'Players Managed' },
              { val: '12', unit: '', label: 'Countries' },
              { val: '23', unit: '', label: 'Transfers Completed' },
              { val: '6', unit: '', label: 'Years Active' },
            ].map((s) => (
              <div key={s.label}>
                <div className="bebas" style={{ fontSize: '2.6rem', color: '#c9a052', lineHeight: 1 }}>
                  {s.val}<span style={{ fontSize: '1.8rem' }}>{s.unit}</span>
                </div>
                <div style={{ fontSize: '0.72rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#5c5750', marginTop: '0.3rem' }}>
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Slogan strip */}
      <div className="slogan-strip">
        DISCIPLINE <span className="sep">·</span> CHARACTER <span className="sep">·</span> PROFESSIONALISM
      </div>

      {/* ──────────────── ABOUT / MISSION ──────────────── */}
      <section
        id="about"
        style={{
          background: '#0f0f0e',
          padding: '7rem 2.5rem',
          borderTop: '1px solid #1a1a18',
        }}
      >
        <div
          className="about-grid"
          style={{
            maxWidth: '1200px',
            margin: '0 auto',
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '6rem',
            alignItems: 'center',
          }}
        >
          <div>
            <span className="section-label">About Atomic Agency</span>
            <h2 className="bebas" style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)', lineHeight: 0.95, marginBottom: '1.5rem' }}>
              WE REPRESENT<br />
              <span className="gold">FOOTBALL</span><br />
              TALENTS
            </h2>
            <div className="divider" />
            <p style={{ color: '#c9c2b5', lineHeight: 1.75, fontWeight: 400, marginBottom: '1.25rem', fontStyle: 'italic' }}>
              Small team. Massive impact.
            </p>
            <p style={{ color: '#9a9388', lineHeight: 1.75, fontWeight: 300, marginBottom: '1.5rem' }}>
              <strong style={{ color: '#f0ede6' }}>Our mission</strong> is to manage professional
              football careers with the same discipline we demand from the players we represent —
              structured development, real contracts, and the right clubs.
            </p>
            <p style={{ color: '#9a9388', lineHeight: 1.75, fontWeight: 300, marginBottom: '1.5rem' }}>
              <strong style={{ color: '#f0ede6' }}>Our vision</strong> is a football agency that
              competes on the quality of its process — not on the number of names on a roster.
              We work with few players, deeply, with everything we have.
            </p>
            <p style={{ color: '#9a9388', lineHeight: 1.75, fontWeight: 300, marginBottom: '2rem' }}>
              The Atomic Performance Program is our internal development module —
              a selective, premium cycle for players already inside the professional
              system. This is not a youth academy. This is not for everyone.
            </p>
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              <a href="#representation" className="btn-gold">Our Services</a>
              <a href="#apply" className="btn-outline">Request Evaluation</a>
            </div>
          </div>

          <div style={{ position: 'relative' }}>
            {/* Decorative frame */}
            <div style={{
              position: 'absolute',
              top: '-1.5rem', left: '-1.5rem',
              width: 'calc(100% - 2rem)',
              height: 'calc(100% - 2rem)',
              border: '1px solid rgba(201,160,82,0.2)',
              zIndex: 0,
            }} />
            <img
              src="/images/training.jpg"
              alt="Training session"
              style={{ width: '100%', display: 'block', position: 'relative', zIndex: 1, aspectRatio: '5/4', objectFit: 'cover' }}
            />
            {/* Floating badge */}
            <div style={{
              position: 'absolute',
              bottom: '-1.5rem',
              right: '-1.5rem',
              background: '#c9a052',
              color: '#0c0c0b',
              padding: '1.2rem 1.5rem',
              zIndex: 2,
              minWidth: '140px',
              textAlign: 'center',
            }}>
              <div className="bebas" style={{ fontSize: '2rem', lineHeight: 1 }}>UEFA</div>
              <div style={{ fontSize: '0.65rem', letterSpacing: '0.14em', textTransform: 'uppercase', fontWeight: 600 }}>Licensed Agents</div>
            </div>
          </div>
        </div>
      </section>

      {/* ──────────────── VALUE PROPS ──────────────── */}
      <section style={{ padding: '5rem 2.5rem', background: '#0c0c0b' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0', border: '1px solid #1e1e1c' }}>
          {[
            {
              icon: (
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                  <circle cx="16" cy="16" r="14" stroke="#c9a052" strokeWidth="1.5"/>
                  <path d="M10 16 L14 20 L22 12" stroke="#c9a052" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              ),
              title: 'Train with Pro Clubs',
              body: 'Access sessions at professional club facilities across Croatia, Slovenia, Austria and Germany.',
            },
            {
              icon: (
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                  <path d="M16 4 L28 10 L28 22 L16 28 L4 22 L4 10 Z" stroke="#c9a052" strokeWidth="1.5"/>
                  <circle cx="16" cy="16" r="5" stroke="#c9a052" strokeWidth="1.5"/>
                </svg>
              ),
              title: 'Get Exposed to Scouts',
              body: 'We run dedicated showcase events attended by scouts from leagues across Europe.',
            },
            {
              icon: (
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                  <path d="M8 28 L8 14 M16 28 L16 8 M24 28 L24 18" stroke="#c9a052" strokeWidth="2" strokeLinecap="round"/>
                  <circle cx="16" cy="4" r="3" stroke="#c9a052" strokeWidth="1.5"/>
                </svg>
              ),
              title: 'Full Career Management',
              body: 'Contract negotiations, transfer coordination, agent representation — all under one roof.',
            },
          ].map((v, i) => (
            <div
              key={v.title}
              style={{
                padding: '2.5rem',
                borderRight: i < 2 ? '1px solid #1e1e1c' : 'none',
              }}
            >
              <div style={{ marginBottom: '1rem' }}>{v.icon}</div>
              <h3 style={{ fontWeight: 600, fontSize: '1.05rem', marginBottom: '0.6rem', color: '#f0ede6' }}>{v.title}</h3>
              <p style={{ color: '#6a6460', fontSize: '0.88rem', lineHeight: 1.65, margin: 0 }}>{v.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ──────────────── PLAYER REPRESENTATION ──────────────── */}
      <section
        id="representation"
        style={{
          padding: '7rem 2.5rem',
          background: '#0f0f0e',
          borderTop: '1px solid #1a1a18',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div style={{ maxWidth: '1200px', margin: '0 auto', position: 'relative' }}>
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <span className="section-label" style={{ display: 'block', textAlign: 'center' }}>Player Representation</span>
            <h2 className="bebas" style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', lineHeight: 0.95, margin: '0 0 1rem' }}>
              WE REPRESENT <span className="gold">FOOTBALL TALENTS</span>
            </h2>
            <p className="bebas gold" style={{ fontSize: 'clamp(1rem, 1.6vw, 1.25rem)', letterSpacing: '0.3em' }}>
              ON &nbsp;AND&nbsp; OFF &nbsp;THE&nbsp; PITCH
            </p>
            <p style={{ color: '#8a847a', fontSize: '0.92rem', maxWidth: '620px', margin: '1.5rem auto 0', lineHeight: 1.7 }}>
              A full-service, selective agency for professional and semi-professional footballers.
              We handle the business of your career so you keep your focus on the game — and we do
              it for a limited roster, not a catalogue.
            </p>
          </div>

          <div
            className="program-grid"
            style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem', marginBottom: '3.5rem' }}
          >
            {[
              {
                icon: (
                  <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
                    <rect x="6" y="5" width="20" height="24" stroke="#c9a052" strokeWidth="1.5"/>
                    <path d="M10 11 H22 M10 15 H22 M10 19 H18" stroke="#c9a052" strokeWidth="1.3" strokeLinecap="round"/>
                    <path d="M19 22 L22 25 L26 20" stroke="#c9a052" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
                  </svg>
                ),
                title: 'Contracts',
                body: 'Negotiation, review and renewal of playing contracts — bonus structures, release clauses, image-rights wording.',
              },
              {
                icon: (
                  <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
                    <path d="M4 16 L14 16 M10 12 L14 16 L10 20" stroke="#c9a052" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M28 16 L18 16 M22 12 L18 16 L22 20" stroke="#c9a052" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
                    <circle cx="16" cy="6" r="2.5" stroke="#c9a052" strokeWidth="1.4"/>
                    <circle cx="16" cy="26" r="2.5" stroke="#c9a052" strokeWidth="1.4"/>
                  </svg>
                ),
                title: 'Transfers',
                body: 'Moves, loans and trials coordinated end-to-end. Club shortlisting, approach, due diligence, travel, paperwork.',
              },
              {
                icon: (
                  <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
                    <path d="M4 26 L10 18 L16 22 L22 10 L28 14" stroke="#c9a052" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
                    <circle cx="22" cy="10" r="2" fill="#c9a052"/>
                  </svg>
                ),
                title: 'Career Planning',
                body: 'Multi-year career roadmap. Which league, which role, which contract window — aligned with your life plan.',
              },
              {
                icon: (
                  <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
                    <circle cx="16" cy="12" r="5" stroke="#c9a052" strokeWidth="1.5"/>
                    <path d="M6 27 C8 21 12 19 16 19 C20 19 24 21 26 27" stroke="#c9a052" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
                  </svg>
                ),
                title: 'Personal Brand',
                body: 'Social presence, media appearances, sponsorship and commercial deals — built carefully, kept on-message.',
              },
              {
                icon: (
                  <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
                    <path d="M16 5 C10 5 6 11 10 17 L16 27 L22 17 C26 11 22 5 16 5 Z" stroke="#c9a052" strokeWidth="1.5" fill="none"/>
                    <circle cx="16" cy="13" r="3" stroke="#c9a052" strokeWidth="1.4"/>
                  </svg>
                ),
                title: 'Wellbeing',
                body: 'Sports psychologist, nutrition, mental health. A player who is okay off the pitch performs on it.',
              },
              {
                icon: (
                  <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
                    <rect x="5" y="9" width="22" height="16" rx="2" stroke="#c9a052" strokeWidth="1.5"/>
                    <path d="M12 9 V6 H20 V9" stroke="#c9a052" strokeWidth="1.5" fill="none"/>
                    <path d="M5 16 H27" stroke="#c9a052" strokeWidth="1.2"/>
                  </svg>
                ),
                title: 'Off-pitch Support',
                body: 'Legal, financial, tax, relocation, housing, family logistics — handled by specialists we trust.',
              },
            ].map((service) => (
              <div key={service.title} className="program-card">
                <div style={{ marginBottom: '1.25rem' }}>{service.icon}</div>
                <h3 style={{ fontWeight: 600, fontSize: '1.15rem', marginBottom: '0.6rem', color: '#f0ede6', letterSpacing: '0.02em' }}>{service.title}</h3>
                <p style={{ color: '#8a847a', fontSize: '0.88rem', lineHeight: 1.7, margin: 0 }}>{service.body}</p>
              </div>
            ))}
          </div>

          <div style={{
            background: '#0a0a09',
            border: '1px solid #1e1e1c',
            padding: '2.5rem',
            display: 'grid',
            gridTemplateColumns: '1fr auto',
            gap: '2rem',
            alignItems: 'center',
          }} className="cta-inner">
            <div>
              <div className="bebas gold" style={{ fontSize: '0.9rem', letterSpacing: '0.22em', marginBottom: '0.5rem' }}>
                Strategic Advisory
              </div>
              <h3 className="bebas" style={{ fontSize: 'clamp(1.6rem, 3vw, 2.4rem)', lineHeight: 1, margin: 0 }}>
                FIND A NEW CLUB. <span className="gold">STRENGTHEN YOUR GAME.</span>
              </h3>
              <p style={{ color: '#6a6460', fontSize: '0.9rem', marginTop: '0.75rem', maxWidth: '560px', lineHeight: 1.6 }}>
                Serious inquiries only. Share your profile and current contract situation, and we will come back with a short honest answer — fit, not fit, or let's talk.
              </p>
            </div>
            <a href="#apply" className="btn-gold" style={{ flexShrink: 0 }}>Request Evaluation</a>
          </div>
        </div>
      </section>
      <section id="spartan" className="spartan-section">
        <div className="spartan-bg" />
        <div className="spartan-overlay" />
        <span className="spartan-watermark bebas">SPARTAN</span>

        {/* Spartan warrior accent */}
        <img
          src="/images/spartan-warrior.jpg"
          alt=""
          aria-hidden="true"
          className="spartan-warrior"
        />

        <div className="spartan-inner">
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.75rem',
            padding: '0.5rem 1rem',
            background: 'rgba(168,50,30,0.15)',
            border: '1px solid rgba(168,50,30,0.5)',
            marginBottom: '1.75rem',
          }}>
            <span style={{ width: '6px', height: '6px', background: '#a8321e', borderRadius: '50%' }} />
            <span style={{ fontSize: '0.7rem', letterSpacing: '0.22em', textTransform: 'uppercase', color: '#e07a64', fontWeight: 600 }}>
              Selective · 5–10 players per cycle · up to 3 months
            </span>
          </div>

          <div className="bebas gold" style={{ fontSize: '0.9rem', letterSpacing: '0.3em', marginBottom: '0.5rem' }}>
            ATOMIC PERFORMANCE PROGRAM · BUILT FOR TALENTS
          </div>
          <h2 className="bebas" style={{
            fontSize: 'clamp(3rem, 8vw, 7rem)',
            lineHeight: 0.9,
            margin: '0 0 1.5rem',
            letterSpacing: '0.02em',
          }}>
            THE <span className="gold">SPARTAN</span><br />
            REGIME
          </h2>

          <p style={{
            fontSize: '1.15rem',
            color: '#c9c2b5',
            maxWidth: '720px',
            lineHeight: 1.7,
            fontWeight: 300,
            marginBottom: '2rem',
          }}>
            Our internal development module. Not a youth academy, not a camp — a selective,
            premium performance cycle for players already inside the professional system.
            Individual plan, measurable targets, everything aligned with the player's
            club workload.
          </p>

          <div className="quote-strike" style={{ marginBottom: '3.5rem' }}>
            "We do not train talent. We train habits. Talent is what remains
            <span className="gold"> after the discipline is built.</span>"
          </div>

          {/* ── Program Framework: the 4-phase Process ── */}
          <div style={{ marginBottom: '4rem' }}>
            <span className="section-label">Program Framework — The Process</span>
            <h3 className="bebas" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', lineHeight: 1, margin: '0 0 2rem' }}>
              FOUR <span className="gold">PHASES.</span> ONE CYCLE.
            </h3>
            <div
              className="spartan-pillars"
              style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.25rem' }}
            >
              {[
                {
                  num: 'I',
                  title: 'Individual Diagnostics',
                  body: 'Physical status, technical-tactical profile, training workload, full injury history. No plan is written until the player is measured.',
                },
                {
                  num: 'II',
                  title: 'Individual Plan',
                  body: 'Strength, explosiveness, speed, recovery, nutrition, mental preparation. One player, one program — not a class of twenty.',
                },
                {
                  num: 'III',
                  title: 'Match Integration',
                  body: 'How our work fits around the player\'s club obligations. Load management with the club staff. No conflict, no overtraining.',
                },
                {
                  num: 'IV',
                  title: 'Review & Next Step',
                  body: 'Evaluation at the end of the cycle. Outcomes measured against the diagnostics. Honest decision on whether to continue.',
                },
              ].map((p) => (
                <div key={p.num} className="spartan-pillar">
                  <span className="num bebas">{p.num}</span>
                  <h3 style={{ fontSize: '1.05rem', fontWeight: 600, marginBottom: '0.7rem', color: '#f0ede6', letterSpacing: '0.02em' }}>
                    {p.title}
                  </h3>
                  <p style={{ color: '#8a847a', fontSize: '0.85rem', lineHeight: 1.65, margin: 0 }}>
                    {p.body}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* ── Spartan pillars (existing) ── */}
          <div
            className="spartan-pillars"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: '1.25rem',
              marginBottom: '4rem',
            }}
          >
            {[
              {
                num: '01',
                title: 'Iron Physical Base',
                body: 'Strength, speed, endurance, mobility — all measured, all tracked, all improved. Not a generic conditioning block.',
              },
              {
                num: '02',
                title: 'Tactical Discipline',
                body: 'Video room every morning. Positional drills every afternoon. Players who think faster than they run.',
              },
              {
                num: '03',
                title: 'Mental Fortitude',
                body: 'Pressure drills, weekly performance reviews, sports psychologist on-site. Character is built under load.',
              },
              {
                num: '04',
                title: 'Zero Compromise',
                body: 'Curfew. Nutrition plan. Attendance tracked. Players who cannot keep the standard do not stay in the program.',
              },
            ].map((p) => (
              <div key={p.num} className="spartan-pillar">
                <span className="num bebas">{p.num}</span>
                <h3 style={{ fontSize: '1.05rem', fontWeight: 600, marginBottom: '0.7rem', color: '#f0ede6', letterSpacing: '0.02em' }}>
                  {p.title}
                </h3>
                <p style={{ color: '#8a847a', fontSize: '0.85rem', lineHeight: 1.65, margin: 0 }}>
                  {p.body}
                </p>
              </div>
            ))}
          </div>

          {/* ── This is not for everyone ── */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '2rem',
            marginBottom: '4rem',
            background: 'rgba(10,10,9,0.7)',
            border: '1px solid #1e1e1c',
            padding: '2.25rem',
          }} className="about-grid">
            <div>
              <div className="bebas" style={{ fontSize: 'clamp(1.4rem, 2.4vw, 2rem)', letterSpacing: '0.02em', marginBottom: '0.75rem' }}>
                THIS IS <span className="gold">NOT FOR EVERYONE</span>
              </div>
              <p style={{ color: '#8a847a', fontSize: '0.9rem', lineHeight: 1.7, margin: 0 }}>
                Honest filter up front — the program has one objective, and that is results.
                We are not a kids' academy. We are not a trial week. We are not a marketing exercise.
              </p>
            </div>
            <div>
              <div style={{ fontSize: '0.72rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: '#c9a052', fontWeight: 600, marginBottom: '0.75rem' }}>
                Eligibility
              </div>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {[
                  { label: 'Multiple years inside a professional football academy', ok: true },
                  { label: 'Priority for players with a pro contract or senior-team entry', ok: true },
                  { label: 'Not for beginners or children', ok: false },
                  { label: 'Not for players without an academy background', ok: false },
                ].map((e) => (
                  <li key={e.label} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem', fontSize: '0.85rem', color: e.ok ? '#c9c2b5' : '#6a6460' }}>
                    <span style={{
                      width: '16px', height: '16px', flexShrink: 0, marginTop: '2px',
                      display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                      border: `1px solid ${e.ok ? '#c9a052' : '#5c5750'}`,
                      color: e.ok ? '#c9a052' : '#5c5750',
                      fontSize: '0.7rem', fontWeight: 700,
                    }}>
                      {e.ok ? '✓' : '×'}
                    </span>
                    {e.label}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Daily schedule preview */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem', alignItems: 'start' }} className="about-grid">
            <div>
              <span className="section-label">A Day in the Regime</span>
              <h3 className="bebas" style={{ fontSize: 'clamp(1.8rem, 3vw, 2.6rem)', lineHeight: 1, marginBottom: '1.25rem' }}>
                STRUCTURED.<br />
                INTENSE.<br />
                <span className="gold">RELENTLESS.</span>
              </h3>
              <p style={{ color: '#8a847a', fontSize: '0.9rem', lineHeight: 1.7, marginBottom: '1.5rem' }}>
                Every hour has a purpose. Every session has a target. Every player
                is measured against their last session — not against the others.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.85rem', color: '#9a9388' }}>
                {[
                  '5–10 players per cycle · up to 3 months',
                  'Pro-level facility access',
                  'Individual progression tracking',
                  'Workload aligned with club schedule',
                  'Sports psychology support',
                ].map((f) => (
                  <div key={f} style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                    <span style={{ width: '6px', height: '6px', background: '#c9a052', borderRadius: '50%' }} />
                    {f}
                  </div>
                ))}
              </div>
              <div style={{ marginTop: '1.75rem' }}>
                <img
                  src="/images/tactics-board.jpg"
                  alt="Player with tactical board on pitch"
                  style={{ width: '100%', display: 'block', aspectRatio: '5/3', objectFit: 'cover', filter: 'grayscale(0.3) contrast(1.05)', border: '1px solid #1e1e1c' }}
                />
                <div style={{ fontSize: '0.72rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: '#5c5750', marginTop: '0.5rem' }}>
                  Match integration · video & tactical
                </div>
              </div>
              <div style={{ marginTop: '2rem' }}>
                <a href="#apply" className="btn-gold">Request Evaluation</a>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {[
                { t: '05:30', a: 'Wake & Weigh-in', s: 'Biometrics logged before breakfast.', i: 'Mandatory' },
                { t: '06:00', a: 'Conditioning Block', s: 'Speed, plyometrics, core.', i: 'Max Effort' },
                { t: '09:00', a: 'Video Analysis', s: 'Previous session breakdown.', i: 'Cognitive' },
                { t: '11:00', a: 'Technical Session', s: 'Position-specific drills.', i: 'Skill' },
                { t: '15:00', a: 'Tactical Session', s: 'Full-pitch game situations.', i: 'Tactical' },
                { t: '18:30', a: 'Recovery & Review', s: 'Cryotherapy · one-on-one coach debrief.', i: 'Recovery' },
              ].map((d) => (
                <div key={d.t} className="spartan-daily">
                  <div className="time">{d.t}</div>
                  <div className="activity">
                    {d.a}
                    <small>{d.s}</small>
                  </div>
                  <div className="intensity">{d.i}</div>
                </div>
              ))}
            </div>
          </div>

          {/* ── Closer: From the drill to the deal ── */}
          <div style={{
            marginTop: '4rem',
            padding: '2.25rem 2rem',
            borderTop: '1px solid #c9a052',
            borderBottom: '1px solid #c9a052',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '2rem',
            flexWrap: 'wrap',
          }}>
            <div className="bebas" style={{ fontSize: 'clamp(1.6rem, 3.4vw, 2.6rem)', letterSpacing: '0.08em', lineHeight: 1 }}>
              FROM THE DRILL <span className="gold">TO THE DEAL.</span>
            </div>
            <a href="#apply" className="btn-gold" style={{ flexShrink: 0 }}>Apply for the Next Cycle</a>
          </div>
        </div>
      </section>

      {/* ──────────────── LOCATIONS / MARKETS ──────────────── */}
      <section
        id="locations"
        style={{
          padding: '7rem 2.5rem',
          background: '#0c0c0b',
          borderTop: '1px solid #1a1a18',
        }}
      >
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ marginBottom: '3.5rem' }}>
            <span className="section-label">Locations &amp; Markets</span>
            <h2 className="bebas" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', lineHeight: 0.95, marginBottom: '0.75rem' }}>
              WHERE <span className="gold">WE OPERATE</span>
            </h2>
            <p style={{ color: '#6a6460', fontSize: '0.92rem', maxWidth: '560px', lineHeight: 1.65 }}>
              Registered in Zagreb. Active across Central Europe, the Balkans and the
              German-speaking markets. A tight footprint, serviced in person.
            </p>
          </div>

          <div
            className="program-grid"
            style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}
          >
            {[
              { flag: 'HR', name: 'Croatia', role: 'HQ · HNL, Prva NL', cities: 'Zagreb · Rijeka · Split' },
              { flag: 'SI', name: 'Slovenia', role: 'PrvaLiga partners', cities: 'Ljubljana · Domžale' },
              { flag: 'AT', name: 'Austria', role: 'Bundesliga · 2.Liga', cities: 'Vienna · Linz · Salzburg' },
              { flag: 'DE', name: 'Germany', role: 'Regional · 3.Liga', cities: 'Munich · Frankfurt' },
              { flag: 'CH', name: 'Switzerland', role: 'Super League · Challenge', cities: 'Zürich · Basel' },
              { flag: 'BA', name: 'Bosnia &amp; Herzegovina', role: 'Premijer Liga', cities: 'Sarajevo · Mostar' },
              { flag: 'RS', name: 'Serbia', role: 'SuperLiga scouting', cities: 'Belgrade · Novi Sad' },
              { flag: 'MK', name: 'N. Macedonia', role: 'First League', cities: 'Skopje' },
              { flag: 'SK', name: 'Slovakia', role: 'Fortuna Liga partners', cities: 'Žilina · Bratislava' },
            ].map((loc) => (
              <div key={loc.name} style={{
                background: '#111110',
                border: '1px solid #1e1e1c',
                padding: '1.5rem',
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                transition: 'border-color 0.25s',
              }}>
                <div style={{
                  width: '46px', height: '46px',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  background: '#1a1a18',
                  border: '1px solid #c9a052',
                  color: '#c9a052',
                  fontFamily: "'Bebas Neue', sans-serif",
                  letterSpacing: '0.08em',
                  flexShrink: 0,
                }}>{loc.flag}</div>
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontWeight: 600, color: '#f0ede6', fontSize: '0.95rem', marginBottom: '0.15rem' }} dangerouslySetInnerHTML={{ __html: loc.name }} />
                  <div style={{ fontSize: '0.74rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: '#c9a052', marginBottom: '0.15rem' }}>{loc.role}</div>
                  <div style={{ fontSize: '0.78rem', color: '#6a6460' }}>{loc.cities}</div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '3rem' }}>
            <a href="#apply" className="btn-outline">Find a New Club</a>
          </div>
        </div>
      </section>

      {/* ──────────────── ATOMIC STANDARDS ──────────────── */}
      <section
        id="standards"
        style={{
          padding: '7rem 2.5rem',
          background: '#0f0f0e',
          borderTop: '1px solid #1a1a18',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <span
          className="bebas"
          style={{
            position: 'absolute',
            fontSize: 'clamp(6rem, 18vw, 18rem)',
            color: 'transparent',
            WebkitTextStroke: '1px rgba(201,160,82,0.05)',
            right: '-1rem', bottom: '-2rem',
            pointerEvents: 'none', userSelect: 'none',
            letterSpacing: '0.02em',
          }}
        >
          STANDARDS
        </span>

        <div style={{ maxWidth: '1200px', margin: '0 auto', position: 'relative' }}>
          <div style={{ maxWidth: '820px', marginBottom: '4rem' }}>
            <span className="section-label">Atomic Standards</span>
            <h2 className="bebas" style={{ fontSize: 'clamp(2.5rem, 5.5vw, 4.5rem)', lineHeight: 0.95, marginBottom: '1.25rem' }}>
              WHAT WE <span className="gold">STAND BEHIND</span>
            </h2>
            <p style={{ color: '#9a9388', fontSize: '1rem', lineHeight: 1.7, fontWeight: 300 }}>
              A short manifesto. No fluff, no slogans we cannot back up —
              the firm commitments behind our work.
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '0',
            border: '1px solid #1e1e1c',
          }} className="program-grid">
            {[
              {
                num: '01',
                title: 'Selection over scale.',
                body: 'A limited roster by design. We take on players we believe we can meaningfully help — and we decline the rest, politely, in writing.',
              },
              {
                num: '02',
                title: 'Individual plans, not templates.',
                body: 'Every performance and career plan is written for the specific player. Copy-pasted programs do not leave this office.',
              },
              {
                num: '03',
                title: 'Measured, not narrated.',
                body: 'Progress is tracked against the initial diagnostic. If a number does not move, we change the plan — not the story.',
              },
              {
                num: '04',
                title: 'On the pitch and off.',
                body: 'Performance, contracts, wellbeing, relocation. We take responsibility for the full picture, or we take responsibility for none of it.',
              },
              {
                num: '05',
                title: 'Licensed, accountable, on record.',
                body: 'UEFA-registered agents, sports lawyers on staff, written agreements from day one. No handshakes, no grey zones.',
              },
              {
                num: '06',
                title: 'Honest exit.',
                body: 'If a player should not continue, we say so. A clean parting beats a misaligned continuation — every time.',
              },
            ].map((s, i) => (
              <div key={s.num} style={{
                padding: '2rem 2.25rem',
                borderRight: i % 2 === 0 ? '1px solid #1e1e1c' : 'none',
                borderBottom: i < 4 ? '1px solid #1e1e1c' : 'none',
              }}>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '1rem', marginBottom: '0.6rem' }}>
                  <span className="bebas" style={{ fontSize: '1.6rem', color: '#c9a052', lineHeight: 1 }}>{s.num}</span>
                  <h3 style={{ fontSize: '1.05rem', fontWeight: 600, color: '#f0ede6', margin: 0, letterSpacing: '0.01em' }}>{s.title}</h3>
                </div>
                <p style={{ color: '#7a7470', fontSize: '0.88rem', lineHeight: 1.7, margin: 0 }}>{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ──────────────── PROGRAMS ──────────────── */}
      <section
        id="programs"
        style={{
          padding: '7rem 2.5rem',
          background: '#0f0f0e',
          borderTop: '1px solid #1a1a18',
        }}
      >
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '4rem', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <span className="section-label">What We Offer</span>
              <h2 className="bebas" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', lineHeight: 0.95, margin: 0 }}>
                OUR <span className="gold">PROGRAMS</span>
              </h2>
            </div>
            <p style={{ color: '#6a6460', fontSize: '0.88rem', maxWidth: '320px', lineHeight: 1.6 }}>
              Every program is built around one goal: giving you measurable progress
              and real opportunities.
            </p>
          </div>

          <div
            className="program-grid"
            style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}
          >
            {[
              {
                number: '01',
                title: 'Football Academy',
                tag: 'Long-term · 10 months',
                desc: 'Year-round structured development program for serious players aged 14–22. Three training sessions per week at professional facilities, with dedicated coaches for technical, tactical, physical, and mental conditioning.',
                includes: ['Weekly technical sessions', 'Physical conditioning & testing', 'Video analysis & tactical work', 'Mental performance coaching', 'Monthly progress reports'],
              },
              {
                number: '02',
                title: 'International Camps',
                tag: 'Short-term · 5–14 days',
                desc: 'Intensive residential camps in Croatia, Austria, and Slovenia. Train alongside players from multiple countries, gain international exposure, and receive structured feedback from UEFA-licensed coaches.',
                includes: ['Daily double sessions', 'International opponents', 'Professional facility access', 'Video highlight production', 'Certificate of completion'],
              },
              {
                number: '03',
                title: 'Career Management',
                tag: 'Ongoing · Full representation',
                desc: 'Full agency representation for professional and semi-professional players. We handle every aspect of your career off the pitch so you can focus entirely on performing.',
                includes: ['Contract negotiation', 'Transfer coordination', 'Club scouting & outreach', 'Legal & financial guidance', 'Media & image management'],
              },
              {
                number: '04',
                title: 'Exposure & Scouting',
                tag: 'Event-based · Quarterly',
                desc: 'Dedicated showcase events, scouting tournaments, and direct introductions to clubs. Our network spans 12 countries — your performance gets seen by the right people.',
                includes: ['Scouting tournament entry', 'Showcase event invitations', 'Club introductions & trials', 'Highlight reel distribution', 'Scout network access (40+ clubs)'],
              },
            ].map((p) => (
              <div key={p.number} className="program-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                  <span className="bebas" style={{ fontSize: '3rem', color: 'rgba(201,160,82,0.2)', lineHeight: 1 }}>{p.number}</span>
                  <span style={{
                    fontSize: '0.68rem', letterSpacing: '0.1em', textTransform: 'uppercase',
                    color: '#c9a052', background: 'rgba(201,160,82,0.1)',
                    padding: '0.3rem 0.75rem', fontWeight: 500,
                  }}>
                    {p.tag}
                  </span>
                </div>
                <h3 className="bebas" style={{ fontSize: '1.9rem', letterSpacing: '0.04em', marginBottom: '0.75rem', color: '#f0ede6' }}>
                  {p.title}
                </h3>
                <p style={{ color: '#6a6460', fontSize: '0.88rem', lineHeight: 1.65, marginBottom: '1.5rem' }}>{p.desc}</p>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                  {p.includes.map((item) => (
                    <li key={item} style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.83rem', color: '#9a9388' }}>
                      <span style={{ width: '4px', height: '4px', background: '#c9a052', borderRadius: '50%', flexShrink: 0 }} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ──────────────── VISUAL BAND (Action shot) ──────────────── */}
      <section
        style={{
          position: 'relative',
          height: 'clamp(320px, 45vw, 520px)',
          backgroundImage: "url('/images/tackle.jpg')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          borderTop: '1px solid #1a1a18',
          borderBottom: '1px solid #1a1a18',
        }}
      >
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(90deg, rgba(12,12,11,0.88) 0%, rgba(12,12,11,0.5) 60%, rgba(12,12,11,0.2) 100%)',
        }} />
        <div style={{
          position: 'relative',
          maxWidth: '1200px',
          margin: '0 auto',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '0 2.5rem',
        }}>
          <span className="section-label">Built for the Duel</span>
          <h3 className="bebas" style={{ fontSize: 'clamp(2rem, 4vw, 3.4rem)', margin: 0, lineHeight: 0.95, maxWidth: '620px' }}>
            FOOTBALL IS DECIDED IN THE<br />
            <span className="gold">MOMENTS OTHERS AVOID.</span>
          </h3>
        </div>
      </section>

      {/* ──────────────── CTA BAND 1 ──────────────── */}
      <section className="cta-band" style={{ padding: '4rem 2.5rem' }}>
        <div
          className="cta-inner"
          style={{
            maxWidth: '1200px',
            margin: '0 auto',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '2rem',
            flexWrap: 'wrap',
          }}
        >
          <div>
            <h3 className="bebas" style={{ fontSize: '2.2rem', margin: '0 0 0.3rem', letterSpacing: '0.04em' }}>
              READY TO START YOUR <span className="gold">PROFESSIONAL JOURNEY?</span>
            </h3>
            <p style={{ color: '#6a6460', fontSize: '0.88rem', margin: 0 }}>
              Applications open year-round. Limited spots per intake.
            </p>
          </div>
          <div style={{ display: 'flex', gap: '1rem', flexShrink: 0 }}>
            <a href="#apply" className="btn-gold">Apply Now</a>
            <a href="#contact" className="btn-outline">Contact Us</a>
          </div>
        </div>
      </section>

      {/* ──────────────── PLAYERS ──────────────── */}
      <section
        id="players"
        style={{
          padding: '7rem 2.5rem',
          background: '#0c0c0b',
        }}
      >
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ marginBottom: '4rem' }}>
            <span className="section-label">Current Roster</span>
            <h2 className="bebas" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', lineHeight: 0.95, marginBottom: '0.75rem' }}>
              OUR <span className="gold">PLAYERS</span>
            </h2>
            <p style={{ color: '#6a6460', fontSize: '0.88rem', maxWidth: '480px', lineHeight: 1.6 }}>
              Real players. Real profiles. Every athlete we represent has a verified
              Transfermarkt profile and a documented development history.
            </p>
          </div>

          <div
            className="player-grid"
            style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem' }}
          >
            {[
              {
                name: 'Luka Bradarić',
                position: 'Central Midfielder',
                born: 2003,
                height: '181 cm',
                weight: '76 kg',
                nationality: 'CRO',
                club: 'NK Istra 1961',
                img: '/images/duel.jpg',
                stats: [{ l: 'Appearances', v: '34' }, { l: 'Goals', v: '7' }, { l: 'Assists', v: '11' }],
                tm: 'https://www.transfermarkt.com',
              },
              {
                name: 'Stefan Varga',
                position: 'Centre-Back',
                born: 2002,
                height: '188 cm',
                weight: '82 kg',
                nationality: 'SVK',
                club: 'MŠK Žilina B',
                img: '/images/boot-ball.jpg',
                stats: [{ l: 'Appearances', v: '28' }, { l: 'Clearances', v: '94' }, { l: 'Cards', v: '3Y/0R' }],
                tm: 'https://www.transfermarkt.com',
              },
              {
                name: 'Matej Horvat',
                position: 'Right Winger',
                born: 2004,
                height: '176 cm',
                weight: '70 kg',
                nationality: 'SLO',
                club: 'NK Domžale U21',
                img: '/images/tackle.jpg',
                stats: [{ l: 'Appearances', v: '19' }, { l: 'Goals', v: '9' }, { l: 'Dribbles', v: '3.2/g' }],
                tm: 'https://www.transfermarkt.com',
              },
              {
                name: 'Benedikt Rauer',
                position: 'Defensive Midfielder',
                born: 2001,
                height: '184 cm',
                weight: '79 kg',
                nationality: 'AUT',
                club: 'FC Juniors OÖ',
                img: '/images/training.jpg',
                stats: [{ l: 'Appearances', v: '41' }, { l: 'Duels Won', v: '67%' }, { l: 'Passes/g', v: '52.4' }],
                tm: 'https://www.transfermarkt.com',
              },
              {
                name: 'Tomislav Šarić',
                position: 'Striker',
                born: 2000,
                height: '186 cm',
                weight: '84 kg',
                nationality: 'BIH',
                club: 'HNK Gorica',
                img: '/images/stadium-night.jpg',
                stats: [{ l: 'Appearances', v: '38' }, { l: 'Goals', v: '17' }, { l: 'xG', v: '14.3' }],
                tm: 'https://www.transfermarkt.com',
              },
              {
                name: 'Nikola Petrov',
                position: 'Left Back',
                born: 2003,
                height: '179 cm',
                weight: '73 kg',
                nationality: 'MKD',
                club: 'FK Vardar',
                img: '/images/pitch-aerial.jpg',
                stats: [{ l: 'Appearances', v: '26' }, { l: 'Assists', v: '6' }, { l: 'Tackles/g', v: '2.8' }],
                tm: 'https://www.transfermarkt.com',
              },
              {
                name: 'Ante Grgić',
                position: 'Goalkeeper',
                born: 2002,
                height: '192 cm',
                weight: '88 kg',
                nationality: 'CRO',
                club: 'NK Osijek U21',
                img: '/images/duel.jpg',
                stats: [{ l: 'Clean Sheets', v: '11' }, { l: 'Save Rate', v: '73.4%' }, { l: 'Claims', v: '38' }],
                tm: 'https://www.transfermarkt.com',
              },
              {
                name: 'Domagoj Krišto',
                position: 'Attacking Mid',
                born: 2005,
                height: '174 cm',
                weight: '68 kg',
                nationality: 'CRO',
                club: 'NK Zagreb Youth',
                img: '/images/training.jpg',
                stats: [{ l: 'Appearances', v: '22' }, { l: 'Key Passes', v: '2.9/g' }, { l: 'Goals', v: '8' }],
                tm: 'https://www.transfermarkt.com',
              },
            ].map((player) => (
              <div key={player.name} className="player-card">
                <div style={{ position: 'relative', overflow: 'hidden' }}>
                  <img
                    src={player.img}
                    alt={player.name}
                    style={{ width: '100%', display: 'block', aspectRatio: '3/3.2', objectFit: 'cover', filter: 'grayscale(0.25) contrast(1.05)' }}
                  />
                  <div style={{
                    position: 'absolute', top: '0.75rem', left: '0.75rem',
                    background: 'rgba(12,12,11,0.85)',
                    backdropFilter: 'blur(4px)',
                    padding: '0.2rem 0.6rem',
                    fontSize: '0.65rem',
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    color: '#c9a052',
                    fontWeight: 600,
                  }}>
                    {player.nationality}
                  </div>
                </div>
                <div style={{ padding: '1.25rem' }}>
                  <div style={{ fontSize: '0.68rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: '#5c5750', marginBottom: '0.3rem' }}>
                    {player.position}
                  </div>
                  <h4 style={{ fontWeight: 600, fontSize: '0.95rem', marginBottom: '0.25rem', color: '#f0ede6' }}>
                    {player.name}
                  </h4>
                  <div style={{ fontSize: '0.75rem', color: '#5c5750', marginBottom: '1rem' }}>
                    b.{player.born} · {player.height} · {player.weight} · <span style={{ color: '#7a7470' }}>{player.club}</span>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', marginBottom: '1rem' }}>
                    {player.stats.map((s) => (
                      <div key={s.l} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem' }}>
                        <span style={{ color: '#5c5750' }}>{s.l}</span>
                        <span style={{ color: '#c9a052', fontWeight: 600 }}>{s.v}</span>
                      </div>
                    ))}
                  </div>
                  <a href={player.tm} target="_blank" rel="noopener noreferrer" className="transfermarkt-link">
                    Transfermarkt Profile →
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ──────────────── SUCCESS / CASE STORIES ──────────────── */}
      <section
        id="success"
        style={{
          padding: '7rem 2.5rem',
          background: '#0f0f0e',
          borderTop: '1px solid #1a1a18',
        }}
      >
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ marginBottom: '3.5rem' }}>
            <span className="section-label">Success &amp; Case Stories</span>
            <h2 className="bebas" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', lineHeight: 0.95, marginBottom: '0.75rem' }}>
              OUTCOMES <span className="gold">ON RECORD</span>
            </h2>
            <p style={{ color: '#6a6460', fontSize: '0.92rem', maxWidth: '560px', lineHeight: 1.65 }}>
              Transfers, contract renewals, injury comebacks and position resets.
              Each case is a real player — names omitted where confidentiality applies.
            </p>
          </div>

          {/* Success stats */}
          <div
            className="stats-row"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(5, 1fr)',
              gap: '1rem',
              marginBottom: '4rem',
              border: '1px solid #1e1e1c',
            }}
          >
            {[
              { val: '23', label: 'Transfers completed' },
              { val: '31', label: 'Contract renewals' },
              { val: '7', label: 'Injury comebacks' },
              { val: '12', label: 'Markets served' },
              { val: '5', label: 'Partner clubs' },
            ].map((s, i) => (
              <div key={s.label} style={{ padding: '1.75rem 1.25rem', borderRight: i < 4 ? '1px solid #1e1e1c' : 'none', textAlign: 'center' }}>
                <div className="bebas" style={{ fontSize: 'clamp(2rem, 3.5vw, 3rem)', color: '#c9a052', lineHeight: 1 }}>{s.val}</div>
                <div style={{ fontSize: '0.7rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: '#5c5750', marginTop: '0.4rem' }}>
                  {s.label}
                </div>
              </div>
            ))}
          </div>

          {/* Case stories: Situation / Atomic focus / Outcome */}
          <div
            className="program-grid"
            style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1.5rem', marginBottom: '3.5rem' }}
          >
            {[
              {
                tag: 'Transfer',
                situation: 'Talent stuck on the bench. Senior squad, no minutes, contract running down. Agent from previous agency unresponsive.',
                focus: 'Short APP cycle to rebuild match sharpness, then a targeted short-list of three clubs where playing time was realistic.',
                outcome: '4-month loan secured in a top-division abroad. 28 appearances, extended a year later.',
              },
              {
                tag: 'Comeback',
                situation: 'Post-injury return. ACL reconstruction, six months off. Asymmetrical loading, fear of re-injury, lost explosive metrics.',
                focus: 'Individual diagnostics led by physio + performance coach. Progressive return-to-play plan matched with club\'s medical team.',
                outcome: 'Full match minutes at 10 weeks. Sprint peak 98% of pre-injury baseline by month 4.',
              },
              {
                tag: 'First Contract',
                situation: 'Academy graduate, no professional contract, one season window left before release. Two clubs interested but hesitant.',
                focus: 'Performance block plus a tight video portfolio highlighting positional decision-making. Direct introductions by our scouting lead.',
                outcome: 'Three-year pro contract with a top-flight club. Debuted in the league cup within the first two months.',
              },
              {
                tag: 'Position Reset',
                situation: 'Full-back asked to play as wing-back in a system that did not suit him. Stats falling, confidence falling with them.',
                focus: 'Tactical profiling, a conversation with the coach, and a cycle of role-specific drills. If the club would not move, we would.',
                outcome: 'Moved to a club with the preferred system. Assists doubled in one season.',
              },
              {
                tag: 'Step Up',
                situation: 'Dominant player in a smaller league. No concrete interest from stronger leagues. Social reach minimal.',
                focus: 'Performance metrics packaged against target-league benchmarks. Outreach to 11 clubs with a tailored pitch per club.',
                outcome: 'Transfer to a stronger league within the same window. 6× transfer value increase on the move.',
              },
              {
                tag: 'Post-career',
                situation: 'Veteran nearing the end of a long career. Last contract window, unclear what comes after.',
                focus: 'Career planning well before the last game — qualification routes, coaching licenses, media partnerships.',
                outcome: 'Clean transition into a coaching role at a club we had worked with on the playing side.',
              },
            ].map((c) => (
              <div key={c.tag + c.outcome} className="program-card">
                <div style={{ fontSize: '0.68rem', letterSpacing: '0.16em', textTransform: 'uppercase', color: '#c9a052', marginBottom: '1rem', fontWeight: 600 }}>
                  {c.tag}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <div>
                    <div style={{ fontSize: '0.7rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: '#6a6460', marginBottom: '0.3rem' }}>1. Situation</div>
                    <p style={{ color: '#c9c2b5', fontSize: '0.88rem', lineHeight: 1.65, margin: 0 }}>{c.situation}</p>
                  </div>
                  <div>
                    <div style={{ fontSize: '0.7rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: '#6a6460', marginBottom: '0.3rem' }}>2. Atomic Focus</div>
                    <p style={{ color: '#c9c2b5', fontSize: '0.88rem', lineHeight: 1.65, margin: 0 }}>{c.focus}</p>
                  </div>
                  <div>
                    <div style={{ fontSize: '0.7rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: '#c9a052', marginBottom: '0.3rem' }}>3. Outcome</div>
                    <p style={{ color: '#f0ede6', fontSize: '0.9rem', lineHeight: 1.65, margin: 0, fontWeight: 500 }}>{c.outcome}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Testimonials */}
          <div
            className="program-grid"
            style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}
          >
            {[
              {
                q: 'No inflated promises. They told me upfront what was realistic, then they did exactly that. I signed with a club I would not have reached on my own.',
                name: 'L. B.',
                role: 'Central midfielder · Top-flight abroad',
              },
              {
                q: 'The diagnostics alone were worth the cycle. For the first time I had numbers that explained why my season had stalled — and a plan that fixed it.',
                name: 'S. V.',
                role: 'Centre-back · Pro contract extended',
              },
            ].map((t) => (
              <blockquote key={t.name} style={{
                margin: 0,
                background: '#0a0a09',
                border: '1px solid #1e1e1c',
                padding: '2.25rem',
                position: 'relative',
              }}>
                <div className="bebas gold" style={{ fontSize: '3rem', lineHeight: 0.8, marginBottom: '0.75rem' }}>"</div>
                <p style={{ color: '#c9c2b5', fontSize: '0.98rem', lineHeight: 1.7, margin: '0 0 1.25rem', fontStyle: 'italic' }}>
                  {t.q}
                </p>
                <div style={{ fontSize: '0.8rem', color: '#c9a052', fontWeight: 600, letterSpacing: '0.04em' }}>
                  — {t.name}
                </div>
                <div style={{ fontSize: '0.74rem', color: '#6a6460', marginTop: '0.2rem' }}>
                  {t.role}
                </div>
              </blockquote>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '3rem' }}>
            <a href="#apply" className="btn-gold">Request Evaluation</a>
          </div>
        </div>
      </section>

      {/* ──────────────── MEDIA GALLERY ──────────────── */}
      <section
        id="media"
        style={{
          padding: '6rem 2.5rem',
          background: '#0c0c0b',
          borderTop: '1px solid #1a1a18',
        }}
      >
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '3rem', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <span className="section-label">Media</span>
              <h2 className="bebas" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', lineHeight: 0.95, margin: 0 }}>
                TRAINING. <span className="gold">TRANSFERS.</span> BEHIND THE SCENES.
              </h2>
            </div>
            <p style={{ color: '#6a6460', fontSize: '0.88rem', maxWidth: '320px', lineHeight: 1.6 }}>
              Professional photo and video assets from our sessions, portraits and in-house coverage.
            </p>
          </div>

          <div
            className="media-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gridAutoRows: '180px',
              gap: '0.75rem',
            }}
          >
            {[
              { src: '/images/stadium-night.jpg', span: 'col-2 row-2', label: 'Matchnight · Stadium' },
              { src: '/images/training.jpg', span: '', label: 'Training · Conditioning' },
              { src: '/images/tactics-board.jpg', span: '', label: 'Tactics · Pre-session' },
              { src: '/images/duel.jpg', span: '', label: 'In-game · Duel' },
              { src: '/images/pitch-aerial.jpg', span: 'col-2', label: 'Aerial · Pitch' },
              { src: '/images/tackle.jpg', span: '', label: 'Challenge · Split-second' },
              { src: '/images/boot-ball.jpg', span: '', label: 'Close-up · Technique' },
            ].map((m) => (
              <figure key={m.src + m.label} className={`media-tile ${m.span}`} style={{ margin: 0, position: 'relative', overflow: 'hidden' }}>
                <img
                  src={m.src}
                  alt={m.label}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', filter: 'grayscale(0.2) contrast(1.05)', transition: 'transform 0.5s, filter 0.3s' }}
                />
                <figcaption style={{
                  position: 'absolute',
                  left: 0, right: 0, bottom: 0,
                  padding: '0.5rem 0.75rem',
                  background: 'linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.75) 100%)',
                  color: '#f0ede6',
                  fontSize: '0.7rem',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                }}>{m.label}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ──────────────── NEWS ──────────────── */}
      <section
        id="news"
        style={{
          padding: '7rem 2.5rem',
          background: '#0f0f0e',
          borderTop: '1px solid #1a1a18',
        }}
      >
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '3rem', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <span className="section-label">Latest News</span>
              <h2 className="bebas" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', lineHeight: 0.95, margin: 0 }}>
                FROM <span className="gold">THE DESK</span>
              </h2>
            </div>
            <a href="#news" className="btn-outline">All News</a>
          </div>

          <div
            className="program-grid"
            style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem' }}
          >
            {[
              {
                date: '12 Mar 2026',
                cat: 'Transfer',
                title: 'Midfielder secures top-flight loan ahead of summer window',
                body: 'After a short APP cycle focused on match sharpness and positional work, our central midfielder has signed a loan that was agreed in 72 hours from first contact.',
                img: '/images/tackle.jpg',
              },
              {
                date: '02 Mar 2026',
                cat: 'Program',
                title: 'Spring intake — 8 players selected for the Spartan Regime',
                body: 'Applications closed on 28 February. Eight players were selected from 47 applications. First diagnostics begin next Monday.',
                img: '/images/training.jpg',
              },
              {
                date: '20 Feb 2026',
                cat: 'Partnership',
                title: 'New partner club in the Austrian 2.Liga',
                body: 'A formal scouting and placement partnership was signed with an Austrian 2.Liga side, opening a regular pathway for central European players.',
                img: '/images/stadium-night.jpg',
              },
            ].map((n) => (
              <article key={n.title} className="player-card" style={{ padding: 0 }}>
                <div style={{ position: 'relative', overflow: 'hidden' }}>
                  <img src={n.img} alt={n.title} style={{ width: '100%', display: 'block', aspectRatio: '16/10', objectFit: 'cover', filter: 'grayscale(0.2) contrast(1.05)' }} />
                  <span style={{
                    position: 'absolute', top: '0.75rem', left: '0.75rem',
                    background: 'rgba(12,12,11,0.85)', backdropFilter: 'blur(4px)',
                    padding: '0.25rem 0.7rem',
                    fontSize: '0.65rem', letterSpacing: '0.12em', textTransform: 'uppercase',
                    color: '#c9a052', fontWeight: 600,
                  }}>{n.cat}</span>
                </div>
                <div style={{ padding: '1.5rem' }}>
                  <div style={{ fontSize: '0.72rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#5c5750', marginBottom: '0.5rem' }}>{n.date}</div>
                  <h4 style={{ fontSize: '1.05rem', fontWeight: 600, color: '#f0ede6', margin: '0 0 0.6rem', lineHeight: 1.3 }}>{n.title}</h4>
                  <p style={{ color: '#7a7470', fontSize: '0.85rem', lineHeight: 1.65, margin: 0 }}>{n.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ──────────────── TEAM ──────────────── */}
      <section
        id="team"
        style={{
          padding: '7rem 2.5rem',
          background: '#0f0f0e',
          borderTop: '1px solid #1a1a18',
        }}
      >
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <span className="section-label" style={{ justifySelf: 'center', display: 'block', textAlign: 'center' }}>Behind the Agency</span>
            <h2 className="bebas" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', lineHeight: 0.95 }}>
              SMALL <span className="gold">TEAM.</span> MASSIVE <span className="gold">IMPACT.</span>
            </h2>
            <p style={{ color: '#6a6460', fontSize: '0.88rem', maxWidth: '520px', margin: '1rem auto 0', lineHeight: 1.6 }}>
              Agents, performance coaches, a physio, a nutritionist and a sports psychologist —
              all with real hours inside professional clubs, not just alongside them. Certified,
              referenceable, and on the record.
            </p>
          </div>

          <div
            className="team-grid"
            style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem' }}
          >
            {[
              {
                name: 'Marko Filipović',
                role: 'Founder & Lead Agent',
                license: 'UEFA Pro · FIFA Licensed',
                bio: 'Former professional player with 12 years of agency experience. Completed 19 transfers across HNL, Austrian Bundesliga, and Swiss Super League.',
                photo: '/images/agent-male.jpg',
              },
              {
                name: 'Ana Kovačević',
                role: 'Head of Performance Program',
                license: 'UEFA A License',
                bio: 'Spent 8 years as a fitness and technical coach at NK Dinamo Zagreb youth academy. Leads the Atomic Performance Program and its individual plans.',
                photo: '/images/agent-female.jpg',
              },
              {
                name: 'Jonas Weber',
                role: 'Scouting & Recruitment',
                license: 'DFB Scout Certificate',
                bio: 'Network of 40+ clubs across DACH region and Western Balkans. Specialises in connecting players to clubs seeking specific tactical profiles.',
                photo: '',
              },
              {
                name: 'Ivan Posavec',
                role: 'Contract & Legal',
                license: 'Sports Law · Zagreb Bar',
                bio: 'Sports lawyer with a focus on football contracts, image rights, and international transfer agreements. 11 years in professional sport.',
                photo: '',
              },
              {
                name: 'Petra Blažević',
                role: 'Player Relations & Wellbeing',
                license: 'MSc Sport Psychology',
                bio: 'Single point of contact for our players and their families. Coordinates the sports psychologist, nutritionist and physio across each cycle.',
                photo: '',
              },
              {
                name: 'Damir Šimunić',
                role: 'Physical Performance',
                license: 'MSc Sports Science',
                bio: 'Performance specialist designing individualised conditioning programs. Tracks load, recovery, and long-term athletic development for every player.',
                photo: '',
              },
            ].map((m) => (
              <div key={m.name} className="team-card">
                {m.photo ? (
                  <div style={{
                    width: '110px',
                    height: '110px',
                    borderRadius: '50%',
                    margin: '0 auto 1rem',
                    overflow: 'hidden',
                    border: '1px solid #c9a052',
                  }}>
                    <img
                      src={m.photo}
                      alt={m.name}
                      style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'grayscale(0.25) contrast(1.05)' }}
                    />
                  </div>
                ) : (
                  <div style={{
                    width: '110px',
                    height: '110px',
                    borderRadius: '50%',
                    margin: '0 auto 1rem',
                    background: '#1a1a18',
                    border: '1px solid #c9a052',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: "'Bebas Neue', sans-serif",
                    fontSize: '1.75rem',
                    color: '#c9a052',
                    letterSpacing: '0.08em',
                  }}>
                    {m.name.split(' ').map(n => n[0]).join('')}
                  </div>
                )}
                <h4 style={{ fontWeight: 600, fontSize: '0.95rem', color: '#f0ede6', marginBottom: '0.2rem' }}>{m.name}</h4>
                <div style={{ fontSize: '0.75rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: '#c9a052', marginBottom: '0.3rem', fontWeight: 500 }}>
                  {m.role}
                </div>
                {m.license && (
                  <div className="stat-pill" style={{ display: 'inline-block', marginBottom: '1rem', fontSize: '0.65rem' }}>
                    {m.license}
                  </div>
                )}
                <p style={{ color: '#6a6460', fontSize: '0.82rem', lineHeight: 1.65, margin: '0.75rem 0 0' }}>{m.bio}</p>
              </div>
            ))}
          </div>

          {/* Partners strip */}
          <div style={{ marginTop: '4.5rem', paddingTop: '3rem', borderTop: '1px solid #1e1e1c' }}>
            <div style={{ fontSize: '0.72rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: '#5c5750', textAlign: 'center', marginBottom: '1.5rem', fontWeight: 600 }}>
              Certifications · References · Partner Clubs
            </div>
            <div style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: '0.6rem',
            }}>
              {['FIFA Football Agent', 'UEFA Pro License', 'UEFA A License', 'DFB Scout', 'MSc Sports Science', 'Zagreb Bar Association', 'NK Dinamo Zagreb', 'RB Salzburg network', 'FK Vardar', 'MŠK Žilina'].map((p) => (
                <span key={p} className="stat-pill" style={{ fontSize: '0.68rem' }}>{p}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ──────────────── APPLY — QUALIFICATION FORMS ──────────────── */}
      <section
        id="apply"
        style={{
          padding: '7rem 2.5rem',
          background: 'linear-gradient(135deg, #141412 0%, #1a1915 50%, #141412 100%)',
          borderTop: '1px solid #1e1e1c',
          borderBottom: '1px solid #1e1e1c',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Large decorative text */}
        <div style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
          pointerEvents: 'none',
        }}>
          <span className="bebas" style={{
            fontSize: 'clamp(8rem, 20vw, 20rem)',
            color: 'transparent',
            WebkitTextStroke: '1px rgba(201,160,82,0.06)',
            userSelect: 'none',
            whiteSpace: 'nowrap',
          }}>
            APPLY
          </span>
        </div>

        <div style={{ position: 'relative', zIndex: 1, maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <span className="section-label" style={{ display: 'block', textAlign: 'center' }}>Contact</span>
            <h2 className="bebas" style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)', margin: '0 0 0.75rem', lineHeight: 0.95 }}>
              REQUEST <span className="gold">EVALUATION</span>
            </h2>
            <p style={{ color: '#8a847a', fontSize: '0.95rem', maxWidth: '560px', margin: '0 auto', lineHeight: 1.65 }}>
              Three separate channels — players, clubs, media. Pick the one that fits and we
              reply personally within 72 hours during business days.
            </p>
          </div>

          {/* Three-channel selector cards */}
          <div
            className="program-grid"
            style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', marginBottom: '3rem' }}
          >
            {[
              { tag: 'For Players', title: 'Request Evaluation', body: 'Fill the qualification form below — basic details, qualification answers, program-specific questions, and your materials.', href: '#form-players' },
              { tag: 'For Clubs', title: 'Roster & Scouting', body: 'Looking for specific profiles? Send the role, system and window. We will reply with a short list from our roster.', href: 'mailto:clubs@atomicagency.com' },
              { tag: 'For Media', title: 'Interviews & Press', body: 'Press inquiries, interview requests and image rights — handled by our communications lead.', href: 'mailto:media@atomicagency.com' },
            ].map((c) => (
              <a key={c.title} href={c.href} className="program-card" style={{ textDecoration: 'none', display: 'block' }}>
                <div style={{ fontSize: '0.7rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: '#c9a052', marginBottom: '0.75rem', fontWeight: 600 }}>{c.tag}</div>
                <h4 className="bebas" style={{ fontSize: '1.5rem', margin: '0 0 0.6rem', color: '#f0ede6', letterSpacing: '0.03em' }}>{c.title}</h4>
                <p style={{ color: '#8a847a', fontSize: '0.86rem', lineHeight: 1.65, margin: 0 }}>{c.body}</p>
                <div style={{ marginTop: '1rem', fontSize: '0.75rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: '#c9a052', fontWeight: 600 }}>
                  {c.href.startsWith('mailto:') ? 'Write us →' : 'Open form →'}
                </div>
              </a>
            ))}
          </div>

          {/* Qualification form for players */}
          <form
            id="form-players"
            name="player-evaluation"
            method="POST"
            action="mailto:info@atomicagency.com"
            encType="text/plain"
            style={{
              background: 'rgba(10,10,9,0.8)',
              border: '1px solid #1e1e1c',
              padding: 'clamp(1.75rem, 3vw, 2.75rem)',
            }}
          >
            <p style={{ display: 'none' }}>
              <label>Don't fill this out if you're human: <input name="bot-field" /></label>
            </p>

            <div className="bebas gold" style={{ fontSize: '0.85rem', letterSpacing: '0.22em', marginBottom: '0.75rem' }}>
              Short Qualification Form — Players
            </div>
            <h3 className="bebas" style={{ fontSize: 'clamp(1.8rem, 3.2vw, 2.4rem)', margin: '0 0 2rem', lineHeight: 1 }}>
              TELL US ABOUT <span className="gold">YOURSELF.</span>
            </h3>

            {/* ── Block 1: Basic ── */}
            <fieldset className="form-fieldset">
              <legend>Basic</legend>
              <div className="form-row">
                <label className="form-field">
                  <span>Full name *</span>
                  <input type="text" name="full_name" required />
                </label>
                <label className="form-field">
                  <span>Date of birth *</span>
                  <input type="date" name="dob" required />
                </label>
              </div>
              <div className="form-row">
                <label className="form-field">
                  <span>Nationality *</span>
                  <input type="text" name="nationality" required />
                </label>
                <label className="form-field">
                  <span>Current club *</span>
                  <input type="text" name="current_club" required />
                </label>
              </div>
              <div className="form-row">
                <label className="form-field">
                  <span>Position(s) *</span>
                  <input type="text" name="position" placeholder="e.g. CM · RW · CB" required />
                </label>
                <label className="form-field">
                  <span>Current contract status *</span>
                  <select name="contract_status" required defaultValue="">
                    <option value="" disabled>Select…</option>
                    <option>Under contract</option>
                    <option>Free agent</option>
                    <option>On loan</option>
                    <option>On trial</option>
                    <option>Youth / academy</option>
                  </select>
                </label>
              </div>
            </fieldset>

            {/* ── Block 2: Qualification ── */}
            <fieldset className="form-fieldset">
              <legend>Qualification</legend>
              <label className="form-field">
                <span>Have you spent several years in a football academy? *</span>
                <div className="form-inline">
                  <label className="form-radio"><input type="radio" name="academy_years" value="yes" required /> Yes</label>
                  <label className="form-radio"><input type="radio" name="academy_years" value="no" /> No</label>
                </div>
                <textarea name="academy_years_note" rows={2} placeholder="Short explanation (optional)" />
              </label>

              <label className="form-field">
                <span>Do you currently hold a professional contract? *</span>
                <div className="form-inline">
                  <label className="form-radio"><input type="radio" name="pro_contract" value="yes" required /> Yes</label>
                  <label className="form-radio"><input type="radio" name="pro_contract" value="no" /> No</label>
                </div>
              </label>

              <label className="form-field">
                <span>What are you seeking? *</span>
                <div className="form-inline">
                  <label className="form-radio"><input type="radio" name="seeking" value="representation" required /> Representation</label>
                  <label className="form-radio"><input type="radio" name="seeking" value="performance" /> Performance development</label>
                  <label className="form-radio"><input type="radio" name="seeking" value="both" /> Both</label>
                </div>
              </label>

              <label className="form-field">
                <span>Main objective for the next 3–6 months *</span>
                <select name="objective" required defaultValue="">
                  <option value="" disabled>Select…</option>
                  <option>Improve physical output</option>
                  <option>Return from injury</option>
                  <option>Secure a transfer</option>
                  <option>Earn more minutes</option>
                  <option>Improve contract situation</option>
                  <option>Prepare for post-career transition</option>
                </select>
              </label>
            </fieldset>

            {/* ── Block 3: APP-specific ── */}
            <fieldset className="form-fieldset">
              <legend>For the Atomic Performance Program</legend>
              <label className="form-field">
                <span>Have you previously worked with a performance coach or specialist program?</span>
                <div className="form-inline">
                  <label className="form-radio"><input type="radio" name="prior_perf" value="yes" /> Yes</label>
                  <label className="form-radio"><input type="radio" name="prior_perf" value="no" /> No</label>
                </div>
              </label>
              <label className="form-field">
                <span>Any current or recent injuries?</span>
                <textarea name="injuries" rows={2} placeholder="Brief summary" />
              </label>
              <div className="form-row">
                <label className="form-field">
                  <span>Can you commit to a maximum 3-month program?</span>
                  <div className="form-inline">
                    <label className="form-radio"><input type="radio" name="commit_3m" value="yes" /> Yes</label>
                    <label className="form-radio"><input type="radio" name="commit_3m" value="no" /> No</label>
                  </div>
                </label>
                <label className="form-field">
                  <span>Available for an initial assessment?</span>
                  <div className="form-inline">
                    <label className="form-radio"><input type="radio" name="avail_assess" value="yes" /> Yes</label>
                    <label className="form-radio"><input type="radio" name="avail_assess" value="no" /> No</label>
                  </div>
                </label>
              </div>
            </fieldset>

            {/* ── Block 4: Contact & Materials ── */}
            <fieldset className="form-fieldset">
              <legend>Contact &amp; Materials</legend>
              <div className="form-row">
                <label className="form-field">
                  <span>Email address *</span>
                  <input type="email" name="email" required />
                </label>
                <label className="form-field">
                  <span>Phone / WhatsApp *</span>
                  <input type="tel" name="phone" required />
                </label>
              </div>
              <label className="form-field">
                <span>Link to highlight video or player profile *</span>
                <input type="url" name="video_link" placeholder="https://…" required />
              </label>
              <label className="form-field">
                <span>Optional: agent / advisor contact</span>
                <input type="text" name="advisor" placeholder="Name · email · relationship" />
              </label>
              <label className="form-field form-checkbox">
                <input type="checkbox" name="privacy" required />
                <span>I agree to the privacy policy and to be contacted by Atomic Agency.</span>
              </label>
            </fieldset>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', flexWrap: 'wrap', marginTop: '1.5rem' }}>
              <div style={{ fontSize: '0.78rem', color: '#6a6460' }}>
                We reply personally within 72 hours on business days.
              </div>
              <button type="submit" className="btn-gold" style={{ border: 'none' }}>Submit Application</button>
            </div>
          </form>
        </div>
      </section>

      {/* ──────────────── CONTACT / FOOTER ──────────────── */}
      <footer
        id="contact"
        style={{
          background: '#080807',
          padding: '5rem 2.5rem 3rem',
          borderTop: '1px solid #1a1a18',
        }}
      >
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: '3rem', marginBottom: '4rem' }}>
            {/* Brand */}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1rem' }}>
                <svg width="26" height="26" viewBox="0 0 32 32" fill="none">
                  <circle cx="16" cy="16" r="2.2" fill="#c9a052"/>
                  <ellipse cx="16" cy="16" rx="13" ry="5" stroke="#c9a052" strokeWidth="1.2" fill="none"/>
                  <ellipse cx="16" cy="16" rx="13" ry="5" stroke="#c9a052" strokeWidth="1.2" fill="none" transform="rotate(60 16 16)"/>
                  <ellipse cx="16" cy="16" rx="13" ry="5" stroke="#c9a052" strokeWidth="1.2" fill="none" transform="rotate(120 16 16)"/>
                </svg>
                <span className="bebas" style={{ fontSize: '1.2rem', letterSpacing: '0.14em' }}>
                  ATOMIC <span className="gold">AGENCY</span>
                </span>
              </div>
              <p style={{ color: '#4a4742', fontSize: '0.83rem', lineHeight: 1.7, maxWidth: '260px' }}>
                Professional football agency and development academy. Discipline, character, professionalism — delivered.
              </p>
              <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.5rem' }}>
                {['IN', 'IG', 'YT', 'TW'].map((s) => (
                  <a
                    key={s}
                    href="#"
                    style={{
                      width: '34px', height: '34px',
                      border: '1px solid #222220',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: '0.65rem', letterSpacing: '0.05em', color: '#4a4742',
                      textDecoration: 'none',
                      transition: 'border-color 0.2s, color 0.2s',
                    }}
                    onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = '#c9a052'; (e.currentTarget as HTMLAnchorElement).style.borderColor = '#c9a052'; }}
                    onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = '#4a4742'; (e.currentTarget as HTMLAnchorElement).style.borderColor = '#222220'; }}
                  >
                    {s}
                  </a>
                ))}
              </div>
            </div>

            {/* Services */}
            <div>
              <h5 style={{ fontSize: '0.7rem', letterSpacing: '0.16em', textTransform: 'uppercase', color: '#4a4742', marginBottom: '1.2rem', fontWeight: 600 }}>Services</h5>
              {[
                { l: 'Player Representation', href: '#representation' },
                { l: 'Atomic Performance Program', href: '#spartan' },
                { l: 'Atomic Standards', href: '#standards' },
                { l: 'Markets &amp; Locations', href: '#locations' },
                { l: 'Career Management', href: '#representation' },
              ].map((l) => (
                <div key={l.l} style={{ marginBottom: '0.6rem' }}>
                  <a href={l.href} style={{ fontSize: '0.83rem', color: '#6a6460', textDecoration: 'none', transition: 'color 0.2s' }}
                    onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = '#c9a052'; }}
                    onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = '#6a6460'; }}
                    dangerouslySetInnerHTML={{ __html: l.l }} />
                </div>
              ))}
            </div>

            {/* Agency */}
            <div>
              <h5 style={{ fontSize: '0.7rem', letterSpacing: '0.16em', textTransform: 'uppercase', color: '#4a4742', marginBottom: '1.2rem', fontWeight: 600 }}>Agency</h5>
              {[
                { l: 'Our Players', href: '#players' },
                { l: 'Our Team', href: '#team' },
                { l: 'Success Stories', href: '#success' },
                { l: 'Media', href: '#media' },
                { l: 'News', href: '#news' },
              ].map((l) => (
                <div key={l.l} style={{ marginBottom: '0.6rem' }}>
                  <a href={l.href} style={{ fontSize: '0.83rem', color: '#6a6460', textDecoration: 'none' }}>{l.l}</a>
                </div>
              ))}
            </div>

            {/* Contact */}
            <div>
              <h5 style={{ fontSize: '0.7rem', letterSpacing: '0.16em', textTransform: 'uppercase', color: '#4a4742', marginBottom: '1.2rem', fontWeight: 600 }}>Contact</h5>
              <div style={{ fontSize: '0.83rem', color: '#6a6460', lineHeight: 1.8 }}>
                <div>Zagreb, Croatia</div>
                <div style={{ color: '#c9a052', marginTop: '0.5rem' }}>info@atomicagency.com</div>
                <div style={{ marginTop: '0.3rem' }}>+385 1 234 5678</div>
              </div>
              <div style={{ marginTop: '1.5rem' }}>
                <a href="#apply" className="btn-gold" style={{ fontSize: '0.72rem', padding: '0.65rem 1.4rem' }}>Request Evaluation</a>
              </div>
            </div>
          </div>

          {/* Company register strip (per brief — partnerske institucije) */}
          <div style={{
            borderTop: '1px solid #141412',
            paddingTop: '2rem',
            marginBottom: '2rem',
            fontSize: '0.72rem',
            color: '#4a4742',
            lineHeight: 1.8,
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '1rem',
          }}>
            <div>
              <strong style={{ color: '#6a6460', display: 'block', marginBottom: '0.2rem' }}>Atomic Agency d.o.o.</strong>
              Simona Gregorčiča 2, 10 000 Zagreb, HR
            </div>
            <div>
              <strong style={{ color: '#6a6460', display: 'block', marginBottom: '0.2rem' }}>OIB / VAT</strong>
              OIB 00000000000 · HR00000000000
            </div>
            <div>
              <strong style={{ color: '#6a6460', display: 'block', marginBottom: '0.2rem' }}>Responsible person</strong>
              Marko Filipović, Founder
            </div>
            <div>
              <strong style={{ color: '#6a6460', display: 'block', marginBottom: '0.2rem' }}>Partners</strong>
              NK Dinamo Zagreb · RB Salzburg network · FK Vardar · MŠK Žilina
            </div>
          </div>

          {/* Bottom bar */}
          <div style={{
            borderTop: '1px solid #141412',
            paddingTop: '2rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '1rem',
          }}>
            <div style={{ fontSize: '0.73rem', color: '#3a3835' }}>
              © 2026 Atomic Agency d.o.o. · All rights reserved · Discipline. Character. Professionalism.
            </div>
            <div style={{ display: 'flex', gap: '2rem' }}>
              {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map((l) => (
                <a key={l} href="#" style={{ fontSize: '0.73rem', color: '#3a3835', textDecoration: 'none' }}>{l}</a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
