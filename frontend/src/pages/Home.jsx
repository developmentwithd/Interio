import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import HomeDesignForm from '../components/HomeDesignForm';
import bannerImage from '../assets/banner.png';
import interiorImage from '../assets/interiordesing.png';
import './Home.css';

const Home = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [selectedCompanies, setSelectedCompanies] = useState([]);

  // Dummy company data with more specific details
  const companies = [
    {
      id: 1,
      name: "DesignCraft Interiors",
      rating: 4.8,
      specialization: "Modern & Contemporary",
      projects: 150,
      budget: "5-10",
      style: ["Modern", "Contemporary"],
      services: ["Full Service", "Consultation"]
    },
    {
      id: 2,
      name: "Elite Home Solutions",
      rating: 4.6,
      specialization: "Minimalist & Scandinavian",
      projects: 95,
      budget: "2-5",
      style: ["Minimalist", "Scandinavian"],
      services: ["Renovation", "Consultation"]
    },
    {
      id: 3,
      name: "Luxury Living Spaces",
      rating: 4.9,
      specialization: "Luxury & Premium",
      projects: 200,
      budget: "15-20",
      style: ["Luxury", "Premium"],
      services: ["Full Service", "Luxury Design"]
    },
    {
      id: 4,
      name: "EcoSmart Interiors",
      rating: 4.7,
      specialization: "Eco-friendly & Sustainable",
      projects: 120,
      budget: "10-15",
      style: ["Eco-friendly", "Sustainable"],
      services: ["Green Design", "Consultation"]
    },
    {
      id: 5,
      name: "Heritage Home Design",
      rating: 4.5,
      specialization: "Traditional & Classic",
      projects: 180,
      budget: "5-10",
      style: ["Traditional", "Classic"],
      services: ["Traditional Design", "Renovation"]
    }
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    console.log('Searching for:', searchQuery);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userId');
    navigate('/login');
  };

  const handleFormSubmit = (formData) => {
    // Filter companies based on form data
    const filteredCompanies = companies.filter(company => {
      // Match budget range
      const budgetMatch = company.budget === formData.budget;
      
      // Match style preferences (if any selected)
      const styleMatch = formData.stylePreferences.length === 0 || 
        formData.stylePreferences.some(style => company.style.includes(style));
      
      // Match service type
      const serviceMatch = formData.serviceType === '' || 
        company.services.includes(formData.serviceType);

      return budgetMatch && styleMatch && serviceMatch;
    });

    // Sort by rating
    const sortedCompanies = filteredCompanies.sort((a, b) => b.rating - a.rating);
    setSelectedCompanies(sortedCompanies);
    setShowSuggestions(true);
    navigate('/recommended-contractors', { state: { contractors: sortedCompanies } });
  };

  const handleNearbyProsClick = () => {
    navigate('/location-based-professionals');
  };

  return (
    <div className="home-container">
      <div className="banner-section">
        <img src={bannerImage} alt="Interior Design Banner" className="banner-image" />
        <div className="banner-overlay">
          <div className="search-container">
            <h1>Welcome to Interio</h1>
            <p>Your Interior Design Journey Starts Here</p>
            <form onSubmit={handleSearch} className="search-box">
              <input
                type="text"
                placeholder="Search for designs, furniture, or colors..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button type="submit">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white" width="24px" height="24px">
                  <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" />
                </svg>
              </button>
            </form>
          </div>
        </div>
      </div>

      <main className="main-content">
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">
              <i className="fas fa-pencil-ruler"></i>
            </div>
            <h3>Interior Design</h3>
            <p>Transform your space with expert design solutions</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">
              <i className="fas fa-couch"></i>
            </div>
            <h3>Furniture</h3>
            <p>Browse our curated selection of furniture</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">
              <i className="fas fa-paint-roller"></i>
            </div>
            <h3>Paint Colors</h3>
            <p>Discover the perfect colors for your space</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">
              <i className="fas fa-lightbulb"></i>
            </div>
            <h3>User Designs</h3>
            <p>Get inspired by community designs</p>
          </div>
          <div className="feature-card" onClick={handleNearbyProsClick} style={{ cursor: 'pointer' }}>
            <div className="feature-icon">
              <i className="fas fa-map-marker-alt"></i>
            </div>
            <h3>Nearby Pros</h3>
            <p>Find local interior design professionals</p>
          </div>
        </div>
      </main>

      <div className="home-design-section">
        <div className="design-content-wrapper">
          <div className="company-list">
            <h3>{showSuggestions ? 'Recommended Companies' : 'Top Interior Design Companies'}</h3>
            <div className="company-cards">
              {(showSuggestions ? selectedCompanies : companies).map(company => (
                <div key={company.id} className="company-card">
                  <div className="company-header">
                    <div className="company-logo-placeholder">
                      <i className="fas fa-building"></i>
                    </div>
                    <h4>{company.name}</h4>
                  </div>
                  <div className="company-details">
                    <span className="rating">⭐ {company.rating}</span>
                    <span className="specialization">{company.specialization}</span>
                    <span className="projects">{company.projects} Projects</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <HomeDesignForm onSubmit={handleFormSubmit} />
        </div>
      </div>
    </div>
  );
};

export default Home; 