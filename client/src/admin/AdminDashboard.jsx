import { CalendarCheck, Camera, Eye, MessageSquare, Plus, Smile, Star } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { LoadingState } from '../components/StateBlocks.jsx';
import { api } from '../services/api.js';

const defaults = {
  counts: {
    bookings: 0,
    inquiries: 0,
    portfolio: 0,
    clients: 150,
    views: 12840
  },
  recentInquiries: [],
  recentBookings: [],
  categories: []
};

export default function AdminDashboard() {
  const [data, setData] = useState(defaults);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .dashboard()
      .then(setData)
      .catch(() => setData(defaults))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <LoadingState label="Loading dashboard..." />;
  }

  const cards = [
    ['Total Bookings', data.counts.bookings, CalendarCheck],
    ['Total Inquiries', data.counts.inquiries, MessageSquare],
    ['Portfolio Projects', data.counts.portfolio, Camera],
    ['Happy Clients', `${data.counts.clients}+`, Smile],
    ['Website Views', data.counts.views.toLocaleString(), Eye]
  ];

  return (
    <div className="admin-page">
      <div className="admin-stat-grid">
        {cards.map(([label, value, Icon]) => (
          <article key={label} className="admin-stat-card">
            <Icon size={24} />
            <strong>{value}</strong>
            <span>{label}</span>
          </article>
        ))}
      </div>

      <div className="admin-columns">
        <Panel title="Recent Inquiries">
          {data.recentInquiries.length ? (
            data.recentInquiries.map((item) => <Row key={item._id} title={item.name} detail={item.serviceType} status={item.status} />)
          ) : (
            <p>No inquiries yet.</p>
          )}
        </Panel>
        <Panel title="Recent Bookings">
          {data.recentBookings.length ? (
            data.recentBookings.map((item) => <Row key={item._id} title={item.clientName} detail={item.serviceType} status={item.status} />)
          ) : (
            <p>No bookings yet.</p>
          )}
        </Panel>
      </div>

      <div className="admin-columns">
        <Panel title="Popular Portfolio Categories">
          <div className="category-bars">
            {data.categories.map((item) => (
              <div key={item._id || item.category}>
                <span>{item._id || item.category}</span>
                <div>
                  <i style={{ width: `${Math.min(100, Number(item.count) * 18)}%` }} />
                </div>
                <strong>{item.count}</strong>
              </div>
            ))}
          </div>
        </Panel>
        <Panel title="Quick Actions">
          <div className="quick-actions">
            <Link className="btn btn-gold" to="/admin/portfolio">
              <Plus size={17} /> Add Portfolio Item
            </Link>
            <Link className="btn btn-outline" to="/admin/gallery">
              <Plus size={17} /> Add Gallery Image
            </Link>
            <Link className="btn btn-outline" to="/admin/testimonials">
              <Star size={17} /> Add Testimonial
            </Link>
          </div>
        </Panel>
      </div>
    </div>
  );
}

function Panel({ title, children }) {
  return (
    <section className="admin-panel">
      <h2>{title}</h2>
      {children}
    </section>
  );
}

function Row({ title, detail, status }) {
  return (
    <div className="admin-row">
      <div>
        <strong>{title}</strong>
        <span>{detail}</span>
      </div>
      <em>{status}</em>
    </div>
  );
}
