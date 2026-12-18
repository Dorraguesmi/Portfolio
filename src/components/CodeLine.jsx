import { useEffect, useState } from 'react';
import { useMotion } from '../hooks/useMotion.js';

const ROLES = ['full-stack developer', 'software engineer', 'AI & ML explorer', 'mobile app builder'];
const FULL = 34; // ticks a finished word stays before it is deleted

// One line of code that retypes its value. Screen readers get the first value.
export default function CodeLine() {
  const { motion } = useMotion();
  const [{ role, tick }, setState] = useState({ role: 0, tick: ROLES[0].length });
  const word = ROLES[role];

  useEffect(() => {
    if (!motion) return;
    const timer = setInterval(() => {
      setState(({ role: r, tick: t }) =>
        t >= ROLES[r].length * 2 + FULL ? { role: (r + 1) % ROLES.length, tick: 0 } : { role: r, tick: t + 1 }
      );
    }, 65);
    return () => clearInterval(timer);
  }, [motion]);

  const typed = motion ? Math.min(tick, word.length, Math.max(0, word.length * 2 + FULL - tick)) : word.length;
  return (
    <p className="code-line">
      <span className="sr-only">{ROLES[0]}</span>
      <span aria-hidden="true">
        <b>const</b> dorra = <em>&lsquo;{word.slice(0, typed)}<i />&rsquo;</em>
      </span>
    </p>
  );
}
