import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import ContractorCard from '../components/ContractorCard';
import { getUserLocation } from '../services/locationService';
import './RecommendedContractors.css';

const RecommendedContractors = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { contractors } = location.state || {};
  const [userLocation, setUserLocation] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUserLocation = async () => {
      try {
        const location = await getUserLocation();
        setUserLocation(location);
      } catch (err) {
        console.error('Error getting user location:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchUserLocation();
  }, []);

  if (!contractors || contractors.length === 0) {
    return (
      <div className="no-data">
        <h2>No contractor data available</h2>
        <button onClick={() => navigate('/')}>Go Back to Home</button>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="loading">
        <div className="loading-spinner"></div>
        <p>Getting your location...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error">
        <h3>Error loading location</h3>
        <p>{error}</p>
        <button onClick={() => window.location.reload()} className="retry-button">
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="recommended-contractors">
      {userLocation && (
        <p className="location-info">
          Showing contractors near your location
        </p>
      )}
      <div className="contractors-grid">
        {contractors.map(contractor => (
          <ContractorCard 
            key={contractor.id} 
            contractor={contractor}
            userLocation={userLocation}
          />
        ))}
      </div>

      <div className="back-section">
        <button onClick={() => navigate('/')} className="back-button">
          Back to Home
        </button>
      </div>
    </div>
  );
};

export default RecommendedContractors; 