import { useRef } from 'react';
import HeroScene from './HeroScene';
import { prefersReducedMotion } from '../hooks/useReducedMotion';

export default function Hero() {
  const heroRef = useRef(null);
  const textRef = useRef(null);
  const mouse = useRef({ x: 0 }); // shared with the 3D scene for camera parallax

  const onPointerMove = (e) => {
    if (prefersReducedMotion()) return;
    const hero = heroRef.current;
    const mx = e.clientX / window.innerWidth - 0.5;
    const my = (e.clientY - hero.getBoundingClientRect().top) / hero.clientHeight - 0.5;
    mouse.current.x = mx;
    textRef.current.style.transform = `rotateY(${mx * 10}deg) rotateX(${-my * 8}deg)`;
  };

  return (
    <div className="hero" id="top" ref={heroRef} onPointerMove={onPointerMove}>
      <div className="photo" />
      <HeroScene mouse={mouse} />
      <div className="ht" ref={textRef}>
        <h1>
          <span>
            <em>DK Facility Management</em>
          </span>
          <span>Your Trusted Partner for a Better Tomorrow</span>
        </h1>
        <p>
          Delivering comprehensive facility management services with professionalism,
          reliability and excellence.
        </p>
        <a className="btn" href="#services">
          Our Services →
        </a>
        <a className="btn ghost" href="#contact">
          Contact Us
        </a>
      </div>
    </div>
  );
}
