import { useEffect, useState } from 'react';
import { apiRequest } from '../api.js';
import { useAuth } from '../AuthContext.jsx';
import Field from './Field.jsx';

// shows the list and form, but only the admin can add, edit or remove entries
export default function ResourceManager({ title, endpoint, empty }) {
  const { isAdmin } = useAuth();
  const [entries, setEntries] = useState([]);
  const [formVal, setFormVal] = useState(empty);
  const [editId, setEditId] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [fetching, setFetching] = useState(true);

  const fetchEntries = async () => {
    try {
      setEntries(await apiRequest(endpoint));
      setErrorMsg('');
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setFetching(false);
    }
  };

  useEffect(() => {
    fetchEntries();
  }, [endpoint]);

  const updateField = (e) => setFormVal({ ...formVal, [e.target.name]: e.target.value });

  const resetForm = () => {
    setFormVal(empty);
    setEditId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId) await apiRequest(`${endpoint}/${editId}`, { method: 'PUT', body: formVal });
      else await apiRequest(endpoint, { method: 'POST', body: formVal });
      resetForm();
      await fetchEntries();
    } catch (err) {
      setErrorMsg(err.message);
    }
  };

  const onEdit = (entry) => {
    setEditId(entry._id);
    setFormVal({
      title: entry.title || '',
      firstName: entry.firstName || '',
      lastName: entry.lastName || '',
      email: entry.email || '',
      completion: entry.completion ? entry.completion.slice(0, 10) : '',
      description: entry.description || '',
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const removeEntry = async (id) => {
    if (!window.confirm('Remove this entry?')) return;
    try {
      await apiRequest(`${endpoint}/${id}`, { method: 'DELETE' });
      await fetchEntries();
    } catch (err) {
      setErrorMsg(err.message);
    }
  };

  return (
    <section>
      <h1>{title}</h1>
      {errorMsg && <p className="error">{errorMsg}</p>}

      {isAdmin && (
        <form className="card" onSubmit={handleSubmit}>
          <h2>{editId ? `Update ${title} entry` : `New ${title} entry`}</h2>
          <Field label="Title" name="title" value={formVal.title} onChange={updateField} required />
          <div className="row">
            <Field label="First name" name="firstName" value={formVal.firstName} onChange={updateField} />
            <Field label="Surname" name="lastName" value={formVal.lastName} onChange={updateField} />
          </div>
          <Field label="Email" name="email" type="email" value={formVal.email} onChange={updateField} />
          <Field label="Completion date" name="completion" type="date" value={formVal.completion} onChange={updateField} required />
          <Field label="Description" name="description" textarea value={formVal.description} onChange={updateField} />
          <div className="actions">
            <button className="btn" type="submit">{editId ? 'Update' : 'Add'}</button>
            {editId && <button className="btn secondary" type="button" onClick={resetForm}>Cancel</button>}
          </div>
        </form>
      )}

      {fetching ? (
        <p>Getting things ready...</p>
      ) : entries.length === 0 ? (
        <p>Add something to get started!</p>
      ) : (
        <div className="grid">
          {entries.map((entry) => (
            <article className="card" key={entry._id}>
              <h3>{entry.title}</h3>
              <p className="muted">
                {[entry.firstName, entry.lastName].filter(Boolean).join(' ')}
                {entry.email ? ` · ${entry.email}` : ''}
              </p>
              <p className="muted">Completed: {new Date(entry.completion).toLocaleDateString()}</p>
              {entry.description && <p>{entry.description}</p>}
              {isAdmin && (
                <div className="actions">
                  <button className="btn small" onClick={() => onEdit(entry)}>Edit</button>
                  <button className="btn small danger" onClick={() => removeEntry(entry._id)}>Delete</button>
                </div>
              )}
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
