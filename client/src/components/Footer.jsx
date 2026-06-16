import { Facebook, Instagram, Mail, MapPin, Phone, Send } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';
import BrandLogo from './BrandLogo.jsx';
import { imageSet } from '../data/demoData.js';

const categories = ['Weddings', 'Portraits', 'Events', 'Travel', 'Commercial', 'Nature'];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <BrandLogo />
          <p>We capture emotions, stories, and memories that last a lifetime.</p>
          <div className="social-row">
            <a href="https://instagram.com" aria-label="Instagram">
              <Instagram size={18} />
            </a>
            <a href="https://facebook.com" aria-label="Facebook">
              <Facebook size={18} />
            </a>
            <a href="https://pinterest.com" aria-label="Pinterest">
              <Send size={18} />
            </a>
            <a href="mailto:info@boundlessmoments.com" aria-label="Email">
              <Mail size={18} />
            </a>
          </div>
        </div>
        <div>
          <h4>Quick Links</h4>
          <div className="footer-links">
            <NavLink to="/">Home</NavLink>
            <NavLink to="/portfolio">Portfolio</NavLink>
            <NavLink to="/gallery">Gallery</NavLink>
            <NavLink to="/experience">Experience</NavLink>
            <NavLink to="/contact">Contact</NavLink>
            <NavLink to="/book-a-shoot">Book a Shoot</NavLink>
          </div>
        </div>
        <div>
          <h4>Categories</h4>
          <div className="footer-links">
            {categories.map((category) => (
              <Link key={category} to="/portfolio">
                {category}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h4>Contact</h4>
          <div className="footer-contact">
            <span>
              <Phone size={17} /> +977 9801234567
            </span>
            <span>
              <Mail size={17} /> info@boundlessmoments.com
            </span>
            <span>
              <MapPin size={17} /> Kathmandu, Nepal
            </span>
          </div>
        </div>
        <div className="footer-thumbs">
          {[imageSet.wedding, imageSet.travel, imageSet.child, imageSet.dinner].map((src) => (
            <img key={src} src={src} alt="Photography preview" />
          ))}
        </div>
      </div>
      <div className="copyright">© 2025 Boundless Moments Photography. All Rights Reserved.</div>
    </footer>
  );
}
