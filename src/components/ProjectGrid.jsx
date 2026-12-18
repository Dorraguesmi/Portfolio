import { Link } from 'react-router-dom';
import ProjectArt from './ProjectArt.jsx';

// With `linked` off the cards only animate on hover and open no project page.
export default function ProjectGrid({ projects, className = '', linked = true }) {
  return (
    <div className={`project-grid ${className}`}>
      {projects.map((project) => (
        <article className="project-card" key={project.id}>
          <ProjectArt project={project} />
          <h3>
            {linked ? <Link className="card-link" to={`/projects/${project.id}`}>{project.title}</Link> : project.title}
          </h3>
          <p className="prose">{project.desc}</p>
          <p className="tags">{project.tags.join(', ')}</p>
        </article>
      ))}
    </div>
  );
}
