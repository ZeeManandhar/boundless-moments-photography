import { Calendar, Camera, Clock, Mail, MapPin, MessageCircle, Phone, Send, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import Hero from '../components/Hero.jsx';
import SectionHeader from '../components/SectionHeader.jsx';
import { imageSet } from '../data/demoData.js';
import { api } from '../services/api.js';

const initialForm = {
  name: '',
  email: '',
  phone: '',
  serviceType: '',
  message: ''
};

const kathmanduMapUrl =
  'https://www.openstreetmap.org/export/embed.html?bbox=85.2840%2C27.6870%2C85.3640%2C27.7470&layer=mapnik&marker=27.7172%2C85.3240';

const kathmanduMapLink = 'https://www.openstreetmap.org/?mlat=27.7172&mlon=85.3240#map=13/27.7172/85.3240';

const faqs = [
  {
    icon: Camera,
    title: 'How do I book a photoshoot?',
    copy: 'Fill out the contact form or message us directly on WhatsApp. We confirm the details and guide you through the process.'
  },
  {
    icon: Calendar,
    title: 'What information do you need?',
    copy: 'We need the date, type of shoot, location preference, and any special requests you have in mind.'
  },
  {
    icon: Clock,
    title: 'When will we get our photos?',
    copy: 'We deliver final images within 7–14 working days, depending on the type of shoot.'
  }
];

export default function ContactPage() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState({ type: '', message: '' });
  const [submitting, setSubmitting] = useState(false);

  function updateField(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (!form.name.trim() || !form.email.includes('@') || !form.serviceType || !form.message.trim()) {
      setStatus({ type: 'error', message: 'Please enter your name, valid email, service type, and message.' });
      return;
    }

    setSubmitting(true);
    setStatus({ type: '', message: '' });
    try {
      await api.submitContact(form);
      setStatus({ type: 'success', message: 'Message sent. We will get back to you soon.' });
      setForm(initialForm);
    } catch (error) {
      setStatus({ type: 'error', message: error.message || 'Unable to send message right now.' });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <Hero
        eyebrow="Contact Us"
        title="Let’s Create"
        gold="Something Beautiful"
        copy="We’d love to hear from you. Whether you have a question, want to plan a photoshoot, or just want to say hello, feel free to reach out."
        image={imageSet.contactHero}
      />
      <section className="section light-section contact-section">
        <div className="container contact-grid">
          <div>
            <p className="eyebrow">Get in Touch</p>
            <h2>Send Us a Message</h2>
            <div className="gold-rule" />
            <form className="contact-form" onSubmit={handleSubmit}>
              <input name="name" value={form.name} onChange={updateField} placeholder="Your Name" />
              <input name="email" value={form.email} onChange={updateField} placeholder="Your Email" />
              <input name="phone" value={form.phone} onChange={updateField} placeholder="Phone Number" />
              <select name="serviceType" value={form.serviceType} onChange={updateField}>
                <option value="">What are you looking for?</option>
                <option>Weddings</option>
                <option>Portraits</option>
                <option>Events</option>
                <option>Travel</option>
                <option>Commercial</option>
                <option>Nature</option>
              </select>
              <textarea name="message" value={form.message} onChange={updateField} placeholder="Your Message" rows="6" />
              <button className="btn btn-gold" type="submit" disabled={submitting}>
                <Send size={17} /> {submitting ? 'Sending...' : 'Send Message'}
              </button>
              {status.message && <p className={`form-status ${status.type}`}>{status.message}</p>}
              <small>
                <ShieldCheck size={15} /> We respect your privacy. Your information is safe with us.
              </small>
            </form>
          </div>
          <div className="contact-info-map">
            <div className="contact-info">
              <p className="eyebrow">Contact Information</p>
              <Info icon={MapPin} title="Our Studio" copy="Thamel, Kathmandu, Nepal" />
              <Info icon={Phone} title="Call Us" copy="+977 9801234567" />
              <Info icon={Mail} title="Email Us" copy="info@boundlessmoments.com" />
              <Info icon={Clock} title="Working Hours" copy="Mon–Sat, 9:00 AM–6:00 PM" />
            </div>
            <div className="map-card">
              <iframe
                title="Kathmandu, Nepal map"
                src={kathmanduMapUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="map-caption">
                <strong>Kathmandu, Nepal</strong>
                <a href={kathmanduMapLink} target="_blank" rel="noreferrer">
                  View larger map
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="whatsapp-strip">
        <div className="container whatsapp-inner">
          <div className="cta-icon">
            <Camera size={30} />
          </div>
          <div>
            <h3>Have a Quick Question?</h3>
            <p>We usually reply within a few hours.</p>
          </div>
          <a className="btn btn-outline" href="https://wa.me/9779801234567">
            <MessageCircle size={17} /> Chat on WhatsApp
          </a>
        </div>
      </section>

      <section className="section light-section">
        <div className="container">
          <SectionHeader eyebrow="Frequently Asked Questions" title="" />
          <div className="faq-grid">
            {faqs.map((faq) => {
              const Icon = faq.icon;
              return (
                <article key={faq.title} className="faq-card">
                  <div className="round-icon">
                    <Icon size={24} />
                  </div>
                  <h3>{faq.title}</h3>
                  <p>{faq.copy}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}

function Info({ icon: Icon, title, copy }) {
  return (
    <div className="info-row">
      <div className="info-icon">
        <Icon size={20} />
      </div>
      <div>
        <strong>{title}</strong>
        <p>{copy}</p>
      </div>
    </div>
  );
}
