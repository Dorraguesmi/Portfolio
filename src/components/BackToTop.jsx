import { useScrollContext } from './ScrollContext.jsx';

export default function BackToTop() {
  const { showBackToTop } = useScrollContext();

  return (
    <button
      className={`back-to-top${showBackToTop ? ' is-visible' : ''}`}
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
    >
      <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
        <path
          fill="currentColor"
          d="M12 5.5a1 1 0 0 1 .7.3l6 6a1 1 0 1 1-1.4 1.4L13 8.9V18a1 1 0 1 1-2 0V8.9l-4.3 4.3a1 1 0 1 1-1.4-1.4l6-6a1 1 0 0 1 .7-.3Z"
        />
      </svg>
    </button>
  );
}
