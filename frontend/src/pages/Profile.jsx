import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Profile.css';

const Profile = () => {
  const navigate = useNavigate();
  const [userInfo, setUserInfo] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUserProfile = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          navigate('/login');
          return;
        }

        const response = await fetch('http://localhost:8000/api/users/profile', {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });

        const data = await response.json();
        console.log('Profile Data:', data);

        if (response.ok && data.success) {
          setUserInfo(data.user);
        } else {
          setError(data.message || 'Failed to fetch profile');
          if (response.status === 401) {
            localStorage.removeItem('token');
            navigate('/login');
          }
        }
      } catch (error) {
        console.error('Profile Error:', error);
        setError('Error loading profile');
      } finally {
        setIsLoading(false);
      }
    };

    fetchUserProfile();
  }, [navigate]);

  if (isLoading) {
    return (
      <div className="profile-container">
        <div className="loading">
          <i className="fas fa-spinner fa-spin"></i> Loading Profile...
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="profile-container">
        <div className="error">
          <i className="fas fa-exclamation-circle"></i> {error}
        </div>
      </div>
    );
  }

  if (!userInfo) {
    return (
      <div className="profile-container">
        <div className="error">
          <i className="fas fa-user-slash"></i> No profile information available
        </div>
      </div>
    );
  }

  return (
    <div className="profile-container">
      <div className="profile-card">
        <div className="profile-header">
          <div className="profile-avatar">
            <img
              src={`https://ui-avatars.com/api/?name=${userInfo.firstName}+${userInfo.lastName}&background=random&color=fff&size=200`}
              alt="Profile Avatar"
            />
          </div>
          <h2>{userInfo.firstName} {userInfo.lastName}</h2>
        </div>
        
        <div className="profile-info">
          <div className="info-group">
            <label><i className="fas fa-envelope"></i> Email Address</label>
            <p>{userInfo.email}</p>
          </div>
          
          <div className="info-group">
            <label><i className="fas fa-phone"></i> Phone Number</label>
            <p>{userInfo.phone || 'Not provided'}</p>
          </div>
          
          {userInfo.location && (
            <div className="info-group">
              <label><i className="fas fa-map-marker-alt"></i> Location</label>
              <p>
                <span className="location-icon">📍</span>
                {userInfo.location.address}
              </p>
            </div>
          )}
          
          <div className="info-group">
            <label><i className="fas fa-user-tag"></i> Account Type</label>
            <p>{userInfo.role || 'User'}</p>
          </div>

          {userInfo.createdAt && (
            <div className="info-group">
              <label><i className="fas fa-calendar-alt"></i> Member Since</label>
              <p>{new Date(userInfo.createdAt).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}</p>
            </div>
          )}
        </div>

        <div className="profile-actions">
          <button 
            className="edit-profile-btn"
            onClick={() => navigate('/edit-profile')}
          >
            <i className="fas fa-edit"></i> Edit Profile
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profile; 