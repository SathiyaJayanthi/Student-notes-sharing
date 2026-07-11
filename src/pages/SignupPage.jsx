import { useState } from 'react';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { useNavigate, Link } from 'react-router-dom';
import { auth, firebaseConfigured } from '../firebase/config';
import { useAuth } from '../context/AuthContext';

export default function SignupPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    department: '',
    semester: '',
    role: 'student',
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { signupProfile } = useAuth();

  const handleChange = (event) => {
    setForm((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!firebaseConfigured || !auth) {
      setError('Firebase is not configured yet. Add your credentials to the .env file.');
      return;
    }

    setError('');
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, form.email, form.password);
      await signupProfile({
        uid: userCredential.user.uid,
        email: form.email,
        name: form.name,
        department: form.department,
        semester: Number(form.semester),
        role: form.role,
      });
      navigate('/browse');
    } catch (err) {
      setError(err.message);
    }
  };

  if (!firebaseConfigured) {
    return (
      <div className="page">
        <h2>Sign up</h2>
        <p>Firebase is not configured yet. Add your project credentials to the .env file to enable account creation.</p>
      </div>
    );
  }

  return (
    <div className="page">
      <h2>Sign up</h2>
      <form className="form-grid" onSubmit={handleSubmit}>
        <input name="name" value={form.name} onChange={handleChange} placeholder="Full name" required />
        <input name="email" value={form.email} onChange={handleChange} placeholder="Email" type="email" required />
        <input name="password" value={form.password} onChange={handleChange} placeholder="Password" type="password" required />
        <input name="department" value={form.department} onChange={handleChange} placeholder="Department" required />
        <input name="semester" value={form.semester} onChange={handleChange} placeholder="Semester" type="number" required />
        <select name="role" value={form.role} onChange={handleChange}>
          <option value="student">Student</option>
          <option value="admin">Admin</option>
        </select>
        <button type="submit">Create account</button>
        {error && <p>{error}</p>}
      </form>
      <p>Already have an account? <Link to="/login">Login</Link></p>
    </div>
  );
}
