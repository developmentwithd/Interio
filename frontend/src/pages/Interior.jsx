import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaSearch, FaStar, FaMapMarkerAlt, FaArrowRight } from 'react-icons/fa';
import './Interior.css';

const Interior = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStyle, setSelectedStyle] = useState('all');
  const [imageErrors, setImageErrors] = useState({});

  // Interior design styles
  const styles = [
    { id: 'all', name: 'All Styles' },
    { id: 'modern', name: 'Modern' },
    { id: 'minimalist', name: 'Minimalist' },
    { id: 'contemporary', name: 'Contemporary' },
    { id: 'traditional', name: 'Traditional' },
    { id: 'industrial', name: 'Industrial' }
  ];

  // Sample interior designers data with more reliable image URLs
  const designers = [
    {
      id: 1,
      name: "Luxury Living Interiors",
      rating: 4.8,
      reviews: 156,
      location: "Pune, Maharashtra",
      style: "Modern",
      image: "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg",
      description: "Premium interior design company specializing in luxury residential and commercial spaces.",
      priceRange: "₹50L - ₹1Cr",
      projects: 120
    },
    {
      id: 2,
      name: "Minimalist Spaces",
      rating: 4.7,
      reviews: 98,
      location: "Mumbai, Maharashtra",
      style: "Minimalist",
      image: "https://images.pexels.com/photos/1571453/pexels-photo-1571453.jpeg",
      description: "Specialized in creating clean, functional, and beautiful minimalist spaces.",
      priceRange: "₹30L - ₹50L",
      projects: 85
    },
    {
      id: 3,
      name: "Contemporary Designs",
      rating: 4.6,
      reviews: 120,
      location: "Delhi, NCR",
      style: "Contemporary",
      image: "https://images.pexels.com/photos/1571458/pexels-photo-1571458.jpeg",
      description: "Creating modern and contemporary interiors that reflect current design trends.",
      priceRange: "₹40L - ₹80L",
      projects: 95
    },
    {
      id: 4,
      name: "Heritage Interiors",
      rating: 4.5,
      reviews: 85,
      location: "Bangalore, Karnataka",
      style: "Traditional",
      image: "https://images.pexels.com/photos/1571459/pexels-photo-1571459.jpeg",
      description: "Preserving traditional design elements while incorporating modern comforts.",
      priceRange: "₹35L - ₹70L",
      projects: 75
    },
    {
      id: 5,
      name: "Urban Industrial",
      rating: 4.4,
      reviews: 92,
      location: "Hyderabad, Telangana",
      style: "Industrial",
      image: "https://images.pexels.com/photos/1571461/pexels-photo-1571461.jpeg",
      description: "Specializing in industrial-style interiors with urban aesthetics.",
      priceRange: "₹25L - ₹45L",
      projects: 60
    }
  ];

  const filteredDesigners = designers.filter(designer => {
    const matchesSearch = designer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         designer.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStyle = selectedStyle === 'all' || designer.style.toLowerCase() === selectedStyle;
    return matchesSearch && matchesStyle;
  });

  const handleDesignerClick = (designerId) => {
    navigate(`/contact/${designerId}`);
  };

  const handleImageError = (designerId) => {
    setImageErrors(prev => ({
      ...prev,
      [designerId]: true
    }));
  };

  const getFallbackImage = (style) => {
    const fallbackImages = {
      modern: "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg",
      minimalist: "https://images.pexels.com/photos/1571453/pexels-photo-1571453.jpeg",
      contemporary: "https://images.pexels.com/photos/1571458/pexels-photo-1571458.jpeg",
      traditional: "https://images.pexels.com/photos/1571459/pexels-photo-1571459.jpeg",
      industrial: "https://images.pexels.com/photos/1571461/pexels-photo-1571461.jpeg"
    };
    return fallbackImages[style.toLowerCase()] || fallbackImages.modern;
  };

  const handleSearch = (e) => {
    e.preventDefault();
    // Implement search functionality
    console.log('Searching for:', searchQuery);
  };

  return (
    <div className="interior-page">
      <div className="interior-banner">
        <div className="banner-overlay">
          <div className="banner-content">
            <h1>Transform Your Space</h1>
            <p>Discover expert interior designers who can bring your vision to life</p>
            
            <form onSubmit={handleSearch} className="search-container">
              <div className="search-box">
                <input
                  type="text"
                  placeholder="Search for interior designers..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <button type="submit">
                  <FaSearch />
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      <div className="style-filters">
        {styles.map(style => (
          <button
            key={style.id}
            className={`style-filter ${selectedStyle === style.id ? 'active' : ''}`}
            onClick={() => setSelectedStyle(style.id)}
          >
            {style.name}
          </button>
        ))}
      </div>

      <div className="designers-grid">
        {filteredDesigners.map(designer => (
          <div key={designer.id} className="designer-card" onClick={() => handleDesignerClick(designer.id)}>
            <div className="designer-image">
              <img 
                src={imageErrors[designer.id] ? getFallbackImage(designer.style) : designer.image} 
                alt={designer.name}
                onError={() => handleImageError(designer.id)}
              />
              <div className="designer-rating">
                <FaStar className="star-icon" />
                <span>{designer.rating}</span>
                <span className="reviews">({designer.reviews} reviews)</span>
              </div>
            </div>
            
            <div className="designer-info">
              <h3>{designer.name}</h3>
              <div className="designer-meta">
                <span className="style-tag">{designer.style}</span>
                <span className="projects">{designer.projects} Projects</span>
              </div>
              <div className="location">
                <FaMapMarkerAlt className="location-icon" />
                <span>{designer.location}</span>
              </div>
              <p className="description">{designer.description}</p>
              <div className="price-range">
                <span>Price Range: {designer.priceRange}</span>
              </div>
              <button className="contact-button">
                Contact Now <FaArrowRight className="arrow-icon" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Interior; 