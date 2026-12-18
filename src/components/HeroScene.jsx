import { useEffect, useRef, useSyncExternalStore } from 'react';
import { loops, renders } from '../data/renders.js';
import { useMotion } from '../hooks/useMotion.js';

const subscribeTheme = (notify) => {
  const observer = new MutationObserver(notify);
  observer.observe(document.documentElement, { attributeFilter: ['data-theme'] });
  return () => observer.disconnect();
};
const readTheme = () => (document.documentElement.dataset.theme === 'dark' ? 'night' : 'day');

// The robot at its desk, rendered by day and by night as the same loop. Both
// are stacked and crossfade with the theme; only the visible one plays, and it
// picks up at the moment the other had reached.
export default function HeroScene() {
  const scene = useSyncExternalStore(subscribeTheme, readTheme);
  const { motion } = useMotion();
  const refs = { day: useRef(null), night: useRef(null) };
  const { day, night } = refs;

  useEffect(() => {
    const [shown, hidden] = scene === 'day' ? [day.current, night.current] : [night.current, day.current];
    hidden?.pause();
    if (!shown) return; // no loop rendered: the still is shown instead
    if (hidden?.currentTime) shown.currentTime = hidden.currentTime;
    if (!motion) {
      shown.pause();
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) shown.play().catch(() => {}); // autoplay may be blocked: the still remains
      else shown.pause();
    });
    observer.observe(shown);
    return () => observer.disconnect();
  }, [scene, motion, day, night]);

  return (
    <div className="hero-scene" role="img" aria-label="A small robot with headphones typing code at a desk, next to a rubber duck">
      {['day', 'night'].map((name) => {
        const file = `desk-${name}`;
        return loops[file] ? (
          <video key={name} ref={refs[name]} className={`scene-${name}`} src={loops[file]} poster={renders[file]} muted loop playsInline preload="none" tabIndex={-1} />
        ) : (
          <img key={name} className={`scene-${name}`} src={renders[file]} alt="" />
        );
      })}
    </div>
  );
}
