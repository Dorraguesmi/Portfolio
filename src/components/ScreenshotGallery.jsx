import { useEffect, useRef, useState } from 'react';

export default function ScreenshotGallery({ title, screenshots, phone = false }) {
  const dialogRef = useRef(null);
  const [index, setIndex] = useState(null);
  const isOpen = index !== null;
  const current = isOpen ? screenshots[index] : null;
  const count = screenshots.length;

  useEffect(() => {
    if (isOpen) dialogRef.current.showModal();
  }, [isOpen]);

  const step = (delta) => setIndex((i) => (i + delta + count) % count);

  const onKeyDown = (e) => {
    if (count < 2) return;
    if (e.key === 'ArrowRight') step(1);
    if (e.key === 'ArrowLeft') step(-1);
  };

  return (
    <>
      <div className={`shots-grid${phone ? ' shots-grid--phone' : ''}`}>
        {screenshots.map((shot, i) => (
          <figure className="shot" key={shot.src}>
            <button
              type="button"
              className="shot-btn"
              aria-label={`Enlarge screenshot: ${shot.caption}`}
              onClick={() => setIndex(i)}
            >
              <img src={shot.src} alt={`${title} — ${shot.caption}`} loading="lazy" />
            </button>
            <figcaption>{shot.caption}</figcaption>
          </figure>
        ))}
      </div>

      {/* Native <dialog>: Escape to close and focus trapping come built in. */}
      <dialog
        ref={dialogRef}
        className="lightbox"
        aria-label={`${title} screenshots`}
        onClose={() => setIndex(null)}
        onKeyDown={onKeyDown}
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
      >
        {current && (
          <div className="lightbox-inner">
            <img src={current.src} alt={`${title} — ${current.caption}`} />
            <div className="lightbox-bar">
              <span className="lightbox-caption">
                {current.caption} ({index + 1}/{count})
              </span>
              {count > 1 && (
                <>
                  <button type="button" onClick={() => step(-1)}>Previous</button>
                  <button type="button" onClick={() => step(1)}>Next</button>
                </>
              )}
              <button type="button" onClick={() => dialogRef.current.close()}>Close</button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
