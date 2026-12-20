import Reveal from './Reveal';
import { services } from '../data/siteData';

export default function Services() {
  return (
    <section id="services">
      <h2>Our Services</h2>
      <div>Comprehensive solutions for your facility needs</div>
      <div className="grid">
        {services.map((s) => (
          <Reveal key={s.name} className="card" tilt delay={s.delay}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d={s.path} />
            </svg>
            <b>{s.name}</b>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
