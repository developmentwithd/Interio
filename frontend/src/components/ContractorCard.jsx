import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaStar, FaMapMarkerAlt, FaDirections } from 'react-icons/fa';
import './ContractorCard.css';

const ContractorCard = ({ contractor }) => {
  const navigate = useNavigate();
  const [imageError, setImageError] = useState(false);

  const handleImageError = () => {
    setImageError(true);
  };

  const handleDirectionsClick = (e) => {
    e.stopPropagation();
    const { latitude, longitude } = contractor.coordinates;
    window.open(`https://www.google.com/maps?q=${latitude},${longitude}`, '_blank');
  };

  const handleContactClick = (e) => {
    e.stopPropagation();
    navigate(`/contact/${contractor.id}`);
  };

  return (
    <div className="contractor-card">
      <div className="contractor-image-container">
        <img
          src={imageError ? '/placeholder-image.jpg' : contractor.image}
          alt={contractor.name}
          className="contractor-image"
          onError={handleImageError}
        />
        <div className="contractor-overlay">
          <div className="contractor-rating">
            <FaStar className="star-icon" />
            <span>{contractor.rating}</span>
          </div>
        </div>
      </div>
      <div className="contractor-info">
        <h3 className="contractor-name">{contractor.name}</h3>
        <div className="location">
          <FaMapMarkerAlt className="location-icon" />
          <span>{contractor.address || 'Address not available'}</span>
          <button className="directions-button" onClick={handleDirectionsClick}>
            <FaDirections className="directions-icon" />
          </button>
        </div>
        <div className="specialties">
          {(contractor.specialties || []).map((specialty, index) => (
            <span key={index} className="specialty-tag">
              {specialty}
            </span>
          ))}
        </div>
        <p className="contractor-description">{contractor.description || 'No description available'}</p>
        <div className="price-range">
          <span>Price Range: ₹{contractor.priceRange?.min || '0'} - ₹{contractor.priceRange?.max || '0'} Lakhs</span>
        </div>
        <button className="contact-button" onClick={handleContactClick}>
          Contact Now
        </button>
      </div>
    </div>
  );
};

export default ContractorCard; 