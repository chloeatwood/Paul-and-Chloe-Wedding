import { useState } from "react";
import { NavLink, Routes, Route, Navigate } from "react-router-dom";
import { wedding } from "./siteConfig";

const navItems = [
  ["Home", "/"],
  ["Reception Details", "/reception"],
  ["Travel & Accommodations", "/travel"],
  ["FAQ", "/faq"],
  ["RSVP", "/rsvp"]
];

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <NavLink className="brand" to="/" onClick={() => setOpen(false)}>
        <span className="brand-script">Chloe & Paul</span>
        <span className="brand-subtitle">JUNE 2027 · OUR WEDDING</span>
      </NavLink>
      <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle navigation">
        {open ? "Close" : "Menu"}
      </button>
      <nav className={open ? "navigation open" : "navigation"}>
        {navItems.map(([label, path]) => (
          <NavLink key={path} to={path} end={path === "/"} onClick={() => setOpen(false)}>
            {label}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-flourish">✦</div>
      <p className="footer-script">We can't wait to celebrate with you.</p>
      <p>CHLOE & PAUL · {wedding.monthYear.toUpperCase()}</p>
    </footer>
  );
}

function PageIntro({ eyebrow, title, description }) {
  return (
    <div className="page-intro">
      <p className="eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      {description && <p className="intro-copy">{description}</p>}
      <div className="ornament">— ❧ —</div>
    </div>
  );
}

function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-overlay">
          <p className="eyebrow light">TOGETHER WITH THEIR FAMILIES</p>
          <h1 className="hero-title">Chloe <span>&</span> Paul</h1>
          <p className="hero-date">{wedding.monthYear}</p>
          <div className="hero-rule" />
          <p className="hero-message">We’re getting married, and we would love to celebrate with you.</p>
          <a className="button button-light" href="#/reception">Reception details</a>
        </div>
        <span className="photo-credit">A day among the vines</span>
      </section>
      <main className="content home-content">
        <div className="welcome-grid">
          <div>
            <p className="eyebrow">A LITTLE NOTE</p>
            <h2>We’re so glad<br />you’re here.</h2>
          </div>
          <div className="welcome-copy">
            <p>We’re looking forward to bringing our favorite people together for a day filled with good food, happy memories, and a little celebration.</p>
            <p>We’re still putting the finishing touches on our plans. Check back here as we add details!</p>
          </div>
        </div>
        <div className="date-card">
          <span className="date-card-label">SAVE THE DATE</span>
          <strong>{wedding.date}</strong>
          <span>{wedding.monthYear} · Iowa</span>
        </div>
        <section className="palette-section">
          <p className="eyebrow">OUR WEDDING COLORS</p>
          <h2>A soft, romantic palette</h2>
          <p>Wisteria purple, sky blue, sage green, warm cream, and champagne.</p>
          <div className="swatches">
            {[
              ["Wisteria", "#A895B5"], ["Sky Blue", "#B7D1E1"], ["Sage", "#929B7E"],
              ["Cream", "#F7F3EB"], ["Champagne", "#C9AE87"]
            ].map(([name, color]) => (
              <div className="swatch" key={name}>
                <span style={{ background: color }} />
                <small>{name}</small>
              </div>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}

function Reception() {
  return (
    <main className="content page-content">
      <PageIntro eyebrow="THE CELEBRATION" title="Reception Details" description="We can't wait to celebrate together! Here are the details for our reception." />
      <div className="details-card">
        <p className="eyebrow">PLEASE JOIN US</p>
        <h2>{wedding.displayNames}</h2>
        <p className="detail-date">{wedding.date} · {wedding.receptionTime}</p>
        <div className="thin-rule" />
        <h3>{wedding.venue}</h3>
        <p>{wedding.address}</p>
        <p className="placeholder-note">Venue, date, and timing will be updated once everything is confirmed.</p>
      </div>
      <div className="two-column">
        <article className="info-panel">
          <span className="panel-icon">✦</span>
          <h3>Food & Drinks</h3>
          <p>We’re planning a relaxed meal with food and refreshments. More information about the menu and bar arrangements will be added closer to the day.</p>
        </article>
        <article className="info-panel">
          <span className="panel-icon">❧</span>
          <h3>What to Wear</h3>
          <p>Our celebration will have a romantic vineyard feel. We’ll share the dress code once the venue and plans are finalized.</p>
        </article>
      </div>
      <div className="notice">
        <strong>A note about the ceremony</strong>
        <p>Ceremony details will be shared directly with the guests invited to the ceremony. This website is for reception information.</p>
      </div>
    </main>
  );
}

function Travel() {
  return (
    <main className="content page-content">
      <PageIntro eyebrow="MAKING A TRIP OF IT" title="Travel & Accommodations" description="We’re happy you’re making the trip to celebrate with us. We’ll add local recommendations as plans are finalized." />
      <div className="travel-feature">
        <div className="travel-art"><span>✧</span><small>THE JOURNEY</small></div>
        <div className="travel-copy">
          <p className="eyebrow">GETTING HERE</p>
          <h2>Venue directions</h2>
          <p>Our venue and address are still being finalized. Once confirmed, we’ll add directions, parking information, and a map link here.</p>
          <span className="placeholder-note">Address coming soon</span>
        </div>
      </div>
      <div className="two-column">
        <article className="info-panel">
          <span className="panel-icon">⌂</span>
          <h3>Where to Stay</h3>
          <p>We’re looking into nearby hotels and lodging options. Recommended accommodations and booking details will be posted here when available.</p>
        </article>
        <article className="info-panel">
          <span className="panel-icon">↗</span>
          <h3>Getting Around</h3>
          <p>We’ll share parking details and any transportation suggestions once the venue is confirmed. Please plan ahead if you’ll be enjoying the bar.</p>
        </article>
      </div>
    </main>
  );
}

const faqs = [
  ["When should I RSVP?", "Please reply by the RSVP deadline shown on your invitation. We’ll add the exact date here once it is set."],
  ["Can I bring a guest?", "Please RSVP only for the people named on your invitation. If you have a question about your invitation, contact Chloe or Paul."],
  ["Are children invited?", "Please refer to the names listed on your invitation. If you are unsure, reach out to us."],
  ["What should I wear?", "We’ll share the dress code once the venue and reception plans are finalized."],
  ["Will food be served?", "Yes, we are planning a meal. Menu and dietary information will be shared closer to the wedding."],
  ["Will there be alcoholic drinks?", "We’re still finalizing the bar arrangements. We’ll update this page when details are confirmed."],
  ["Is there a gift registry?", "Your presence is what matters most to us. We are not planning to have a traditional gift registry."],
  ["Who should I contact with questions?", "You can reach Chloe or Paul using the contact information provided with your invitation."]
];

function FAQ() {
  const [active, setActive] = useState(null);
  return (
    <main className="content page-content">
      <PageIntro eyebrow="GOOD TO KNOW" title="Frequently Asked Questions" description="A few helpful details to make the day a little easier." />
      <div className="faq-list">
        {faqs.map(([question, answer], index) => (
          <section className="faq-item" key={question}>
            <button className="faq-question" onClick={() => setActive(active === index ? null : index)} aria-expanded={active === index}>
              <span>{question}</span><span className="faq-plus">{active === index ? "−" : "+"}</span>
            </button>
            {active === index && <p className="faq-answer">{answer}</p>}
          </section>
        ))}
      </div>
    </main>
  );
}

function RSVP() {
  return (
    <main className="content page-content">
      <PageIntro eyebrow="KINDLY REPLY" title="RSVP" description="We hope you can celebrate with us! Please reply by the date on your invitation." />
      <div className="rsvp-card">
        <div className="rsvp-flower">✿</div>
        <h2>Will you join us?</h2>
        <p>Use the RSVP link below to let us know whether you’ll be attending. Please submit one response for the people named on your invitation.</p>
        <p className="rsvp-deadline">PLEASE RESPOND BY: {wedding.rsvpDeadline}</p>
        <a className="button" href={wedding.rsvpUrl} target="_blank" rel="noreferrer">Open RSVP form <span>↗</span></a>
        <p className="placeholder-note">The RSVP form link is a placeholder for now. Replace it with your Google Form link when you create it.</p>
      </div>
    </main>
  );
}

export default function App() {
  return (
    <div className="app-shell">
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/reception" element={<Reception />} />
        <Route path="/travel" element={<Travel />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/rsvp" element={<RSVP />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Footer />
    </div>
  );
}