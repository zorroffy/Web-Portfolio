import { Link } from 'react-router-dom';
import { useAuth } from '../AuthContext.jsx';

// the name and skills go here
const NAME = 'Tenzin Sherap';
const skillsList = ['JavaScript', 'MongoDB', 'JWT Auth', 'React', 'REST APIs', 'Node.js', 'Express'];

export default function Home() {
  const { currentUser } = useAuth();

  return (
    <>
      <section className="hero">
        <p className="eyebrow">Web Developer</p>
        <h1>Hi, this is {NAME}</h1>
        <p className="lead">
          I build full stack web apps with the MERN stack, building everything from
          the backend to smooth, easy-to-use frontends.
        </p>
        <div className="chips">
          {skillsList.map((s) => (
            <span className="chip" key={s}>{s}</span>
          ))}
        </div>
        <div className="actions">
          {currentUser ? (
            <>
              <Link className="btn" to="/projects">View projects</Link>
              <Link className="btn secondary" to="/education">View education</Link>
            </>
          ) : (
            <>
              <Link className="btn" to="/contact">Let's get in touch</Link>
              <Link className="btn secondary" to="/signin">Login</Link>
            </>
          )}
        </div>
      </section>

      <section className="highlights">
        <div className="highlight">
          <div className="icon">💻</div>
          <h3>Projects</h3>
          <p>Check out some of the projects I've been working on.</p>
        </div>
        <div className="highlight">
          <div className="icon">🎓</div>
          <h3>Education</h3>
          <p>A look at what I've learned and the skills I've picked up along the way.</p>
        </div>
        <div className="highlight">
          <div className="icon">✉️</div>
          <h3>Contact</h3>
          <p>If you have a question, please send me a message.</p>
        </div>
      </section>
    </>
  );
}
