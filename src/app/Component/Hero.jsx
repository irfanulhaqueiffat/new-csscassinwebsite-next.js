// components/Hero.jsx
export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1>
          Bet on <span>Sports</span>, Play <span>Casino</span>, Win Big.
        </h1>
        <p>
          Modern gaming platform UI built with Next.js. Frontend only demo –
          integrate your own backend and payment system.
        </p>
        <div className="hero-actions">
          <button className="btn btn-primary">Join Now</button>
          <button className="btn btn-secondary">Explore Games</button>
        </div>
        <div className="hero-badges">
          <span>⚡ Instant UI</span>
          <span>🔒 Secure Layout</span>
          <span>📱 Mobile Friendly</span>
        </div>
      </div>

      <div className="hero-card">
        <h3>Live Highlights</h3>
        <div className="match-card">
          <div>
            <strong>Football · Premier League</strong>
            <p>Tigers FC vs Kings United</p>
          </div>
          <div className="odds-row">
            <button>1.80</button>
            <button>3.20</button>
            <button>4.10</button>
          </div>
        </div>
        <div className="match-card">
          <div>
            <strong>Cricket · T20</strong>
            <p>Dhaka Warriors vs Lions XI</p>
          </div>
          <div className="odds-row">
            <button>1.95</button>
            <button>2.00</button>
            <button>3.80</button>
          </div>
        </div>
      </div>
    </section>
  );
}
