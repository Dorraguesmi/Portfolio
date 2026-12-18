import { useEffect, useRef } from 'react';
import { loops, renders } from '../data/renders.js';
import { useMotion } from '../hooks/useMotion.js';

const CARDS = '.project-card, .index-row, .skill, .pass';
const canHover = window.matchMedia('(hover: hover)');

// A render with its loop. Inside a card it plays while the card is hovered or
// focused, and finishes its turn afterwards, so the robot always walks home.
// On touch screens, and outside cards, it plays while it is on screen. With
// motion turned off it stays a still.
export default function SceneLoop({ name, width, height }) {
  const ref = useRef(null);
  const { motion } = useMotion();
  const loop = loops[name];

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (!motion) {
      video.pause();
      return;
    }
    const play = () => {
      video.loop = true;
      video.play().catch(() => {}); // autoplay may be blocked: the still remains
    };
    const finish = () => {
      video.loop = false;
    };
    const card = canHover.matches ? video.closest(CARDS) : null;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) video.pause();
        else if (!card) play();
        else video.preload = 'auto'; // ready before the pointer gets there
      },
      { threshold: card ? 0 : 0.35 }
    );
    observer.observe(video);
    card?.addEventListener('pointerenter', play);
    card?.addEventListener('pointerleave', finish);
    card?.addEventListener('focusin', play);
    card?.addEventListener('focusout', finish);
    return () => {
      observer.disconnect();
      card?.removeEventListener('pointerenter', play);
      card?.removeEventListener('pointerleave', finish);
      card?.removeEventListener('focusin', play);
      card?.removeEventListener('focusout', finish);
    };
  }, [motion, loop]);

  if (!loop) return <img src={renders[name]} alt="" width={width} height={height} loading="lazy" />;
  return (
    <video
      ref={ref}
      src={loop}
      poster={renders[name]}
      width={width}
      height={height}
      muted
      playsInline
      preload="none"
      aria-hidden="true"
      tabIndex={-1}
    />
  );
}
