import { useState } from 'react';
import { PROJECTS, PROJECT_CATEGORIES } from '../data/portfolioData';
import ProjectCard from './ProjectCard';
import ProjectModal from './ProjectModal';
import './ProjectsSection.css';

export default function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

  return (
    <section id="projects" className="projects-section">
      <div className="container">
        <div className="projects-header">
          <div>
            <span className="section-eyebrow projects-eyebrow">
              02 / Selected Work
            </span>
            <h2 className="projects-title">Featured Projects</h2>
          </div>

          <div
            className="projects-filters"
            role="tablist"
            aria-label="Filter projects by category"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const isActive = activeFilter === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={isActive ? 'filter-btn active' : 'filter-btn'}
                  onClick={() => setActiveFilter(category)}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="projects-grid">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              isFeaturedLayout={activeFilter === 'All' && project.featured}
              onOpenDetails={setSelectedProject}
            />
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}