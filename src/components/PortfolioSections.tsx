import type { Biodata } from '../types'

interface PortfolioSectionsProps {
  biodata: Biodata
}

export function SkillsSection({ biodata }: PortfolioSectionsProps) {
  return (
    <section className="portfolio-section" aria-labelledby="skills-title">
      <div className="section-heading">
        <span className="section-number">03</span>
        <h2 id="skills-title">Keahlian yang sedang saya pelajari</h2>
      </div>
      <ul className="skills-list">
        {biodata.skills.map((skill) => (
          <li className="skill-item" key={skill.name}>
            <span className="skill-name">{skill.name}</span>
            <span className="skill-note">{skill.note}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}

export function ProjectsSection({ biodata }: PortfolioSectionsProps) {
  return (
    <section className="portfolio-section projects-section" aria-labelledby="projects-title">
      <div className="section-heading">
        <span className="section-number">04</span>
        <h2 id="projects-title">Proyek pilihan</h2>
      </div>
      <div className="projects-grid">
        {biodata.projects.map((project) => (
          <article className="project-card" key={project.name}>
            <img className="project-image" src={project.image} alt={project.imageAlt} />
            <div className="project-card-content">
              <ul className="project-tags" aria-label={`Kategori ${project.name}`}>
                {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
              </ul>
              <h3>{project.name}</h3>
              <p>{project.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
