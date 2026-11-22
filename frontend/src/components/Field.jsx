export default function Field


({ label, name, value, onChange, type = 'text', textarea = false, required = false }) {
  const props = { id: name, name, value, onChange, required };
  return (
    <div className="field">
      <label htmlFor={name}>{label}{required && ' *'}</label>
      {textarea ? <textarea rows="4" {...props} /> : <input type={type} {...props} />}
    </div>
  );
}
