import React, {useEffect, useId, useRef, useState} from 'react';
import styles from './MechanismDiagram.module.css';

// Plays one looping mechanism drawing.
//
// `draw(t)` returns the SVG contents for cycle position t (0 to 1), and draw(0) must match draw(1)
// so the loop has no jump. `still` is the position shown before the animation starts.
export default function MechanismDiagram({title, description, draw, duration = 6, still = 0}) {
  const [t, setT] = useState(still);
  const [playing, setPlaying] = useState(true);
  const [visible, setVisible] = useState(false);
  const figureRef = useRef(null);
  const id = useId();

  // Visitors who ask for reduced motion start on the still drawing and can press Play.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setPlaying(false);
    }
  }, []);

  // Only animate drawings that are on screen.
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(figureRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!playing || !visible) {
      return undefined;
    }
    let last = null;
    let frame = requestAnimationFrame(function tick(now) {
      if (last !== null) {
        const step = (now - last) / 1000 / duration;
        setT((prev) => (prev + step) % 1);
      }
      last = now;
      frame = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(frame);
  }, [playing, visible, duration]);

  return (
    <figure ref={figureRef} className={styles.figure}>
      <svg viewBox="0 0 600 340" role="img" aria-labelledby={`${id}-title ${id}-desc`} className={styles.svg}>
        <title id={`${id}-title`}>{title}</title>
        <desc id={`${id}-desc`}>{description}</desc>
        {draw(t)}
      </svg>
      <button
        type="button"
        className={styles.button}
        onClick={() => setPlaying(!playing)}
        aria-label={`${playing ? 'Pause' : 'Play'} animation: ${title}`}>
        {playing ? '❚❚ Pause' : '▶ Play'}
      </button>
    </figure>
  );
}

// Turns a drawing definition into a component that can be used directly in a docs page.
export function diagram(spec) {
  function Diagram() {
    return <MechanismDiagram {...spec} />;
  }
  Diagram.spec = spec;
  return Diagram;
}
