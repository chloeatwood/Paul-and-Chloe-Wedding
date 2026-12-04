import { useState } from "react";
import { NavLink, Routes, Route, Navigate } from "react-router-dom";
import { wedding } from "./siteConfig";

const navItems = [
  ["Home", "/"],
  ["Reception Details", "/reception"],
  ["Travel & Accommodations", "/travel"],
  ["Song Requests", "/songs"],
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
      <PageIntro
        eyebrow="THE CELEBRATION"
        title="Reception Details"
        description="A day filled with good food, happy memories, and the people we love. We can't wait to celebrate with you!"
      />

      <div className="details-card">
        <p className="eyebrow">PLEASE JOIN US</p>
        <h2>{wedding.displayNames}</h2>
        <p className="detail-date">
          {wedding.date} · {wedding.receptionTime}
        </p>
        <div className="thin-rule" />
        <h3>{wedding.venue}</h3>
        <p>{wedding.address}</p>
        <p className="placeholder-note">
          Final venue and timing details will be shared here.
        </p>
      </div>

      <div className="two-column">
        <article className="info-panel">
          <span className="panel-icon">✿</span>
          <h3>Food & Refreshments</h3>
          <p>
            Enjoy a relaxed meal, refreshments, and plenty of
            time to catch up with friends and family. More
            details about the menu will be shared closer to
            the celebration.
          </p>
        </article>

        <article className="info-panel">
          <span className="panel-icon">♫</span>
          <h3>Music & Dancing</h3>
          <p>
            We'll have a playlist filled with music we love,
            and we'd love to hear your favorites too!
            Visit our Song Requests page to suggest a song
            for the celebration.
          </p>
        </article>

        <article className="info-panel">
          <span className="panel-icon">♡</span>
          <h3>Time Together</h3>
          <p>
            Most importantly, we're looking forward to
            spending time with everyone. Come ready to
            relax, laugh, make memories, and enjoy the day.
          </p>
        </article>

        <article className="info-panel">
          <span className="panel-icon">✧</span>
          <h3>Little Memories</h3>
          <p>
            We'll have a guest book where you can leave us
            a note or a favorite memory. We can't wait to
            look back on all the kind messages!
          </p>
        </article>
      </div>

      <div className="notice">
        <strong>A Note About Gifts</strong>
        <p>
          Your presence is the only gift we need. Please,
          no gifts! We're simply looking forward to
          celebrating with you.
        </p>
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
  [
    "When should I RSVP?",
    "Please return the RSVP card included with your invitation by the deadline printed on the card."
  ],
  [
    "Can I bring a guest?",
    "Please RSVP only for the people named on your invitation. If you have a question, contact Chloe or Paul."
  ],
  [
    "Are children invited?",
    "Please refer to the names listed on your invitation. If you are unsure, reach out to us."
  ],
  [
    "Will food be served?",
    "Yes! We are planning a meal. Menu and dietary information will be shared closer to the wedding."
  ],
  [
    "Will there be alcoholic drinks?",
    "We are still finalizing the bar arrangements. We will share more details when everything is confirmed."
  ],
  [
    "Do you have a gift registry?",
    "Your presence is the only gift we need. Please, no gifts! We are simply looking forward to celebrating with you."
  ],
  [
    "Who should I contact with questions?",
    "You can reach Chloe or Paul using the contact information provided with your invitation."
  ]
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

function SongRequests() {
  const hasSongForm =
    wedding.songRequestUrl &&
    !wedding.songRequestUrl.includes("REPLACE");

  return (
    <main className="content page-content">
      <PageIntro
        eyebrow="HELP BUILD OUR PLAYLIST"
        title="Song Requests"
        description="Help us fill the dance floor with songs you love!"
      />

      <div className="rsvp-card">
        <div className="rsvp-flower">♫</div>
        <h2>What's your favorite song?</h2>

        <p>
          Have a song that gets you singing along or dancing?
          We'd love to hear it! Submit your favorite songs
          and help us build the playlist for our celebration.
        </p>

        {hasSongForm ? (
          <a
            className="button"
            href={wedding.songRequestUrl}
            target="_blank"
            rel="noreferrer"
          >
            Submit a Song <span>↗</span>
          </a>
        ) : (
          <p className="placeholder-note">
            Our song request form will be available here soon!
          </p>
        )}

        <p className="placeholder-note">
          Feel free to submit more than one song!
        </p>
      </div>
    </main>
  );
}

function RSVP() {
  return (
    <main className="content page-content">
      <PageIntro
        eyebrow="KINDLY REPLY"
        title="RSVP"
        description="We hope you can celebrate with us!"
      />

      <div className="rsvp-card">
        <div className="rsvp-flower">✿</div>
        <h2>Will you join us?</h2>

        <p>
          Please complete the RSVP card included with your
          invitation and return it to us by mail.
        </p>

        <p className="rsvp-deadline">
          PLEASE RESPOND BY: {wedding.rsvpDeadline}
        </p>

        <div className="thin-rule" />

        <p>
          If you need to respond another way or have any
          questions, please contact Chloe or Paul using
          the information provided with your invitation.
        </p>

        <p className="placeholder-note">
          We look forward to celebrating with you!
        </p>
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
        <Route path="/songs" element={<SongRequests />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Footer />
    </div>
  );
}