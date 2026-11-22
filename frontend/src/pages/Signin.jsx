import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../AuthContext.jsx';
import Field from '../components/Field.jsx';

export default function Signin() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [credentials, setCredentials] = useState({ email: '', password: '' });
  const [errorMsg, setErrorMsg] = useState('');

  const updateField = (e) => setCredentials({ ...credentials, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(credentials.email, credentials.password);
      navigate('/');
    } catch (err) {
      setErrorMsg(err.message);
    }
  };

  return (
    <section>
      <h1>Login</h1>
      <form className="card narrow" onSubmit={handleSubmit}>
        {errorMsg && <p className="error">{errorMsg}</p>}
        <Field label="Email" name="email" type="email" value={credentials.email} onChange={updateField} required />
        <Field label="Password" name="password" type="password" value={credentials.password} onChange={updateField} required />
        <button className="btn" type="submit">Login</button>
        <p className="muted">No account? <Link to="/signup">Register</Link></p>
      </form>
    </section>
  );
}
