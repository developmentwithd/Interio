import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Modal from '../components/Modal';
import './Auth.css';

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const response = await axios.post('http://localhost:8000/api/auth/login', formData);
      
      if (!response.data.user || !response.data.user._id) {
        throw new Error('Invalid response from server: missing user data');
      }

      localStorage.setItem('token', response.data.token);
      localStorage.setItem('userId', response.data.user._id);
      
      if (response.data.user.profilePicture) {
        localStorage.setItem('userAvatar', response.data.user.profilePicture);
      } else {
        const email = response.data.user.email;
        const defaultAvatar = `https://www.gravatar.com/avatar/${email}?d=identicon&s=200`;
        localStorage.setItem('userAvatar', defaultAvatar);
      }
      
      console.log('Stored user ID:', response.data.user._id); // Debug log
      setShowModal(true);
    } catch (err) {
      console.error('Login error:', err);
      setError(err.response?.data?.message || err.message || 'An error occurred during login');
    } finally {
      setIsLoading(false);
    }
  };

  const handleModalClose = () => {
    setShowModal(false);
    navigate('/home', { replace: true });
  };

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h2>Login</h2>
        {error && <div className="error-message">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              disabled={isLoading}
            />
          </div>
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              disabled={isLoading}
            />
          </div>
          <button type="submit" className="auth-button" disabled={isLoading}>
            {isLoading ? 'Logging in...' : 'Login'}
          </button>
        </form>
        <p className="auth-link">
          Don't have an account? <span onClick={() => navigate('/register')}>Register here</span>
        </p>
      </div>

      <Modal
        isOpen={showModal}
        message="Login successful! You will be redirected to the home page."
        onClose={handleModalClose}
      />
    </div>
  );
};

export default Login; 