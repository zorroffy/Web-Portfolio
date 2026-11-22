import { useState } from 'react';
import { apiRequest } from '../api.js';
import Field from '../components/Field.jsx';

const blankMessage = { firstName: '', lastName: '', email: '', phone: '', message: '' };

export default function Contact() {
  const [formVal, setFormVal] = useState(blankMessage);
  const [status, setStatus] = useState({ type: '', text: '' });
  const [isSending, setIsSending] = useState(false);

  const updateField = (e) => setFormVal({ ...formVal, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSending(true);
    try {
      await apiRequest('/api/contacts', { method: 'POST', body: formVal });
      setStatus({ type: 'success', text: 'Thanks for reaching out, your message has been sent.' });
      setFormVal(blankMessage);
    } catch (err) {
      setStatus({ type: 'error', text: err.message });
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section>
      <h1>Contact me</h1>
      <form className="card narrow" onSubmit={handleSubmit}>
        {status.text && <p className={status.type}>{status.text}</p>}
        <div className="row">
          <Field label="First name" name="firstName" value={formVal.firstName} onChange={updateField} required />
          <Field label="Surname" name="lastName" value={formVal.lastName} onChange={updateField} required />
        </div>
        <Field label="Email" name="email" type="email" value={formVal.email} onChange={updateField} required />
        <Field label="Phone" name="phone" type="tel" value={formVal.phone} onChange={updateField} />
        <Field label="Message" name="message" textarea value={formVal.message} onChange={updateField} required />
        <button className="btn" type="submit" disabled={isSending}>{isSending ? 'message sending...' : 'Send'}</button>
      </form>
    </section>
  );
}
