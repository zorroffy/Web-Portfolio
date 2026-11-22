import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../AuthContext.jsx';
import Field from '../components/Field.jsx';

export default function Signup() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [details, setDetails] = useState({ name: '', email: '', password: '', confirm: '' });
  const [errorMsg, setErrorMsg] = useState('');

  const updateField = (e) => setDetails({ ...details, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (details.password !== details.confirm) return setErrorMsg('passwords not matching try again');
    if (details.password.length < 6) return setErrorMsg('password needs at least 6 characters.');
    try {
      await register(details.name, details.email, details.password);
      navigate('/');
    } catch (err) {
      setErrorMsg(err.message);
    }
  };

  return (
    <section>
      <h1>Register</h1>
      <form className="card narrow" onSubmit={handleSubmit}>
        {errorMsg && <p className="error">{errorMsg}</p>}
        <Field label="Name" name="name" value={details.name} onChange={updateField} required />
        <Field label="Email" name="email" type="email" value={details.email} onChange={updateField} required />
        <Field label="Password" name="password" type="password" value={details.password} onChange={updateField} required />
        <Field label="Confirm password" name="confirm" type="password" value={details.confirm} onChange={updateField} required />
        <button className="btn" type="submit">Create account</button>
        <p className="muted">Already registered? <Link to="/signin">Login</Link></p>
      </form>
    </section>
  );
}
