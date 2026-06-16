import { Award, Camera, Heart, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import PortfolioCard from '../components/PortfolioCard.jsx';
import SectionHeader from '../components/SectionHeader.jsx';
import Stats from '../components/Stats.jsx';
import { LoadingState } from '../components/StateBlocks.jsx';
import { imageSet, testimonials } from '../data/demoData.js';
import useResource from '../services/useResource.js';

const values = [
  {
    icon: Camera,
    title: 'Creative Vision',
    copy: 'We blend creativity and technique to deliver stunning photographs.'
  },
  {
    icon: Heart,
    title: 'Real Moments',
    copy: 'Authentic emotions, natural smiles, and timeless memories.'
  },
  {
    icon: Award,
    title: 'Professional Quality',
    copy: 'High-quality images delivered with professional excellence.'
  },
  {
    icon: Users,
    title: 'Client Focused',
    copy: 'Your story matters to us. We work closely to bring your vision to life.'
  }
];

export default function HomePage() {
  const { items, loading } = useResource('portfolio');
  const featured = items.filter((item) => item.featured).slice(0, 4);
  const testimonial = testimonials[0];

  return (
    <>
      <section className="home-hero" style={{ '--hero-image': `url("${imageSet.heroMountain}")` }}>
        <div className="hero-overlay" />
        <div className="container home-hero-content">
          <p className="eyebrow">Capturing</p>
          <h1>
            Boundless
            <br />
            <span>Moments</span>
          </h1>
          <div className="gold-rule" />
          <p>We capture emotions, stories, and memories that last a lifetime. Every moment is timeless.</p>
          <div className="button-row">
            <Link className="btn btn-gold" to="/portfolio">
              Explore Portfolio
            </Link>
            <Link className="btn btn-outline" to="/contact">
              Get in Touch
            </Link>
          </div>
        </div>
      </section>

      <section className="section light-section">
        <div className="container">
          <SectionHeader
            eyebrow="We Tell Stories"
            title="Through Our Lens"
            copy="Boundless Moments Photography is all about capturing real emotions and beautiful moments. We believe every story is unique and deserves to be remembered."
          />
          <div className="value-grid">
            {values.map((item) => {
              const Icon = item.icon;
              return (
                <article key={item.title} className="value-card">
                  <Icon size={42} />
                  <h3>{item.title}</h3>
                  <p>{item.copy}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section dark-section">
        <div className="container">
          <SectionHeader eyebrow="Featured Work" title="Stories We've Captured" light />
          {loading ? (
            <LoadingState />
          ) : (
            <div className="featured-grid">
              {featured.map((item) => (
                <PortfolioCard key={item._id} item={item} />
              ))}
            </div>
          )}
          <div className="center-actions">
            <Link to="/portfolio" className="btn btn-outline">
              View Full Portfolio
            </Link>
          </div>
        </div>
      </section>

      <section className="section light-section">
        <div className="container testimonial-stats">
          <blockquote>
            <span>“</span>
            <p>{testimonial.quote}</p>
            <cite>— {testimonial.clientName}</cite>
          </blockquote>
          <Stats />
        </div>
      </section>
    </>
  );
}
