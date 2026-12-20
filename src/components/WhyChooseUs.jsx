import Reveal from './Reveal';
import { reasons } from '../data/siteData';

export default function WhyChooseUs() {
  return (
    <section className="why" id="why">
      <h2>Why Choose Us?</h2>
      <p>We go beyond services to build long-term partnerships.</p>
      <div>
        {reasons.map((r) => (
          <Reveal key={r.title} delay={r.delay}>
            <i>{r.icon}</i>
            <b>{r.title}</b>
            <span>{r.text}</span>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
