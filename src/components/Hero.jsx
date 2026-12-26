import { PROFILE, HIGHLIGHTS } from '../data/portfolioData';
import './Hero.css';

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="hero-bg-grid" aria-hidden="true" />

      <div className="container hero-container">
        <div className="hero-grid">
          {/* Left Column: Primary Editorial Intro */}
          <div className="hero-content">
            <div className="availability-pill">
              <span className="status-dot" aria-hidden="true" />
              <span>{PROFILE.availability}</span>
            </div>

            <h1 className="hero-title">{PROFILE.headline}</h1>
            <p className="hero-intro">{PROFILE.intro}</p>

            <div className="hero-actions">
              <a href="#projects" className="btn btn-primary">
                View Projects <span aria-hidden="true">&rarr;</span>
              </a>
              <a href="#contact" className="btn btn-outline-light">
                Contact Me
              </a>
            </div>

            <div className="hero-stack">
              {PROFILE.heroStack.map((item) => (
                <span key={item} className="pill-mono hero-stack-pill">
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* Right Column: Developer Profile Card */}
          <aside className="profile-card" aria-label="Developer summary">
            <div className="profile-card-top">
              <div className="profile-avatar" aria-hidden="true">
                {PROFILE.initials}
              </div>
              <div>
                <h2 className="profile-name">{PROFILE.name}</h2>
                <p className="profile-role">{PROFILE.title}</p>
              </div>
            </div>

            <p className="profile-philosophy">{PROFILE.cardPhilosophy}</p>

            <div className="profile-meta">
              <div className="profile-meta-item">
                <span className="profile-meta-label">Location</span>
                <span className="profile-meta-value">{PROFILE.location}</span>
              </div>
              <div className="profile-meta-item">
                <span className="profile-meta-label">Timezone</span>
                <span className="profile-meta-value">{PROFILE.timezone}</span>
              </div>
              <div className="profile-meta-item">
                <span className="profile-meta-label">Focus</span>
                <span className="profile-meta-value">{PROFILE.focus}</span>
              </div>
            </div>
          </aside>
        </div>

        {/* Bottom 3-Column Highlights Strip */}
        <div className="highlights-strip">
          {HIGHLIGHTS.map((item, idx) => (
            <div
              key={item.id}
              className={`highlight-card highlight-accent-${idx}`}
            >
              <span className="highlight-label">{item.label}</span>
              <strong className="highlight-value">{item.value}</strong>
              <span className="highlight-detail">{item.detail}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}