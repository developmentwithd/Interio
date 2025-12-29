import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import defaultAvatar from '../assets/user.png';
import './HomeNavbar.css';

const HomeNavbar = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const [showDropdown, setShowDropdown] = useState(false);
  const [userAvatar, setUserAvatar] = useState(defaultAvatar);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const storedAvatar = localStorage.getItem('userAvatar');
    if (storedAvatar) {
      setUserAvatar(storedAvatar);
    }
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userId');
    localStorage.removeItem('userAvatar');
    setShowDropdown(false);
    navigate('/login');
  };

  const toggleDropdown = (e) => {
    e.stopPropagation();
    setShowDropdown(!showDropdown);
  };

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/">Interio</Link>
      </div>
      <div className="navbar-links">
        <Link to="/home" className="nav-link">
          <i className="fas fa-home"></i>
          <span>Home</span>
        </Link>
        <Link to="/interior" className="nav-link">
          <i className="fas fa-couch"></i>
          <span>Interior</span>
        </Link>
        <Link to="/about" className="nav-link">
          <i className="fas fa-info-circle"></i>
          <span>About</span>
        </Link>
        <Link to="/contact" className="nav-link">
          <i className="fas fa-envelope"></i>
          <span>Contact</span>
        </Link>
        <Link to="/user-design" className="nav-link">
          <i className="fas fa-pencil-ruler"></i>
          <span>Design</span>
        </Link>
        <Link to="/furniture" className="nav-link">
          <i className="fas fa-chair"></i>
          <span>Furniture</span>
        </Link>
        <Link to="/paint" className="nav-link">
          <i className="fas fa-paint-roller"></i>
          <span>Paint</span>
        </Link>
        {token ? (
          <div className="user-menu" ref={dropdownRef}>
            <div className="user-avatar" onClick={toggleDropdown}>
              <img 
                src={userAvatar} 
                alt="User Avatar" 
                className="user-avatar-img"
                onError={() => setUserAvatar(defaultAvatar)} 
              />
            </div>
            {showDropdown && (
              <div className="user-dropdown">
                <div className="dropdown-links">
                  <Link to="/profile" className="dropdown-link" onClick={() => setShowDropdown(false)}>
                    <span className="dropdown-icon">👤</span>
                    User Profile
                  </Link>
                  <Link to="/my-designs" className="dropdown-link" onClick={() => setShowDropdown(false)}>
                    <span className="dropdown-icon">🎨</span>
                    My Designs
                  </Link>
                  <Link to="/favorites" className="dropdown-link" onClick={() => setShowDropdown(false)}>
                    <span className="dropdown-icon">❤️</span>
                    Favorites
                  </Link>
                  <div className="dropdown-separator"></div>
                  <button onClick={handleLogout} className="logout-btn">
                    <span className="dropdown-icon">🚪</span>
                    Logout
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          <> 
            <Link to="/login" className="nav-link">
              <i className="fas fa-sign-in-alt"></i>
              <span>Login</span>
            </Link>
            <Link to="/register" className="nav-link">
              <i className="fas fa-user-plus"></i>
              <span>Register</span>
            </Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default HomeNavbar; 