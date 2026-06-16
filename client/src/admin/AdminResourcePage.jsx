import { Edit3, Plus, Save, Trash2, Upload, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { ErrorState, LoadingState } from '../components/StateBlocks.jsx';
import { api } from '../services/api.js';
import { resourceConfig } from './resourceConfig.js';

export default function AdminResourcePage({ resource }) {
  const config = resourceConfig[resource];
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({});
  const [file, setFile] = useState(null);
  const [editingId, setEditingId] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const emptyForm = useMemo(
    () =>
      config.fields.reduce((acc, field) => {
        acc[field.name] = field.type === 'checkbox' ? false : '';
        return acc;
      }, {}),
    [config.fields]
  );

  useEffect(() => {
    setForm(emptyForm);
  }, [emptyForm]);

  useEffect(() => {
    loadItems();
  }, [config.endpoint]);

  async function loadItems() {
    setLoading(true);
    try {
      const data = await api.list(config.endpoint);
      setItems(data.items || data);
      setError('');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  function updateField(event) {
    const { name, type, checked, value } = event.target;
    setForm((current) => ({ ...current, [name]: type === 'checkbox' ? checked : value }));
  }

  function editItem(item) {
    setEditingId(item._id);
    setFile(null);
    setForm({ ...emptyForm, ...item });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function resetForm() {
    setEditingId('');
    setFile(null);
    setForm(emptyForm);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    for (const field of config.fields) {
      if (field.required && !String(form[field.name] || '').trim()) {
        setError(`${field.label} is required.`);
        return;
      }
    }

    setSaving(true);
    setError('');
    try {
      let payload = form;
      let hasFile = false;
      if (config.imageUpload) {
        const formData = new FormData();
        Object.entries(form).forEach(([key, value]) => formData.append(key, value));
        if (file) {
          formData.append('image', file);
        }
        payload = formData;
        hasFile = true;
      }

      if (editingId) {
        await api.update(config.endpoint, editingId, payload, hasFile);
      } else {
        await api.create(config.endpoint, payload, hasFile);
      }
      resetForm();
      await loadItems();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  async function removeItem(id) {
    if (!window.confirm('Delete this item?')) {
      return;
    }
    try {
      await api.remove(config.endpoint, id);
      setItems((current) => current.filter((item) => item._id !== id));
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="admin-page">
      <section className="admin-panel">
        <div className="admin-panel-heading">
          <div>
            <p className="eyebrow">Manage</p>
            <h2>{config.title}</h2>
          </div>
          <button className="btn btn-outline" type="button" onClick={resetForm}>
            <Plus size={16} /> New
          </button>
        </div>
        {error && <ErrorState message={error} />}
        <form className="admin-form" onSubmit={handleSubmit}>
          {config.fields.map((field) => (
            <label key={field.name} className={field.type === 'checkbox' ? 'checkbox-field' : ''}>
              <span>{field.label}</span>
              {renderField(field, form[field.name], updateField)}
            </label>
          ))}
          {config.imageUpload && (
            <label>
              <span>Upload Image</span>
              <div className="file-control">
                <Upload size={17} />
                <input type="file" accept="image/*" onChange={(event) => setFile(event.target.files?.[0] || null)} />
              </div>
              <small>Local multer upload is used. Swap the server upload middleware for cloud storage when needed.</small>
            </label>
          )}
          <div className="button-row">
            <button className="btn btn-gold" type="submit" disabled={saving}>
              <Save size={17} /> {saving ? 'Saving...' : editingId ? 'Update' : 'Create'}
            </button>
            {editingId && (
              <button className="btn btn-outline" type="button" onClick={resetForm}>
                <X size={17} /> Cancel
              </button>
            )}
          </div>
        </form>
      </section>

      <section className="admin-panel">
        <h2>All {config.title}</h2>
        {loading ? (
          <LoadingState />
        ) : (
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Preview</th>
                  {config.columns.map((column) => (
                    <th key={column}>{column}</th>
                  ))}
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item) => (
                  <tr key={item._id}>
                    <td>{item.imageUrl ? <img src={item.imageUrl} alt={item.title || item.name} /> : '—'}</td>
                    {config.columns.map((column) => (
                      <td key={column}>{String(item[column] ?? '—')}</td>
                    ))}
                    <td>
                      <div className="table-actions">
                        <button type="button" onClick={() => editItem(item)} aria-label="Edit item">
                          <Edit3 size={16} />
                        </button>
                        <button type="button" onClick={() => removeItem(item._id)} aria-label="Delete item">
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}

function renderField(field, value, onChange) {
  if (field.type === 'textarea') {
    return <textarea name={field.name} value={value || ''} onChange={onChange} rows="4" />;
  }
  if (field.type === 'select') {
    return (
      <select name={field.name} value={value || ''} onChange={onChange}>
        <option value="">Select</option>
        {field.options.map((option) => (
          <option key={option} value={option === 'standard' ? '' : option}>
            {option}
          </option>
        ))}
      </select>
    );
  }
  if (field.type === 'checkbox') {
    return <input name={field.name} type="checkbox" checked={Boolean(value)} onChange={onChange} />;
  }
  return <input name={field.name} type={field.type || 'text'} value={value || ''} onChange={onChange} />;
}
