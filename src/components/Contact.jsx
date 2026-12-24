import { contact } from '../data/siteData';

export default function Contact() {
  return (
    <section className="c" id="contact">
      <h2>Get in Touch</h2>
      <div>Have any questions? We’d love to hear from you.</div>
      <a className="btn" href={contact.phoneLink}>📞 {contact.phoneDisplay}</a>
      <a className="btn" href={`mailto:${contact.email}`}>✉ {contact.email}</a>
      <a className="btn" href={contact.instagram} target="_blank" rel="noopener noreferrer">
        📷 @dkfacilitymanagement
      </a>
      <p>📍 {contact.location}</p>
    </section>
  );
}