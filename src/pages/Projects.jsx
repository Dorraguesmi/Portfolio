import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import ProjectArt from '../components/ProjectArt.jsx';
import { allProjects } from '../data/content.js';
import { hasDemo } from '../data/projectMedia.js';

const PlayIcon = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
    <path fill="currentColor" d="M8 5.5v13l11-6.5-11-6.5Z" />
  </svg>
);

const CodeIcon = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
    <path
      fill="currentColor"
      d="M9.4 6.1 3.5 12l5.9 5.9 1.4-1.4L6.3 12l4.5-4.5-1.4-1.4Zm5.2 0-1.4 1.4L17.7 12l-4.5 4.5 1.4 1.4 5.9-5.9-5.9-5.9Z"
    />
  </svg>
);

export default function Projects() {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allProjects;
    return allProjects.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.tags.some((tag) => tag.toLowerCase().includes(q))
    );
  }, [query]);

  return (
    <section className="section" id="gallery">
      <div className="section-inner">
        <h1 className="page-title">Things I&rsquo;ve built</h1>
        <p className="page-sub">
          Web, mobile and desktop apps, including selected university projects.
        </p>

        <div className="search-wrap">
          <svg className="search-icon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
            <path
              fill="currentColor"
              d="M10 2a8 8 0 1 0 4.9 14.32l5.39 5.38a1 1 0 0 0 1.42-1.41l-5.39-5.39A8 8 0 0 0 10 2Zm-6 8a6 6 0 1 1 12 0 6 6 0 0 1-12 0Z"
            />
          </svg>
          <input
            type="search"
            className="search-input"
            placeholder="Search project…"
            aria-label="Search projects"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        <div className="index">
          {filtered.map((project) => (
            <article className="index-row" key={project.id}>
              <ProjectArt project={project} />
              <div>
                <h2>
                  <Link className="card-link" to={`/projects/${project.id}`}>{project.title}</Link>
                </h2>
                <p className="prose">{project.desc}</p>
                <p className="tags">{project.tags.join(', ')}</p>
              </div>
              <div className="index-btns">
                {hasDemo(project) && (
                  <Link
                    className="icon-btn"
                    to={`/projects/${project.id}#demo`}
                    aria-label={`Watch the ${project.title} demo`}
                  >
                    <PlayIcon />
                  </Link>
                )}
                {project.codeUrl && (
                  <a
                    className="icon-btn"
                    href={project.codeUrl}
                    target="_blank"
                    rel="noopener"
                    aria-label={`View the ${project.title} source code`}
                  >
                    <CodeIcon />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="no-results">No projects match &ldquo;{query}&rdquo;.</p>
        )}
      </div>
    </section>
  );
}
