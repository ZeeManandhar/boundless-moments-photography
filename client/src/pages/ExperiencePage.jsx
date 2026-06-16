import {
  Calendar,
  Camera,
  Download,
  Facebook,
  Image,
  Instagram,
  Mail,
  MessageCircle,
  Settings2,
  Sparkles,
  Star
} from 'lucide-react';
import Hero from '../components/Hero.jsx';
import SectionHeader from '../components/SectionHeader.jsx';
import Stats from '../components/Stats.jsx';
import { LoadingState } from '../components/StateBlocks.jsx';
import { imageSet, testimonials } from '../data/demoData.js';
import useResource from '../services/useResource.js';

const process = [
  ['Let’s Connect', MessageCircle, 'Share your ideas and vision with us.'],
  ['Plan Your Session', Calendar, 'We plan each detail from location to styling.'],
  ['Photoshoot Day', Camera, 'Relax and enjoy while we capture memories.'],
  ['Select Your Favorites', Image, 'Choose your favorite images from a curated gallery.'],
  ['Expert Editing', Settings2, 'We carefully edit each image for timeless quality.'],
  ['Deliver & Relive', Download, 'Receive your images and relive your moments forever.']
];

const expectations = [
  'Personalized Experience',
  'Creative Direction',
  'Comfort & Fun',
  'Memories That Last'
];

export default function ExperiencePage() {
  const { items: services, loading: servicesLoading } = useResource('services');
  const { items: team, loading: teamLoading } = useResource('team');

  return (
    <>
      <Hero
        eyebrow="Experience"
        title="A Journey as"
        gold="Memorable as Your Moments."
        copy="From the first click to the final delivery, we make your photography experience seamless, enjoyable, and unforgettable."
        image={imageSet.heroForest}
      />
      <section className="section light-section">
        <div className="container">
          <SectionHeader eyebrow="Our Process" title="Simple Steps, Beautiful Results" />
          <div className="process-grid">
            {process.map(([title, Icon, copy], index) => (
              <article key={title} className="process-card">
                <div className="round-icon">
                  <Icon size={26} />
                </div>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <h3>{title}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="expect-section">
        <div className="expect-copy">
          <p className="eyebrow">What to Expect</p>
          <h2>
            More Than Just <span>Photographs</span>
          </h2>
          <div className="gold-rule" />
          <p>It’s not just about clicking pictures, it’s about creating an experience you’ll cherish forever.</p>
          <div className="expect-grid">
            {expectations.map((item) => (
              <div key={item}>
                <Sparkles size={20} />
                <strong>{item}</strong>
                <p>Thoughtful guidance and refined details at every step.</p>
              </div>
            ))}
          </div>
        </div>
        <img src={imageSet.studio} alt="Premium photography album" />
      </section>

      <section className="section light-section">
        <div className="container">
          <SectionHeader eyebrow="Experience We Offer" title="Sessions Designed for Every Story" />
          {servicesLoading ? (
            <LoadingState />
          ) : (
            <div className="service-grid">
              {services.map((service) => (
                <article key={service._id} className="service-card">
                  <img src={service.imageUrl} alt={service.title} />
                  <div className="round-icon floating">
                    <Camera size={20} />
                  </div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="section dark-section">
        <div className="container">
          <SectionHeader eyebrow="Meet the Team" title="The People Behind the Moments" light />
          {teamLoading ? (
            <LoadingState />
          ) : (
            <div className="team-grid">
              {team.map((member) => (
                <article key={member._id} className="team-card">
                  <img src={member.imageUrl} alt={member.name} />
                  <div>
                    <h3>{member.name}</h3>
                    <p className="gold-text">{member.role}</p>
                    <p>{member.experience} of experience</p>
                    <p>{member.bio}</p>
                    <div className="mini-social">
                      <Instagram size={15} />
                      <Facebook size={15} />
                      <Mail size={15} />
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
          <div className="testimonial-dark">
            <blockquote>
              <Star size={42} />
              <p>{testimonials[0].quote}</p>
              <cite>— {testimonials[0].clientName}</cite>
            </blockquote>
            <Stats dark />
          </div>
        </div>
      </section>
    </>
  );
}
