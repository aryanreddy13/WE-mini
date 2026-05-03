import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import logoSrc from '../assets/logo.svg';
import { apiPost } from '../utils/api';

export default function Signup() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const data = await apiPost('/auth/register', { name, email, password });
      localStorage.setItem('token', data.token);
      localStorage.setItem('currentUser', JSON.stringify(data.user));
      navigate('/dashboard');
    } catch (err) {
      setError(err.message || 'Registration failed.');
    }
  };

  return (
    <div className="auth-split">
      <div className="auth-left">
        <div className="auth-brand d-flex align-items-center gap-2">
          <img src={logoSrc} width="40" height="40" alt="FinTrack logo" />
          <span style={{ fontSize: '1.75rem', fontWeight: 600, color: 'var(--text)', letterSpacing: '0.5px' }}>FinTrack</span>
        </div>
        <h1>Start building your <span className="highlight">future</span>.</h1>
        <p className="desc">
          Join FinTrack today to get a clear overview of your finances and make smarter money decisions.
        </p>
      </div>

      <div className="auth-right">
        <div className="auth-form-card fade-in">
          <h2>Create Account</h2>
          <p className="subtitle">Start tracking your finances today</p>

          {error && (
            <div style={{ background: 'rgba(220,38,38,0.1)', color: 'var(--danger)', padding: '12px 16px', borderRadius: '8px', marginBottom: '24px', fontSize: '0.875rem', fontWeight: 500 }}>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="auth-form-group">
              <label>Full Name</label>
              <input type="text" className="auth-input" placeholder="John Doe" value={name} onChange={(e) => setName(e.target.value)} required />
            </div>
            <div className="auth-form-group">
              <label>Email Address</label>
              <input type="email" className="auth-input" placeholder="john@example.com" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </div>
            <div className="auth-form-group">
              <label>Password</label>
              <input type="password" className="auth-input" placeholder="Create a password" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={6} />
            </div>
            <button type="submit" className="auth-btn">
              Create Account
            </button>
          </form>

          <div className="auth-links">
            Already have an account? <Link to="/login">Sign in</Link>
          </div>

          <div className="auth-footer-text">
            By creating an account, you agree to our Terms of Service and Privacy Policy.
          </div>
        </div>
      </div>
    </div>
  );
}
