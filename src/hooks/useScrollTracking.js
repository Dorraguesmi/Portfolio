import { useEffect, useState } from 'react';

// Drives the top progress bar, the back-to-top button's visibility, and
// (when section ids are supplied) which nav link should be marked active.
export function useScrollTracking(sectionIds = []) {
  const [progress, setProgress] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [activeId, setActiveId] = useState('');
  const key = sectionIds.join(',');

  useEffect(() => {
    function onScroll() {
      const doc = document.documentElement;
      const scrollTop = doc.scrollTop || document.body.scrollTop;
      const scrollHeight = (doc.scrollHeight || document.body.scrollHeight) - doc.clientHeight;

      setProgress(scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0);
      setShowBackToTop(scrollTop > 480);

      if (key) {
        let current = '';
        key.split(',').forEach((id) => {
          const el = document.getElementById(id);
          if (!el) return;
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120 && rect.bottom > 120) current = id;
        });
        setActiveId(current);
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [key]);

  return { progress, showBackToTop, activeId };
}
