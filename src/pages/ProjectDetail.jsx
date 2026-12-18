import { Link, useParams } from 'react-router-dom';
import GithubIcon from '../components/GithubIcon.jsx';
import ProjectArt from '../components/ProjectArt.jsx';
import ScreenshotGallery from '../components/ScreenshotGallery.jsx';
import { allProjects } from '../data/content.js';
import { getProjectMedia, youtubeEmbedUrl } from '../data/projectMedia.js';

// Reminder of where to put missing media. Only shown by `npm run dev`;
// visitors of the deployed site never see it.
function DevHint({ children }) {
  return import.meta.env.DEV ? <p className="detail-hint">{children}</p> : null;
}

export default function ProjectDetail() {
  const { id } = useParams();
  const project = allProjects.find((p) => p.id === id);

  if (!project) {
    return (
      <section className="section">
        <div className="section-inner">
          <h1 className="page-title">Project not found</h1>
          <p className="page-sub">There is no project at this address.</p>
          <Link className="btn btn-ghost" to="/projects">View all projects</Link>
        </div>
      </section>
    );
  }

  const { screenshots, video } = getProjectMedia(project.id);
  const embedUrl = youtubeEmbedUrl(project.demoVideo);
  const hasVideo = Boolean(video || embedUrl);
  const folder = `src/assets/projects/${project.id}/`;

  return (
    <section className="section" key={project.id}>
      <title>{`${project.title} — Dorra Guesmi`}</title>
      <div className="section-inner">
        <Link className="detail-back" to="/#projects">&larr; Back to projects</Link>

        <header className="detail-head">
          <div>
          <h1 className="page-title">{project.title}</h1>
          <p className="detail-desc">{project.details ?? project.desc}</p>
          <p className="tags">Built with {project.tags.join(', ')}</p>
          {(hasVideo || project.liveUrl || project.codeUrl) && (
            <div className="detail-actions">
              {hasVideo && <a className="btn btn-primary" href="#demo">Watch demo</a>}
              {project.liveUrl && (
                <a className="btn btn-ghost" href={project.liveUrl} target="_blank" rel="noopener">Visit live site</a>
              )}
              {project.codeUrl && (
                <a className="btn btn-ghost" href={project.codeUrl} target="_blank" rel="noopener">
                  <GithubIcon />
                  View source code
                </a>
              )}
            </div>
          )}
          </div>
          <ProjectArt project={project} />
        </header>

        {project.features?.length > 0 && (
          <div className="detail-block">
            <h2>Key features</h2>
            <ul className="detail-features">
              {project.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </div>
        )}

        {(screenshots.length > 0 || import.meta.env.DEV) && (
          <div className="detail-block">
            <h2>Screenshots</h2>
            {screenshots.length > 0 ? (
              <ScreenshotGallery title={project.title} screenshots={screenshots} phone={project.device === 'phone'} />
            ) : (
              <DevHint>Drop images into <code>{folder}</code> (e.g. 01-home-page.png).</DevHint>
            )}
          </div>
        )}

        {(hasVideo || import.meta.env.DEV) && (
          <div className="detail-block" id="demo">
            <h2>Demo</h2>
            {video ? (
              <video className={`detail-video${project.device === 'phone' ? ' detail-video--phone' : ''}`} src={project.demoStart ? `${video}#t=${project.demoStart}` : video} controls playsInline preload="metadata" />
            ) : embedUrl ? (
              <iframe
                className="detail-video"
                src={embedUrl}
                title={`${project.title} demo video`}
                allow="encrypted-media; picture-in-picture; fullscreen"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            ) : (
              <DevHint>
                Drop a demo.mp4 into <code>{folder}</code>, or set <code>demoVideo</code> to a
                YouTube link in <code>src/data/content.js</code>.
              </DevHint>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
