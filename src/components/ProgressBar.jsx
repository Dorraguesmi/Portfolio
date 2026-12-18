import { useScrollContext } from './ScrollContext.jsx';

export default function ProgressBar() {
  const { progress } = useScrollContext();
  return (
    <div
      className="progress-bar"
      aria-hidden="true"
      style={{ width: `${progress}%` }}
    />
  );
}
