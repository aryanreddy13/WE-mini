import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import logoSrc from '../assets/logo.svg';
import { apiPost } from '../utils/api';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const data = await apiPost('/auth/login', { email, password });
      localStorage.setItem('token', data.token);
      localStorage.setItem('currentUser', JSON.stringify(data.user));
      navigate('/dashboard');
    } catch (err) {
      setError(err.message || 'Login failed.');
    }
  };

  return (
    <div className="auth-split">
      <div className="auth-left">
        <div className="auth-brand d-flex align-items-center gap-2">
          <img src={logoSrc} width="40" height="40" alt="FinTrack logo" />
          <span style={{ fontSize: '1.75rem', fontWeight: 600, color: 'var(--text)', letterSpacing: '0.5px' }}>FinTrack</span>
        </div>
        <h1>Take control of your <span className="highlight">wealth</span>.</h1>
        <p className="desc">
          The ultimate personal finance tracker to budget smartly, track expenses, and hit your financial goals effortlessly.
        </p>
      </div>

      <div className="auth-right">
        <div className="auth-form-card fade-in">
          <h2>Welcome Back</h2>
          <p className="subtitle">Sign in to your FinTrack account</p>

          {error && (
            <div style={{ background: 'rgba(220,38,38,0.1)', color: 'var(--danger)', padding: '12px 16px', borderRadius: '8px', marginBottom: '24px', fontSize: '0.875rem', fontWeight: 500 }}>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="auth-form-group">
              <label>Email Address</label>
              <input type="email" className="auth-input" placeholder="Enter your email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </div>
            <div className="auth-form-group">
              <label>Password</label>
              <input type="password" className="auth-input" placeholder="Enter your password" value={password} onChange={(e) => setPassword(e.target.value)} required />
            </div>
            <button type="submit" className="auth-btn">
              Sign In
            </button>
          </form>

          <div className="auth-links">
            Don't have an account? <Link to="/signup">Create account</Link>
          </div>

          <div className="auth-footer-text">
            By signing in, you agree to our Terms of Service and Privacy Policy.
          </div>
        </div>
      </div>
    </div>
  );
}
