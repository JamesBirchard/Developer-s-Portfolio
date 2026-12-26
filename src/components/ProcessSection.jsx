import { PROCESS_STEPS } from '../data/portfolioData';
import './ProcessSection.css';

export default function ProcessSection() {
  return (
    <section id="process" className="process-section">
      <div className="container">
        <div className="process-header">
          <div>
            <span className="section-eyebrow process-eyebrow">
              04 / How I Work
            </span>
            <h2 className="process-title">Development Process</h2>
          </div>
          <p className="process-subtitle">
            A clear, predictable six-stage workflow that keeps projects
            organized from initial idea through final Vercel deployment.
          </p>
        </div>

        <div className="process-grid">
          {PROCESS_STEPS.map((step, idx) => (
            <article
              key={step.number}
              className={`process-card process-accent-${idx % 3}`}
            >
              <span className="process-number">{step.number}</span>
              <h3 className="process-step-title">{step.title}</h3>
              <p className="process-step-desc">{step.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}