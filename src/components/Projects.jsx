import resume from '../data/resume'

export default function Projects() {
  const { projects } = resume

  return (
    <section id="projects" className="section">
      <h2>Projects</h2>
      <div className="projects">
        {projects.map((project) => (
          <article key={project.name} className="project">
            <div className="project__heading">
              <h3>{project.name}</h3>
              {project.status ? (
                <span className="project__status">{project.status}</span>
              ) : null}
            </div>
            <p className="project__subtitle">{project.subtitle}</p>
            <ul className="tech-list">
              {project.technologies.map((technology) => (
                <li key={technology}>{technology}</li>
              ))}
            </ul>
            <ul className="project__highlights">
              {project.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}
