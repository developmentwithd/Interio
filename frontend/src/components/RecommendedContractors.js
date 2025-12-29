import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import ContractorCard from './ContractorCard';
import { recommendedContractors } from '../data/recommended-contractors';
import './RecommendedContractors.css';

const RecommendedContractors = () => {
  const location = useLocation();
  const [contractors, setContractors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [userLocation, setUserLocation] = useState(null);

  useEffect(() => {
    // Get user's location
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude
          });
        },
        (error) => {
          console.error('Error getting location:', error);
        }
      );
    }

    // Simulate API call to get contractors
    const fetchContractors = async () => {
      try {
        // In a real app, this would be an API call
        // For now, we'll use the hardcoded data
        const data = recommendedContractors;
        
        // Sort contractors by rating
        const sortedContractors = [...data].sort((a, b) => b.rating - a.rating);
        
        setContractors(sortedContractors);
        setLoading(false);
      } catch (err) {
        setError('Failed to fetch contractors');
        setLoading(false);
      }
    };

    fetchContractors();
  }, []);

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Finding the best contractors for you...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <p>{error}</p>
        <button onClick={() => window.location.reload()}>Try Again</button>
      </div>
    );
  }

  return (
    <div className="recommended-contractors">
      <h2>Recommended Contractors</h2>
      <div className="contractors-grid">
        {contractors.map((contractor) => (
          <ContractorCard 
            key={contractor.id} 
            contractor={contractor}
          />
        ))}
      </div>
    </div>
  );
};

export default RecommendedContractors; 