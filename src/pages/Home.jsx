import ProjectGrid from '../components/ProjectGrid.jsx';
import CodeLine from '../components/CodeLine.jsx';
import CodeWindow from '../components/CodeWindow.jsx';
import GithubIcon from '../components/GithubIcon.jsx';
import HeroScene from '../components/HeroScene.jsx';
import SceneLoop from '../components/SceneLoop.jsx';
import {
  skillGroups,
  softSkills,
  experience,
  projects,
  universityProjects,
  education,
  certifications,
} from '../data/content.js';

// Experience timeline: whole years, so the gridlines fall on January.
const month = (ym) => {
  const [y, m] = ym.split('-').map(Number);
  return y * 12 + m - 1;
};
const firstYear = Math.min(...experience.map((job) => parseInt(job.from, 10)));
const lastYear = Math.max(...experience.map((job) => parseInt(job.to, 10)));
const years = Array.from({ length: lastYear - firstYear + 1 }, (_, i) => firstYear + i);
const span = years.length * 12;

const barStyle = (job) => ({
  left: `${((month(job.from) - firstYear * 12) / span) * 100}%`,
  width: `${((month(job.to) - month(job.from) + 1) / span) * 100}%`,
});

export default function Home() {
  return (
    <>
      {/* ===== Hero ===== */}
      <section className="hero" id="hero">
        <HeroScene />
        <div className="hero-inner">
          <h1 className="hero-title">Dorra Guesmi</h1>
          <CodeLine />
          <p className="hero-sub">
            Full-stack developer building real-time data platforms, and researching AI
            &amp; machine learning for smart web and mobile applications. Open to new
            opportunities.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#projects">View work</a>
            <a className="btn btn-ghost" href={`${import.meta.env.BASE_URL}assets/Dorra_Guesmi_CV.pdf`} download>Download CV</a>
          </div>
          <div className="hero-links">
            <a href="https://github.com/Dorraguesmi" target="_blank" rel="noopener">
              <GithubIcon />
              github
            </a>
            <a href="mailto:dorragasmi1@gmail.com">
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M2 5.5A1.5 1.5 0 0 1 3.5 4h17A1.5 1.5 0 0 1 22 5.5v13a1.5 1.5 0 0 1-1.5 1.5h-17A1.5 1.5 0 0 1 2 18.5v-13Zm2.2.5 7.8 6.2 7.8-6.2H4.2ZM20 7.3l-7.53 5.98a.75.75 0 0 1-.94 0L4 7.3v11.2h16V7.3Z" /></svg>
              email
            </a>
          </div>
        </div>
      </section>

      {/* ===== About ===== */}
      <section className="section" id="about">
        <div className="section-inner">
          <div className="about-grid">
            <p className="about-text">
              I'm a Master's student in Software Engineering, currently deepening my work at the
              intersection of software development, <strong>artificial intelligence</strong> and{' '}
              <strong>machine learning</strong> for smart web and mobile
              applications. Across several internships I've shipped full-stack products end to
              end &mdash; from mockup to interface to backend integration &mdash; and I thrive in
              dynamic environments where I can pick up new tools quickly and turn them into
              working software.
            </p>
            <div className="about-facts">
              <div className="fact">
                <span className="fact-label">based</span>
                <span className="fact-value">Medenine, Tunisia</span>
              </div>
              <div className="fact">
                <span className="fact-label">focus</span>
                <span className="fact-value">Full-stack, AI/ML</span>
              </div>
              <div className="fact">
                <span className="fact-label">status</span>
                <span className="fact-value">MSc Software Engineering, 2025–2027</span>
              </div>
              <div className="fact">
                <span className="fact-label">strengths</span>
                <span className="fact-value">{softSkills.join(', ')}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Skills ===== */}
      <section className="section" id="skills">
        <div className="section-inner">
          <h2 className="section-title braces">Technical toolkit</h2>
          <div className="skills">
            {skillGroups.map((group) => (
              <div className="skill" key={group.title}>
                <CodeWindow className="portrait" file={`${group.scene}/`}>
                  <SceneLoop name={group.scene} width={440} height={550} />
                </CodeWindow>
                <div>
                  <h3>{group.title}</h3>
                  <ul>
                    {group.tags.map((tag) => <li key={tag}>{tag}</li>)}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Experience ===== */}
      <section className="section" id="experience">
        <div className="section-inner">
          <h2 className="section-title braces">Professional experience</h2>

          <ol className="passes">
            {experience.map((job) => (
              <li className="pass" id={job.id} key={job.id}>
                <div>
                  <h3>{job.role}</h3>
                  <p className="org">{job.org}</p>
                  <p className="prose">{job.desc}</p>
                  <p className="tags">{job.tags.join(', ')}</p>
                </div>
                <div className="pass-when">
                  <p className="pass-date">{job.date}</p>
                  <div className="pass-track" aria-hidden="true">
                    {years.map((year) => <span className="pass-year" key={year}>{year}</span>)}
                    <span className="pass-bar" style={barStyle(job)} />
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ===== Projects ===== */}
      <section className="section" id="projects">
        <div className="section-inner">
          <h2 className="section-title braces">Selected projects</h2>

          <ProjectGrid projects={projects} className="project-grid--three" />

          <h2 className="section-title braces" id="university-projects">Selected university projects</h2>
          <ProjectGrid projects={universityProjects} className="project-grid--three" linked={false} />

          <div className="projects-more">
            <a className="btn btn-ghost" href="https://github.com/Dorraguesmi" target="_blank" rel="noopener">
              <GithubIcon />
              See more projects on GitHub
            </a>
          </div>
        </div>
      </section>

      {/* ===== Education ===== */}
      <section className="section" id="education">
        <div className="section-inner">
          <h2 className="section-title braces">Education</h2>

          <div className="records">
            {education.map((item) => (
              <div className="record" key={item.degree}>
                <p className="record-date">{item.date}</p>
                <div>
                  <h3>{item.degree}</h3>
                  <p className="org">{item.org}</p>
                  {item.desc && <p className="prose">{item.desc}</p>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Certifications / Events ===== */}
      <section className="section sea" id="certifications">
        <div className="section-inner">
          <h2 className="section-title braces">Events &amp; certifications</h2>

          <div className="records">
            {certifications.map((item) => (
              <div className="record" key={item.title}>
                <p className="record-date">{item.date}</p>
                <div>
                  <h3>{item.title}</h3>
                  {item.org && <p className="org">{item.org}</p>}
                  <p className="prose">{item.desc}</p>
                  {item.badge && <p className="award">{item.badge}</p>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Contact ===== */}
      <section className="section section--contact" id="contact">
        <div className="section-inner">
          <div className="contact-head">
            <div>
              <h2 className="contact-title">Let&rsquo;s build something.</h2>
              <p className="contact-sub">Open to full-stack and AI/ML opportunities. Reach out any time.</p>
            </div>
            <CodeWindow className="hello" file="hello-world">
              <SceneLoop name="hello" width={640} height={400} />
            </CodeWindow>
          </div>

          <div className="contact-grid">
            <a className="contact-card" href="mailto:dorragasmi1@gmail.com">
              <span className="contact-label">email</span>
              <span className="contact-value">dorragasmi1@gmail.com</span>
            </a>
            <a className="contact-card" href="https://github.com/Dorraguesmi" target="_blank" rel="noopener">
              <span className="contact-label">github</span>
              <span className="contact-value">github.com/Dorraguesmi</span>
            </a>
            <a className="contact-card" href="https://www.linkedin.com/in/dorra-guesmi-53a84824b/" target="_blank" rel="noopener">
              <span className="contact-label">linkedin</span>
              <span className="contact-value">Dorra Guesmi</span>
            </a>
            <a className="contact-card" href={`${import.meta.env.BASE_URL}assets/Dorra_Guesmi_CV.pdf`} download>
              <span className="contact-label">resume</span>
              <span className="contact-value">Download CV (PDF)</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
