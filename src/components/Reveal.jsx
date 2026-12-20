import { useEffect, useRef, useState } from 'react';

/**
 * Wrapper that (1) flips in with a 3D reveal when scrolled into view and
 * (2) optionally tilts toward the pointer (tilt prop).
 */
export default function Reveal({ children, className = '', delay = 0, tilt = false }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  const [settled, setSettled] = useState(false);

  useEffect(() => {
    const el = ref.current;
    let timer;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setShown(true);
        // after the entrance, drop the stagger delay so tilt feels instant
        timer = setTimeout(() => setSettled(true), 1200);
        io.disconnect();
      },
      { threshold: 0.2 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      clearTimeout(timer);
    };
  }, []);

  const setAngles = (x, y) => {
    const el = ref.current;
    el.style.setProperty('--x', `${x}deg`);
    el.style.setProperty('--y', `${y}deg`);
  };

  const onPointerMove = (e) => {
    if (!tilt) return;
    const r = ref.current.getBoundingClientRect();
    setAngles(
      (0.5 - (e.clientY - r.top) / r.height) * 24,
      ((e.clientX - r.left) / r.width - 0.5) * 24
    );
  };
  const reset = () => tilt && setAngles(0, 0);

  const classes = [className, tilt && 'tilt', 'rv', shown && 'in']
    .filter(Boolean)
    .join(' ');

  return (
    <div
      ref={ref}
      className={classes}
      style={{ '--d': `${delay}s`, transitionDelay: settled ? '0s' : undefined }}
      onPointerMove={onPointerMove}
      onPointerDown={onPointerMove}
      onPointerLeave={reset}
      onPointerUp={reset}
      onPointerCancel={reset}
    >
      {children}
    </div>
  );
}
