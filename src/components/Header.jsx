import { useState } from 'react';
import logo from '../assets/logo-new.png';
import { navLinks } from '../data/siteData';

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header>
      <img src={logo} alt="DK" />
      <strong>
        DK FACILITY
        <br />
        MANAGEMENT
      </strong>
      <button aria-label="Menu" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        ☰
      </button>
      <nav className={open ? 'open' : ''} onClick={() => setOpen(false)}>
        {navLinks.map((l) => (
          <a key={l.href} href={l.href}>
            {l.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
