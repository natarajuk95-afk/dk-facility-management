import { useEffect, useRef, useState } from 'react';
import Reveal from './Reveal';

import aboutImg from '../assets/about-new.png';
import aboutImg3 from '../assets/electrical.jpg';
import aboutImg4 from '../assets/housekeeping.jpg';
import aboutImg5 from '../assets/2.jpeg';
import aboutImg6 from '../assets/3.jpeg';
import aboutImg7 from '../assets/4.jpeg';
import aboutImg8 from '../assets/5.jpeg';
import aboutImg9 from '../assets/6.jpeg';
import aboutImg10 from '../assets/7.jpeg';
import aboutImg11 from '../assets/9.jpeg';

const images = [
  aboutImg, aboutImg3, aboutImg4, aboutImg5, aboutImg6,
  aboutImg7, aboutImg8, aboutImg9, aboutImg10, aboutImg11
];

export default function About() {
  const [active, setActive] = useState(0);
  const [zoomOpen, setZoomOpen] = useState(false);
  const [paused, setPaused] = useState(false);
  const touchX = useRef(null);

  const previous = () => setActive(c => (c - 1 + images.length) % images.length);
  const next = () => setActive(c => (c + 1) % images.length);

  // Auto slide. The timer restarts after every manual change.
  useEffect(() => {
    if (zoomOpen || paused) return;
    const timer = setTimeout(next, 4000);
    return () => clearTimeout(timer);
  }, [active, zoomOpen, paused]);

  // Keyboard controls and scroll lock while zoomed
  useEffect(() => {
    if (!zoomOpen) return;

    const onKey = e => {
      if (e.key === 'Escape') setZoomOpen(false);
      if (e.key === 'ArrowLeft') previous();
      if (e.key === 'ArrowRight') next();
    };

    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [zoomOpen]);

  const onTouchStart = e => {
    touchX.current = e.touches[0].clientX;
  };

  const onTouchEnd = e => {
    if (touchX.current === null) return;
    const moved = e.changedTouches[0].clientX - touchX.current;
    if (moved > 50) previous();
    if (moved < -50) next();
    touchX.current = null;
  };

  return (
    <section className="about" id="about">
      <Reveal>
        <div
          className="coverflow"
          onPointerEnter={e => e.pointerType === 'mouse' && setPaused(true)}
          onPointerLeave={() => setPaused(false)}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <div className="coverflow-stage">
            {images.map((img, index) => {
              let offset = index - active;
              if (offset > images.length / 2) offset -= images.length;
              if (offset < -images.length / 2) offset += images.length;

              const distance = Math.abs(offset);
              const hidden = distance > 2;

              return (
                <button
                  type="button"
                  className={`coverflow-card${hidden ? ' is-hidden' : ''}`}
                  key={img}
                  style={{
                    '--offset': offset,
                    '--distance': distance,
                    zIndex: images.length - distance
                  }}
                  tabIndex={hidden ? -1 : 0}
                  aria-hidden={hidden}
                  aria-label={offset === 0 ? 'Zoom image' : `Show image ${index + 1}`}
                  onClick={() => (offset === 0 ? setZoomOpen(true) : setActive(index))}
                >
                  <img src={img} alt={`DK Facility Management ${index + 1}`} />
                </button>
              );
            })}
          </div>
        </div>

        <div className="coverflow-controls">
          <button type="button" className="coverflow-arrow" onClick={previous} aria-label="Previous image">
            &#10094;
          </button>

          <div className="coverflow-dots">
            {images.map((img, index) => (
              <button
                type="button"
                key={img}
                className={index === active ? 'active' : ''}
                onClick={() => setActive(index)}
                aria-label={`Go to image ${index + 1}`}
              />
            ))}
          </div>

          <button type="button" className="coverflow-arrow" onClick={next} aria-label="Next image">
            &#10095;
          </button>
        </div>
      </Reveal>

      {zoomOpen && (
        <div className="lightbox" onClick={() => setZoomOpen(false)}>
          <button type="button" className="lightbox-close" aria-label="Close">&times;</button>
          <button
            type="button"
            className="coverflow-arrow lightbox-prev"
            onClick={e => { e.stopPropagation(); previous(); }}
            aria-label="Previous image"
          >
            &#10094;
          </button>
          <img
            src={images[active]}
            alt={`DK Facility Management ${active + 1}`}
            onClick={e => e.stopPropagation()}
          />
          <button
            type="button"
            className="coverflow-arrow lightbox-next"
            onClick={e => { e.stopPropagation(); next(); }}
            aria-label="Next image"
          >
            &#10095;
          </button>
        </div>
      )}

      <h2 style={{ marginTop: 34 }}>About Us</h2>
      <h3>Building &amp; Maintaining Excellence</h3>

      <p>
        At DK Facility Management, we are dedicated to delivering dependable and
        comprehensive facility management solutions. With a focus on quality,
        safety and operational excellence, we create well-maintained,
        secure and efficient environments that support businesses,
        institutions and communities. Our commitment is to provide
        consistent service, build lasting relationships and make every
        facility a better place to work and grow.
      </p>

      <a className="btn" href="#why">Know More →</a>
    </section>
  );
}