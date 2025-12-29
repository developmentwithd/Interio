import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ContractorCard from './ContractorCard';
import './HomeDesignForm.css';

const HomeDesignForm = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    homeType: '',
    budget: '',
    interiorDesign: {
      kitchen: {
        granite: false,
        drawer: false,
        block: false,
        modular: false,
        backsplash: false
      },
      livingRoom: {
        tvUnit: false,
        sofa: false,
        coffeeTable: false,
        bookshelf: false,
        accentWall: false
      },
      bedroom: {
        wardrobe: false,
        bed: false,
        studyTable: false,
        dressingTable: false,
        ceilingDesign: false
      },
      bathroom: {
        shower: false,
        vanity: false,
        storage: false,
        tiles: false,
        mirror: false
      }
    }
  });

  const [showContractors, setShowContractors] = useState(false);

  // Dummy contractor data
  const contractors = [
    {
      id: 1,
      name: "DesignCraft Interiors",
      image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      rating: 4.8,
      experience: 12,
      projectsCompleted: 150,
      avgDuration: "3-4 months",
      startingPrice: 5,
      specialization: "Modern & Contemporary",
      location: "Koregaon Park, Pune",
      address: "North Main Road, Koregaon Park, Pune, Maharashtra 411001",
      coordinates: {
        latitude: 18.5314,
        longitude: 73.8847
      },
      reviews: [
        {
          name: "Rahul Sharma",
          rating: 5,
          comment: "Excellent work on our 3BHK apartment. Very professional and timely completion."
        },
        {
          name: "Priya Patel",
          rating: 4.5,
          comment: "Great attention to detail and quality materials used."
        }
      ]
    },
    {
      id: 2,
      name: "Elite Home Solutions",
      image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      rating: 4.6,
      experience: 8,
      projectsCompleted: 95,
      avgDuration: "2-3 months",
      startingPrice: 3,
      specialization: "Minimalist & Scandinavian",
      location: "Viman Nagar, Pune",
      address: "Wing A, 4th Floor, Phoenix Market City, Viman Nagar, Pune, Maharashtra 411014",
      coordinates: {
        latitude: 18.5677,
        longitude: 73.9112
      },
      reviews: [
        {
          name: "Amit Kumar",
          rating: 4.5,
          comment: "Very creative designs and excellent execution."
        },
        {
          name: "Neha Gupta",
          rating: 4.7,
          comment: "Professional team and great communication throughout the project."
        }
      ]
    },
    {
      id: 3,
      name: "Luxury Living Spaces",
      image: "https://randomuser.me/api/portraits/men/2.jpg",
      rating: 4.9,
      experience: 15,
      projectsCompleted: 200,
      avgDuration: "4-6 months",
      startingPrice: 8,
      specialization: "Luxury & Premium",
      location: "Boat Club Road, Pune",
      address: "Boat Club Road, Pune, Maharashtra 411001",
      coordinates: {
        latitude: 18.5204,
        longitude: 73.8567
      },
      reviews: [
        {
          name: "Vikram Singh",
          rating: 5,
          comment: "Outstanding work on our villa. Exceeded our expectations."
        },
        {
          name: "Ananya Reddy",
          rating: 4.8,
          comment: "Premium quality materials and exceptional craftsmanship."
        }
      ]
    }
  ];

  const homeTypes = [
    { value: '1bhk', label: '1 BHK' },
    { value: '2bhk', label: '2 BHK' },
    { value: '3bhk', label: '3 BHK' },
    { value: '4bhk', label: '4 BHK' },
    { value: 'duplex', label: 'Duplex' },
    { value: 'villa', label: 'Villa' }
  ];

  const budgetRanges = [
    { value: '2-5', label: '₹2L - ₹5L' },
    { value: '5-10', label: '₹5L - ₹10L' },
    { value: '10-15', label: '₹10L - ₹15L' },
    { value: '15-20', label: '₹15L - ₹20L' },
    { value: '20+', label: '₹20L+' }
  ];

  const handleHomeTypeChange = (e) => {
    setFormData({
      ...formData,
      homeType: e.target.value
    });
  };

  const handleBudgetChange = (e) => {
    setFormData({
      ...formData,
      budget: e.target.value
    });
  };

  const handleInteriorDesignChange = (room, feature) => {
    setFormData({
      ...formData,
      interiorDesign: {
        ...formData.interiorDesign,
        [room]: {
          ...formData.interiorDesign[room],
          [feature]: !formData.interiorDesign[room][feature]
        }
      }
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const filteredContractors = contractors.filter(contractor => {
      const [minBudget] = formData.budget.split('-').map(Number);
      return contractor.startingPrice >= minBudget;
    });
    
    navigate('/recommended-contractors', {
      state: {
        formData,
        contractors: filteredContractors
      }
    });
  };

  const getFilteredContractors = () => {
    return contractors.filter(contractor => {
      const [minBudget] = formData.budget.split('-').map(Number);
      return contractor.startingPrice >= minBudget;
    });
  };

  return (
    <div className="home-design-form">
      <h2>Design Your Dream Home</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-section">
          <h3>Select Your Home Type</h3>
          <div className="radio-group">
            {homeTypes.map((type) => (
              <label key={type.value} className="radio-label">
                <input
                  type="radio"
                  name="homeType"
                  value={type.value}
                  checked={formData.homeType === type.value}
                  onChange={handleHomeTypeChange}
                />
                {type.label}
              </label>
            ))}
          </div>
        </div>

        <div className="form-section">
          <h3>Select Your Budget Range</h3>
          <div className="radio-group">
            {budgetRanges.map((range) => (
              <label key={range.value} className="radio-label">
                <input
                  type="radio"
                  name="budget"
                  value={range.value}
                  checked={formData.budget === range.value}
                  onChange={handleBudgetChange}
                />
                {range.label}
              </label>
            ))}
          </div>
        </div>

        {formData.homeType && (
          <div className="form-section">
            <h3>Interior Design Preferences</h3>
            
            <div className="design-section">
              <h4>Kitchen</h4>
              <div className="checkbox-group">
                {Object.keys(formData.interiorDesign.kitchen).map((feature) => (
                  <label key={feature} className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={formData.interiorDesign.kitchen[feature]}
                      onChange={() => handleInteriorDesignChange('kitchen', feature)}
                    />
                    {feature.charAt(0).toUpperCase() + feature.slice(1)}
                  </label>
                ))}
              </div>
            </div>

            <div className="design-section">
              <h4>Living Room</h4>
              <div className="checkbox-group">
                {Object.keys(formData.interiorDesign.livingRoom).map((feature) => (
                  <label key={feature} className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={formData.interiorDesign.livingRoom[feature]}
                      onChange={() => handleInteriorDesignChange('livingRoom', feature)}
                    />
                    {feature.charAt(0).toUpperCase() + feature.slice(1)}
                  </label>
                ))}
              </div>
            </div>

            <div className="design-section">
              <h4>Bedroom</h4>
              <div className="checkbox-group">
                {Object.keys(formData.interiorDesign.bedroom).map((feature) => (
                  <label key={feature} className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={formData.interiorDesign.bedroom[feature]}
                      onChange={() => handleInteriorDesignChange('bedroom', feature)}
                    />
                    {feature.charAt(0).toUpperCase() + feature.slice(1)}
                  </label>
                ))}
              </div>
            </div>

            <div className="design-section">
              <h4>Bathroom</h4>
              <div className="checkbox-group">
                {Object.keys(formData.interiorDesign.bathroom).map((feature) => (
                  <label key={feature} className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={formData.interiorDesign.bathroom[feature]}
                      onChange={() => handleInteriorDesignChange('bathroom', feature)}
                    />
                    {feature.charAt(0).toUpperCase() + feature.slice(1)}
                  </label>
                ))}
              </div>
            </div>
          </div>
        )}

        <button type="submit" className="submit-btn">Get Design Suggestions</button>
      </form>

      {showContractors && (
        <div className="contractors-section">
          <h3>Recommended Contractors</h3>
          <div className="contractors-grid">
            {getFilteredContractors().map(contractor => (
              <ContractorCard key={contractor.id} contractor={contractor} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default HomeDesignForm; 