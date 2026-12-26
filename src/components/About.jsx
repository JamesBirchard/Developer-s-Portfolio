import { ABOUT_COPY } from '../data/portfolioData';
import './About.css';

export default function About() {
  return (
    <section id="about" className="about-section">
      <div className="container">
        <div className="about-grid">
          <div className="about-left">
            <span className="section-eyebrow about-eyebrow">
              {ABOUT_COPY.eyebrow}
            </span>
            <h2 className="about-statement">{ABOUT_COPY.statement}</h2>
          </div>

          <div className="about-right">
            {ABOUT_COPY.paragraphs.map((text, idx) => (
              <p key={idx} className="about-paragraph">
                {text}
              </p>
            ))}
          </div>
        </div>

        <div className="about-pillars">
          {ABOUT_COPY.pillars.map((pillar, idx) => (
            <div
              key={pillar.title}
              className={`pillar-card pillar-accent-${idx}`}
            >
              <span className="pillar-index">0{idx + 1}</span>
              <h3 className="pillar-title">{pillar.title}</h3>
              <p className="pillar-desc">{pillar.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}