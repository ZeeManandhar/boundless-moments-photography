import { Camera } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function CTA({ title = 'Like what you see?', copy = "Let's create something beautiful together.", button = 'Get in Touch' }) {
  return (
    <section className="container">
      <div className="cta-panel">
        <div className="cta-icon">
          <Camera size={28} />
        </div>
        <div>
          <h3>{title}</h3>
          <p>{copy}</p>
        </div>
        <Link to="/contact" className="btn btn-gold">
          {button}
        </Link>
      </div>
    </section>
  );
}
