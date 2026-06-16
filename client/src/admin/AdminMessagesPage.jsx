import { Trash2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { ErrorState, LoadingState } from '../components/StateBlocks.jsx';
import { api } from '../services/api.js';

const statusOptions = ['New', 'Read', 'Replied', 'Confirmed', 'Pending', 'Cancelled'];

export default function AdminMessagesPage({ type }) {
  const endpoint = type === 'bookings' ? 'bookings' : 'contacts';
  const title = type === 'bookings' ? 'Bookings' : 'Contact Inquiries';
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api
      .list(endpoint)
      .then((data) => setItems(data.items || data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [endpoint]);

  async function updateStatus(id, status) {
    try {
      const data = await api.update(endpoint, id, { status });
      setItems((current) => current.map((item) => (item._id === id ? data.item : item)));
    } catch (err) {
      setError(err.message);
    }
  }

  async function removeItem(id) {
    if (!window.confirm('Delete this record?')) {
      return;
    }
    try {
      await api.remove(endpoint, id);
      setItems((current) => current.filter((item) => item._id !== id));
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="admin-page">
      <section className="admin-panel">
        <p className="eyebrow">Manage</p>
        <h2>{title}</h2>
        {error && <ErrorState message={error} />}
        {loading ? (
          <LoadingState />
        ) : (
          <div className="message-list">
            {items.map((item) => (
              <article key={item._id} className="message-card">
                <div>
                  <h3>{item.name || item.clientName}</h3>
                  <p>{item.email}</p>
                  <p>{item.phone}</p>
                </div>
                <div>
                  <strong>{item.serviceType}</strong>
                  <p>{item.message || item.notes || item.eventDate}</p>
                </div>
                <select value={item.status} onChange={(event) => updateStatus(item._id, event.target.value)}>
                  {statusOptions.map((status) => (
                    <option key={status}>{status}</option>
                  ))}
                </select>
                <button type="button" onClick={() => removeItem(item._id)} aria-label="Delete record">
                  <Trash2 size={16} />
                </button>
              </article>
            ))}
            {!items.length && <p>No records yet.</p>}
          </div>
        )}
      </section>
    </div>
  );
}
