import Reveal from './Reveal';
import aboutImg from '../assets/about.jpg';

export default function About() {
  return (
    <section className="about" id="about">
      <Reveal tilt>
        <img src={aboutImg} alt="DK Facility Management staff member in a hard hat" />
      </Reveal>
      <h2 style={{ marginTop: 34 }}>About Us</h2>
      <h3>Building &amp; Maintaining Excellence</h3>
      <p>
        DK Facility Management is a leading facility management service provider, committed to
        creating clean, safe and efficient environments for businesses, institutions and
        communities.
      </p>
      <a className="btn" href="#why">
        Know More →
      </a>
    </section>
  );
}
