import { useEffect } from 'react';
import './ProjectModal.css';

export default function ProjectModal({ project, onClose }) {
  // Lock background scroll and listen for Escape while modal is open
  useEffect(() => {
    if (!project) return;

    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const isPlaceholder = project.liveUrl === '#';

  return (
    <div
      className="modal-overlay"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} case study`}
    >
      <div
        className="modal-panel"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="modal-header">
          <div>
            <span className={`pill-mono badge-${project.accent}`}>
              {project.category}
            </span>
            <h2 className="modal-title">{project.title}</h2>
          </div>
          <button
            type="button"
            className="modal-close-btn"
            onClick={onClose}
            aria-label="Close case study"
          >
            &times;
          </button>
        </div>

        <div className="modal-body">
          <div className="modal-image-wrap">
            <img
              src={project.image}
              alt={project.imageAlt}
              className="modal-image"
            />
          </div>

          <div className="modal-section">
            <h3 className="modal-heading">Overview</h3>
            <p className="modal-text">{project.caseStudy.overview}</p>
          </div>

          <div className="modal-two-col">
            <div className="modal-callout">
              <h3 className="modal-heading">Challenge</h3>
              <p className="modal-text">{project.caseStudy.challenge}</p>
            </div>
            <div className="modal-callout">
              <h3 className="modal-heading">Solution</h3>
              <p className="modal-text">{project.caseStudy.solution}</p>
            </div>
          </div>

          <div className="modal-section">
            <h3 className="modal-heading">Key Features</h3>
            <ul className="modal-features-list">
              {project.caseStudy.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </div>

          <div className="modal-section">
            <h3 className="modal-heading">Technologies Used</h3>
            <div className="project-tech">
              {project.tech.map((tech) => (
                <span key={tech} className="pill-mono tech-pill">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="modal-footer">
          {!isPlaceholder && (
            <>
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary"
              >
                Visit Live Demo <span aria-hidden="true">&#8599;</span>
              </a>
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-outline-dark"
              >
                View GitHub Repo
              </a>
            </>
          )}
          <button
            type="button"
            className="btn btn-outline-dark modal-footer-close"
            onClick={onClose}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}