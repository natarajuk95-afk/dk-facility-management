
import { useState } from 'react';
import logo from '../assets/logo-new.png';
import { navLinks } from '../data/siteData';

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header>
      <div className="brand">
        <img src={logo} alt="DK Facility Management" />

        <span className="brand-divider"></span>

        <strong>
          DK FACILITY
          <br />
          MANAGEMENT PVT.LTD.
        </strong>
      </div>

      <button
        aria-label="Menu"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        ☰
      </button>

      <nav className={open ? 'open' : ''} onClick={() => setOpen(false)}>
        {navLinks.map((l) => (
          <a
            key={l.href}
            href={l.href}
            className={l.href === '#home' ? 'active' : ''}
          >
            {l.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
