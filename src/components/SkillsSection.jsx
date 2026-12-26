import { SKILL_CATEGORIES } from '../data/portfolioData';
import './SkillsSection.css';

export default function SkillsSection() {
  return (
    <section id="skills" className="skills-section">
      <div className="container">
        <div className="skills-header">
          <div>
            <span className="section-eyebrow skills-eyebrow">
              03 / Capabilities
            </span>
            <h2 className="skills-title">Skills &amp; Technologies</h2>
          </div>
          <p className="skills-subtitle">
            Focused on practical front-end capabilities, clean component
            architecture, and AI-assisted delivery rather than arbitrary skill
            percentages.
          </p>
        </div>

        <div className="skills-grid">
          {SKILL_CATEGORIES.map((category) => (
            <article
              key={category.id}
              className={`skill-card skill-accent-${category.accent}`}
            >
              <div className="skill-card-head">
                <span className={`skill-dot dot-${category.accent}`} aria-hidden="true" />
                <h3 className="skill-card-title">{category.title}</h3>
              </div>

              <p className="skill-card-desc">{category.description}</p>

              <ul className="skill-list">
                {category.items.map((item) => (
                  <li key={item} className="skill-list-item">
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}