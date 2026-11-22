import { useEffect, useState } from 'react';
import { apiRequest } from '../api.js';
import Field from '../components/Field.jsx';


// admin only page for viewing, editing and removing messages
export default function Messages() {
  const [entries, setEntries] = useState([]);
  const [errorMsg, setErrorMsg] = useState('');
  const [editId, setEditId] = useState(null);
  const [formVal, setFormVal] = useState({});

  const fetchEntries = async () => 
  {
    try {
      setEntries(await apiRequest('/api/contacts'));
      setErrorMsg('');
    } catch (err) {
      setErrorMsg(err.message);
    }
  };

  useEffect(() => {
    fetchEntries();
  }, []);

  const updateField = (e) => setFormVal({ ...formVal, [e.target.name]: e.target.value });

  const onEdit = (item) => {
    setEditId(item._id);
    setFormVal({
      firstName: item.firstName,
      lastName: item.lastName,
      email: item.email,
      phone: item.phone || '',
      message: item.message,
    });
  };

  const saveChanges = async (e) => {
    e.preventDefault();
    try {
      await apiRequest(`/api/contacts/${editId}`, { method: 'PUT', body: formVal });
      setEditId(null);
      await fetchEntries();
    } catch (err) {
      setErrorMsg(err.message);
      
    }
  };

  const removeEntry = async (id) => {
    if (!window.confirm('Remove this message?')) return;
    try {
      await apiRequest(`/api/contacts/${id}`, { method: 'DELETE' });
      await fetchEntries();
    } catch (err) {
      setErrorMsg(err.message);
    }
  };

  return (
    <section>
      <h1>Messages from visitors</h1>
      {errorMsg && <p className="error">{errorMsg}</p>}

      {editId && (
        <form className="card" onSubmit={saveChanges}>
          <h2>Update this message</h2>
          <div className="row">
            <Field label="First name" name="firstName" value={formVal.firstName} onChange={updateField} required />
            <Field label="Surname" name="lastName" value={formVal.lastName} onChange={updateField} required />
          </div>
          <Field label="Email" name="email" type="email" value={formVal.email} onChange={updateField} required />
          <Field label="Phone" name="phone" value={formVal.phone} onChange={updateField} />
          <Field label="Message" name="message" textarea value={formVal.message} onChange={updateField} required />
          <div className="actions">
            <button className="btn" type="submit">Update</button>
            <button className="btn secondary" type="button" onClick={() => setEditId(null)}>Cancel</button>
          </div>
        </form>
      )}

      {entries.length === 0 ? (
        <p>No one's reached out yet.</p>
      ) : (
        <div className="grid">
          {entries.map((item) => (
            <article className="card" key={item._id}>
              <h3>{item.firstName} {item.lastName}</h3>
              <p className="muted">{item.email}{item.phone ? ` · ${item.phone}` : ''}</p>
              <p>{item.message}</p>
              <p className="muted">{new Date(item.createdAt).toLocaleString()}</p>
              <div className="actions">
                <button className="btn small" onClick={() => onEdit(item)}>Edit</button>
                <button className="btn small danger" onClick={() => removeEntry(item._id)}>Delete</button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
