import type { Project } from '../data/profile'

type ProjectSectionProps = {
  projects: Project[]
  tone?: 'indigo' | 'magenta' | 'deep'
}

function ProjectSection({ projects, tone }: ProjectSectionProps) {
  return (
    <section
      className={tone ? `section section--${tone}` : 'section'}
      id="projects"
      aria-labelledby="projects-title"
    >
      <div className="section__inner">
        <h2 className="section__title" id="projects-title">
          项目
        </h2>
        <ul className="projects__list">
          {projects.map((project) => (
            <li className="project-card" key={project.name}>
              <h3 className="project-card__name">{project.name}</h3>
              {project.description ? (
                <p className="project-card__description">{project.description}</p>
              ) : null}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default ProjectSection
