import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Header.css';

const Header = () => {
  const navigate = useNavigate();
  const [showDropdown, setShowDropdown] = useState(false);
  const [userInfo, setUserInfo] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const dropdownRef = useRef(null);
  const avatarRef = useRef(null);

  useEffect(() => {
    const fetchUserInfo = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          setIsLoading(false);
          return;
        }

        const response = await fetch('http://localhost:8000/api/users/profile', {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });

        if (response.ok) {
          const data = await response.json();
          if (data.success && data.user) {
            setUserInfo(data.user);
          }
        } else {
          // If token is invalid, clear local storage
          localStorage.removeItem('token');
          localStorage.removeItem('user');
        }
      } catch (error) {
        console.error('Error fetching user info:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchUserInfo();
  }, []);

  useEffect(() => {
    const handleGlobalClick = (event) => {
      // Check if the click is outside both the dropdown and avatar
      const isClickInsideDropdown = dropdownRef.current?.contains(event.target);
      const isClickOnAvatar = avatarRef.current?.contains(event.target);

      if (!isClickInsideDropdown && !isClickOnAvatar) {
        setShowDropdown(false);
      }
    };

    const handleEscapeKey = (event) => {
      if (event.key === 'Escape') {
        setShowDropdown(false);
      }
    };

    // Add event listeners
    window.addEventListener('click', handleGlobalClick);
    window.addEventListener('keydown', handleEscapeKey);

    // Cleanup event listeners
    return () => {
      window.removeEventListener('click', handleGlobalClick);
      window.removeEventListener('keydown', handleEscapeKey);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUserInfo(null);
    setShowDropdown(false);
    navigate('/login');
  };

  const handleProfileClick = () => {
    setShowDropdown(false);
    navigate('/profile');
  };

  const handleMyDesignsClick = () => {
    setShowDropdown(false);
    navigate('/my-designs');
  };

  const handleFavoritesClick = () => {
    setShowDropdown(false);
    navigate('/favorites');
  };

  const handleAvatarClick = (e) => {
    e.stopPropagation(); // Prevent the click from bubbling up
    setShowDropdown(prev => !prev);
  };

  if (isLoading) {
    return (
      <header className="header">
        <div className="header-content">
          <div className="logo">
            <Link to="/">Civil</Link>
          </div>
          <nav className="nav-links">
            <Link to="/">Home</Link>
            <Link to="/designs">Designs</Link>
            <Link to="/about">About</Link>
            <Link to="/contact">Contact</Link>
          </nav>
        </div>
      </header>
    );
  }

  return (
    <header className="header">
      <div className="header-content">
        <div className="logo">
          <Link to="/">Civil</Link>
        </div>
        <nav className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/designs">Designs</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </nav>
        {userInfo ? (
          <div className="user-menu" ref={dropdownRef}>
            <div 
              className="user-avatar" 
              onClick={handleAvatarClick}
              ref={avatarRef}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  handleAvatarClick(e);
                }
              }}
            >
              <img
                src={`https://ui-avatars.com/api/?name=${userInfo.firstName}+${userInfo.lastName}&background=random`}
                alt="User Avatar"
              />
            </div>
            {showDropdown && (
              <div className="user-dropdown">
                <div className="user-info">
                  <h3>{userInfo.firstName} {userInfo.lastName}</h3>
                  <p>{userInfo.email}</p>
                  {userInfo.location && userInfo.location.address && (
                    <p className="user-location">
                      <i className="fas fa-map-marker-alt"></i>
                      {userInfo.location.address}
                    </p>
                  )}
                </div>
                <div className="dropdown-links">
                  <button onClick={handleProfileClick}>
                    <i className="fas fa-user"></i> User Profile
                  </button>
                  <button onClick={handleMyDesignsClick}>
                    <i className="fas fa-pencil-ruler"></i> My Designs
                  </button>
                  <button onClick={handleFavoritesClick}>
                    <i className="fas fa-heart"></i> Favorites
                  </button>
                  <button onClick={handleLogout} className="logout-btn">
                    <i className="fas fa-sign-out-alt"></i> Logout
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="auth-buttons">
            <Link to="/login" className="login-btn">Login</Link>
            <Link to="/register" className="register-btn">Register</Link>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header; 