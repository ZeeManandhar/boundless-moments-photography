import {
  CalendarCheck,
  Camera,
  CheckCircle2,
  Clock,
  Gem,
  Heart,
  MapPin,
  Send,
  ShieldCheck,
  Sparkles,
  Users
} from 'lucide-react';
import { useState } from 'react';
import Hero from '../components/Hero.jsx';
import SectionHeader from '../components/SectionHeader.jsx';
import { imageSet } from '../data/demoData.js';
import { api } from '../services/api.js';

const initialBooking = {
  clientName: '',
  email: '',
  phone: '',
  serviceType: '',
  eventDate: '',
  location: '',
  notes: ''
};

const packages = [
  {
    icon: Heart,
    title: 'Signature Wedding',
    copy: 'Full-day storytelling for ceremonies, portraits, family moments, and reception details.',
    meta: '8-10 hours coverage'
  },
  {
    icon: Camera,
    title: 'Editorial Portrait',
    copy: 'A guided portrait session with elegant direction, natural expressions, and refined edits.',
    meta: 'Studio or outdoor'
  },
  {
    icon: Gem,
    title: 'Brand & Events',
    copy: 'Premium images for launches, celebrations, products, teams, and visual campaigns.',
    meta: 'Commercial-ready files'
  }
];

const highlights = [
  { icon: CalendarCheck, title: 'Flexible Scheduling', copy: 'Pick your preferred date and we will confirm availability quickly.' },
  { icon: Sparkles, title: 'Creative Direction', copy: 'We help with mood, styling, locations, and shot planning.' },
  { icon: ShieldCheck, title: 'Secure Booking', copy: 'Your details are sent directly to the admin bookings dashboard.' }
];

export default function BookShootPage() {
  const [form, setForm] = useState(initialBooking);
  const [status, setStatus] = useState({ type: '', message: '' });
  const [submitting, setSubmitting] = useState(false);

  function updateField(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (
      !form.clientName.trim() ||
      !form.email.includes('@') ||
      !form.phone.trim() ||
      !form.serviceType ||
      !form.eventDate ||
      !form.location.trim()
    ) {
      setStatus({
        type: 'error',
        message: 'Please fill name, email, phone, service type, date, and location.'
      });
      return;
    }

    setSubmitting(true);
    setStatus({ type: '', message: '' });
    try {
      await api.submitBooking(form);
      setStatus({ type: 'success', message: 'Booking request sent. We will confirm your shoot soon.' });
      setForm(initialBooking);
    } catch (error) {
      setStatus({ type: 'error', message: error.message || 'Unable to submit booking right now.' });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <Hero
        eyebrow="Book a Shoot"
        title="Reserve Your"
        gold="Perfect Moment"
        copy="Tell us what you are planning and we will craft a photography experience that feels personal, elegant, and unforgettable."
        image={imageSet.wedding}
      />

      <section className="section light-section booking-intro-section">
        <div className="container">
          <SectionHeader
            eyebrow="Choose Your Story"
            title="Photography Sessions With a Premium Touch"
            copy="From wedding celebrations to personal portraits and commercial projects, every booking starts with a clear plan and thoughtful creative direction."
          />
          <div className="booking-package-grid">
            {packages.map((item) => {
              const Icon = item.icon;
              return (
                <article className="booking-package-card" key={item.title}>
                  <div className="round-icon">
                    <Icon size={26} />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.copy}</p>
                  <span>{item.meta}</span>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="booking-form-section">
        <div className="container booking-layout">
          <div className="booking-showcase">
            <p className="eyebrow">Start Planning</p>
            <h2>Book Your Shoot With Boundless Moments</h2>
            <div className="gold-rule" />
            <p>
              Share the date, place, and type of session you want. Your request will appear in the
              admin bookings panel with a Pending status.
            </p>
            <div className="booking-detail-list">
              <span>
                <MapPin size={18} /> Thamel, Kathmandu, Nepal
              </span>
              <span>
                <Clock size={18} /> Mon-Sat, 9:00 AM-6:00 PM
              </span>
              <span>
                <Users size={18} /> Weddings, portraits, events, travel, commercial, nature
              </span>
            </div>
          </div>

          <form className="booking-form" onSubmit={handleSubmit}>
            <div className="booking-form-heading">
              <Camera size={28} />
              <div>
                <p className="eyebrow">Booking Request</p>
                <h3>Tell Us About Your Shoot</h3>
              </div>
            </div>
            <div className="booking-form-grid">
              <input name="clientName" value={form.clientName} onChange={updateField} placeholder="Your Name" />
              <input name="email" value={form.email} onChange={updateField} placeholder="Your Email" />
              <input name="phone" value={form.phone} onChange={updateField} placeholder="Phone Number" />
              <select name="serviceType" value={form.serviceType} onChange={updateField}>
                <option value="">Select Service Type</option>
                <option>Weddings</option>
                <option>Portraits</option>
                <option>Events</option>
                <option>Travel</option>
                <option>Commercial</option>
                <option>Nature</option>
              </select>
              <input name="eventDate" type="date" value={form.eventDate} onChange={updateField} />
              <input name="location" value={form.location} onChange={updateField} placeholder="Shoot Location" />
              <textarea
                name="notes"
                value={form.notes}
                onChange={updateField}
                placeholder="Tell us your idea, timing, mood, guest count, or special requests"
                rows="5"
              />
            </div>
            {status.message && <p className={`form-status ${status.type}`}>{status.message}</p>}
            <button className="btn btn-gold" type="submit" disabled={submitting}>
              <Send size={17} /> {submitting ? 'Sending Request...' : 'Submit Booking Request'}
            </button>
          </form>
        </div>
      </section>

      <section className="section light-section">
        <div className="container booking-highlight-grid">
          {highlights.map((item) => {
            const Icon = item.icon;
            return (
              <article className="booking-highlight-card" key={item.title}>
                <Icon size={30} />
                <h3>{item.title}</h3>
                <p>{item.copy}</p>
                <CheckCircle2 size={18} />
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}
