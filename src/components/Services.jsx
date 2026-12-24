import { useEffect, useState } from 'react';
import Reveal from './Reveal';
import { services } from '../data/siteData';

import housekeeping from '../assets/housekeeping.jpg';
import electrical from '../assets/electrical.jpg';
import plumbing from '../assets/10.jpeg';
import stp from '../assets/6.jpeg';
import pest from '../assets/5.jpeg';
import security from '../assets/3.jpeg';
import gardening from '../assets/7.jpeg';
import swimmingpool from '../assets/9.jpeg';
import crmfront from '../assets/2.jpeg';

// Same order as your services list: 1st image opens for the 1st card
const serviceImages = [housekeeping, electrical, plumbing, stp, pest, security, gardening, swimmingpool, crmfront];

export default function Services() {
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    if (!selected) return;
    const onKey = e => e.key === 'Escape' && setSelected(null);
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [selected]);

  return (
    <section id="services">
      <h2>Our Services</h2>
      <div>Complete facility management under one roof</div>
      <div className="grid">
        {services.map((s, i) => (
          <Reveal key={s.name} className="card" tilt delay={s.delay}>
            <button type="button" className="card-btn"
              onClick={() =>serviceImages[i] && setSelected({ src: serviceImages[i], name: s.name })}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d={s.path} />
              </svg>
              <b>{s.name}</b>
              <small>{s.desc}</small>
            </button>
          </Reveal>
        ))}
      </div>
      {selected && (
        <div className="lightbox" onClick={() => setSelected(null)}>
          <button type="button" className="lightbox-close" aria-label="Close">&times;</button>
          <img src={selected.src} alt={selected.name} onClick={e => e.stopPropagation()} />
        </div>
      )}
    </section>
  );
}