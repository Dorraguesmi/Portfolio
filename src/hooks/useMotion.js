import { useSyncExternalStore } from 'react';

// Whether looping animation should run: off only when the visitor's system asks
// for reduced motion. Mirrored on <html data-motion> for the CSS.
const system = window.matchMedia('(prefers-reduced-motion: reduce)');
const listeners = new Set();

localStorage.removeItem('dg-motion'); // the old pause button's saved choice

const read = () => !system.matches;
const publish = () => {
  document.documentElement.dataset.motion = read() ? 'on' : 'off';
  listeners.forEach((notify) => notify());
};
system.addEventListener('change', publish);
publish();

const subscribe = (notify) => {
  listeners.add(notify);
  return () => listeners.delete(notify);
};

export function useMotion() {
  return { motion: useSyncExternalStore(subscribe, read) };
}
