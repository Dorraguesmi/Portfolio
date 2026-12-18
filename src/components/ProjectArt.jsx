import CodeWindow from './CodeWindow.jsx';
import SceneLoop from './SceneLoop.jsx';
import { getProjectMedia } from '../data/projectMedia.js';
import { renders } from '../data/renders.js';

// The project's animated render, or its first screenshot if it has none.
export default function ProjectArt({ project }) {
  const [screenshot] = getProjectMedia(project.id).screenshots;
  return (
    <CodeWindow className="art" file={`~/projects/${project.id}`}>
      {renders[project.id] ? (
        <SceneLoop name={project.id} width={880} height={550} />
      ) : (
        screenshot && <img src={screenshot.src} alt="" loading="lazy" />
      )}
    </CodeWindow>
  );
}
