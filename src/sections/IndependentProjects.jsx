
import {
  ArrowUpRight,
  Code2,
  ExternalLink,
  Layers3,
  Rocket,
} from "lucide-react";

import independentProjects from "../data/independentProjects";

function IndependentProjects() {
  return (
    <section
      id="independent-projects"
      className="independent-section section-padding"
    >
      <div className="independent-container">
        <div className="independent-heading">
          <span className="independent-eyebrow">
            BUILD • LEARN • SHIP
          </span>

          <h2>
            Independent <span className="gradient-text">Projects.</span>
          </h2>

          <p>
            Products I design and build independently to explore ideas, solve
            real problems and demonstrate end-to-end engineering skills.
          </p>
        </div>

        {independentProjects.length > 0 ? (
          <div className="independent-grid">
            {independentProjects.map((project) => (
              <article className="independent-card" key={project.id}>
                <div className={`independent-visual ${project.accent}`}>
                  <div className="independent-visual-top">
                    <span className="independent-number">
                      INDEPENDENT PROJECT / {project.number}
                    </span>

                    <span className="independent-icon" aria-hidden="true">
                      {project.icon}
                    </span>
                  </div>

                  <div className="independent-visual-bottom">
                    <span>{project.category}</span>
                    <h3>{project.name}</h3>
                  </div>

                  <div className="independent-orbit independent-orbit-one" />
                  <div className="independent-orbit independent-orbit-two" />
                </div>

                <div className="independent-content">
                  <div className="independent-meta">
                    <span className="independent-status">
                      <span />
                      {project.status}
                    </span>

                    <span className="independent-kind">
                      <Code2 size={14} />
                      Personal build
                    </span>
                  </div>

                  <p className="independent-description">
                    {project.description}
                  </p>

                  <div className="independent-feature-heading">
                    <Layers3 size={15} />
                    What it demonstrates
                  </div>

                  <ul className="independent-highlights">
                    {project.highlights.map((highlight) => (
                      <li key={highlight}>
                        <span>↗</span>
                        {highlight}
                      </li>
                    ))}
                  </ul>

                  <div className="independent-technologies">
                    {project.technologies.map((technology) => (
                      <span key={technology}>{technology}</span>
                    ))}
                  </div>

                  {(project.liveUrl || project.githubUrl) && (
                    <div className="independent-links">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <ExternalLink size={16} />
                          Live Demo
                          <ArrowUpRight size={15} />
                        </a>
                      )}

                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <span className="github-text">GH</span>
                          Source Code
                          <ArrowUpRight size={15} />
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="independent-empty">
            <Rocket size={28} />
            <h3>New projects are on the way</h3>
            <p>Completed independent builds will appear here.</p>
          </div>
        )}

        <p className="independent-note">
          Each project is an opportunity to experiment, build thoughtfully
          and keep improving.
        </p>
      </div>
    </section>
  );
}

export default IndependentProjects;
