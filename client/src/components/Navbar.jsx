import { Camera, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import BrandLogo from './BrandLogo.jsx';

const links = [
  { to: '/', label: 'Home' },
  { to: '/portfolio', label: 'Portfolio' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/experience', label: 'Experience' },
  { to: '/contact', label: 'Contact' }
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <Link to="/" className="brand-link" aria-label="Boundless Moments home">
        <BrandLogo />
      </Link>
      <nav className={`site-nav ${open ? 'site-nav-open' : ''}`}>
        {links.map((link) => (
          <NavLink key={link.to} to={link.to} onClick={() => setOpen(false)}>
            {link.label}
          </NavLink>
        ))}
        <Link className="btn btn-outline nav-book" to="/book-a-shoot" onClick={() => setOpen(false)}>
          <Camera size={16} />
          Book a Shoot
        </Link>
      </nav>
      <button className="icon-btn menu-toggle" type="button" onClick={() => setOpen((value) => !value)} aria-label="Open menu">
        {open ? <X size={22} /> : <Menu size={22} />}
      </button>
    </header>
  );
}
