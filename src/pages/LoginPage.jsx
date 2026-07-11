import { useState } from 'react';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth, firebaseConfigured } from '../firebase/config';
import { useNavigate, Link } from 'react-router-dom';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!firebaseConfigured || !auth) {
      setError('Firebase is not configured yet. Add your credentials to the .env file.');
      return;
    }

    setError('');
    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate('/browse');
    } catch (err) {
      setError(err.message);
    }
  };

  if (!firebaseConfigured) {
    return (
      <div className="page">
        <h2>Login</h2>
        <p>Firebase is not configured yet. Add your project credentials to the .env file to enable authentication.</p>
      </div>
    );
  }

  return (
    <div className="page">
      <h2>Login</h2>
      <form className="form-grid" onSubmit={handleSubmit}>
        <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" type="email" required />
        <input value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" type="password" required />
        <button type="submit">Login</button>
        {error && <p>{error}</p>}
      </form>
      <p>Need an account? <Link to="/signup">Sign up</Link></p>
    </div>
  );
}
