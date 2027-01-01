import './ProjectCard.css';

export default function ProjectCard({ project, isFeaturedLayout, onOpenDetails }) {
  const isPlaceholder = project.liveUrl === '#';

  return (
    <article
      className={
        isFeaturedLayout ? 'project-card featured' : 'project-card'
      }
    >
      {/* Browser-Frame Screenshot Mockup */}
      <div className="project-preview">
        <div className="browser-bar" aria-hidden="true">
          <span className="browser-dot dot-red" />
          <span className="browser-dot dot-yellow" />
          <span className="browser-dot dot-green" />
          <span className="browser-url">
            {project.browserUrl || `${project.id}.vercel.app`}
          </span>
        </div>
        <div className="project-image-wrap">
          <img
            src={project.image}
            alt={project.imageAlt}
            className="project-image"
            loading="lazy"
          />
        </div>
      </div>

      {/* Card Body */}
      <div className="project-body">
        <div className="project-top-meta">
          <span className={`pill-mono badge-${project.accent}`}>
            {project.category}
          </span>
          {project.featured && (
            <span className="featured-label">Featured Build</span>
          )}
        </div>

        <h3 className="project-title">{project.title}</h3>
        <p className="project-desc">{project.shortDescription}</p>

        <ul className="project-highlights">
          {project.highlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <div className="project-tech">
          {project.tech.map((tech) => (
            <span key={tech} className="pill-mono tech-pill">
              {tech}
            </span>
          ))}
        </div>

        <div className="project-actions">
          <button
            type="button"
            className="btn btn-primary project-btn"
            onClick={() => onOpenDetails(project)}
          >
            View Details
          </button>

          {!isPlaceholder && (
            <>
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-outline-dark project-btn"
              >
                Live Demo <span aria-hidden="true">&#8599;</span>
              </a>
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-outline-dark project-btn"
              >
                GitHub
              </a>
            </>
          )}
        </div>
      </div>
    </article>
  );
}