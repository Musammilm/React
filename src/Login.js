import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Login.css';


const LoginPage = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const VALID_EMAIL = 'sammil@gmail.com';
  const VALID_PASSWORD = '123456';

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (formData.email === VALID_EMAIL && formData.password === VALID_PASSWORD) {
      alert('Login successful!');
      navigate('/retrieve');
    } else {
      setError('Invalid email or password');
    }
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <form className="login-box" onSubmit={handleSubmit}>
          <h2 className="login-title">Login</h2>

          {error && <div className="login-error">{error}</div>}

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            required
          />

          <button type="submit" className="login-button">
            Login
          </button>

          <div className="signup-link">
            Don't have an account?{' '}
            <button type="button" onClick={() => navigate('/signup')} className="signup-button">
              Sign Up
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
