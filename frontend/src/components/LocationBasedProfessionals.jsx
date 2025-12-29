import React, { useState, useEffect } from 'react';
import { getUserLocation } from '../services/locationService';
import ContractorCard from './ContractorCard';
import { recommendedContractors } from '../data/recommended-contractors';
import './LocationBasedProfessionals.css';

const LocationBasedProfessionals = ({ formData }) => {
  const [professionals, setProfessionals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [userLocation, setUserLocation] = useState(null);

  // Function to calculate distance between two points using Haversine formula
  const calculateDistance = (lat1, lon1, lat2, lon2) => {
    const R = 6371; // Radius of the earth in km
    const dLat = deg2rad(lat2 - lat1);
    const dLon = deg2rad(lon2 - lon1);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(deg2rad(lat1)) * Math.cos(deg2rad(lat2)) *
      Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const distance = R * c; // Distance in km
    return distance;
  };

  const deg2rad = (deg) => {
    return deg * (Math.PI / 180);
  };

  // Function to filter professionals based on form preferences
  const filterByPreferences = (contractors) => {
    if (!formData) return contractors;

    return contractors.filter(contractor => {
      if (!contractor) return false;

      // Filter by project type
      if (formData.projectType && contractor.specialties) {
        const hasMatchingSpecialty = contractor.specialties.some(specialty => 
          specialty.toLowerCase().includes(formData.projectType.toLowerCase())
        );
        if (!hasMatchingSpecialty) return false;
      }

      // Filter by budget range
      if (formData.budget && contractor.priceRange) {
        const [minBudget, maxBudget] = formData.budget.split('-').map(Number);
        if (contractor.priceRange.min > maxBudget || contractor.priceRange.max < minBudget) {
          return false;
        }
      }

      return true;
    });
  };

  useEffect(() => {
    const fetchLocationAndProfessionals = async () => {
      try {
        setLoading(true);
        setError(null);

        // Get user's location
        const location = await getUserLocation();
        console.log('User location:', location);
        setUserLocation(location);

        // Filter professionals based on distance (within 50km radius)
        const nearbyProfessionals = recommendedContractors.filter(contractor => {
          if (!contractor || !contractor.coordinates) {
            console.log('Contractor missing coordinates:', contractor?.name);
            return false;
          }
          const distance = calculateDistance(
            location.latitude,
            location.longitude,
            contractor.coordinates.latitude,
            contractor.coordinates.longitude
          );
          console.log(`Distance to ${contractor.name}: ${distance.toFixed(2)}km`);
          return distance <= 50; // 50km radius
        });

        console.log('Nearby professionals:', nearbyProfessionals);

        // Further filter by form preferences
        const filteredProfessionals = filterByPreferences(nearbyProfessionals);
        console.log('Filtered professionals:', filteredProfessionals);

        // Sort by rating and distance
        const sortedProfessionals = filteredProfessionals.sort((a, b) => {
          // First sort by rating
          if (b.rating !== a.rating) {
            return b.rating - a.rating;
          }
          // Then by distance
          const distanceA = calculateDistance(
            location.latitude,
            location.longitude,
            a.coordinates.latitude,
            a.coordinates.longitude
          );
          const distanceB = calculateDistance(
            location.latitude,
            location.longitude,
            b.coordinates.latitude,
            b.coordinates.longitude
          );
          return distanceA - distanceB;
        });

        setProfessionals(sortedProfessionals);
      } catch (err) {
        console.error('Error:', err);
        setError(err.message || 'Failed to fetch professionals');
      } finally {
        setLoading(false);
      }
    };

    fetchLocationAndProfessionals();
  }, [formData]);

  if (loading) {
    return (
      <div className="loading">
        <div className="loading-spinner"></div>
        <p>Finding the best professionals for your project...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error">
        <h3>Error loading professionals</h3>
        <p>{error}</p>
        {error.includes('location') && (
          <div className="error-actions">
            <p>Please enable location services in your browser to see professionals near you.</p>
            <button 
              className="retry-button"
              onClick={() => window.location.reload()}
            >
              Retry
            </button>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="location-based-professionals">
      {userLocation && (
        <p className="location-info">
          Showing professionals within 50km of your location
          {formData && ` matching your ${formData.projectType} project requirements`}
        </p>
      )}
      
      <div className="professionals-grid">
        {professionals && professionals.length > 0 ? (
          professionals.map(professional => (
            <ContractorCard 
              key={professional.id} 
              contractor={professional}
              distance={calculateDistance(
                userLocation.latitude,
                userLocation.longitude,
                professional.coordinates.latitude,
                professional.coordinates.longitude
              )}
            />
          ))
        ) : (
          <div className="no-professionals">
            <p>No professionals found matching your criteria.</p>
            <p>Try adjusting your search preferences or expanding your search radius.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default LocationBasedProfessionals; 