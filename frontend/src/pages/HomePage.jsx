import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaSearch, FaMapMarkerAlt, FaPhone, FaEnvelope, FaStar, FaUsers, FaShieldAlt, FaAward, FaCheckCircle } from 'react-icons/fa';
import LocationBasedProfessionals from '../components/LocationBasedProfessionals';
import './HomePage.css';

const HomePage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    projectType: '',
    budget: '',
    description: ''
  });
  const [showProfessionals, setShowProfessionals] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setFormSubmitted(true);
    setShowProfessionals(true);
    setTimeout(() => {
      document.getElementById('professionals-section')?.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }, 100);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5
      }
    }
  };

  const topCompanies = [
    {
      id: 1,
      name: "DesignCraft Interiors",
      rating: 4.8,
      projects: 150,
      specialization: "Modern & Contemporary",
      image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      awards: ["Best Design 2023", "Customer Choice"],
      location: "Koregaon Park, Pune"
    },
    {
      id: 2,
      name: "Elite Home Solutions",
      rating: 4.6,
      projects: 95,
      specialization: "Minimalist & Scandinavian",
      image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      awards: ["Excellence Award 2023"],
      location: "Viman Nagar, Pune"
    },
    {
      id: 3,
      name: "Luxury Living Spaces",
      rating: 4.9,
      projects: 200,
      specialization: "Luxury & Premium",
      image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      awards: ["Luxury Design Award", "Best of 2023"],
      location: "Boat Club Road, Pune"
    }
  ];

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Transform Your Space with Expert Design
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Connect with top interior designers and contractors in your area
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="search-container"
          >
            <input type="text" placeholder="Search for designers or contractors..." />
            <button><FaSearch /> Search</button>
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="hero-stats"
          >
            <div className="stat-item">
              <span className="stat-number">500+</span>
              <span className="stat-label">Verified Professionals</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">1000+</span>
              <span className="stat-label">Happy Clients</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">4.8</span>
              <span className="stat-label">Average Rating</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Top Interior Design Companies Section */}
      <section className="top-companies">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="section-header"
          >
            <h2>Top Interior Design Companies</h2>
            <p>Discover the most trusted and award-winning interior design firms</p>
          </motion.div>

          <motion.div 
            className="companies-grid"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {topCompanies.map((company, index) => (
              <motion.div
                key={company.id}
                className="company-card"
                variants={itemVariants}
                whileHover={{ y: -10 }}
              >
                <div className="company-image">
                  <img src={company.image} alt={company.name} />
                  <div className="company-overlay">
                    <Link to={`/company/${company.id}`} className="view-profile">
                      View Profile
                    </Link>
                  </div>
                </div>
                <div className="company-info">
                  <div className="company-header">
                    <h3>{company.name}</h3>
                    <div className="rating">
                      <FaStar />
                      <span>{company.rating}</span>
                    </div>
                  </div>
                  <div className="company-details">
                    <span className="specialization">
                      <FaAward />
                      {company.specialization}
                    </span>
                    <span className="projects">
                      <FaCheckCircle />
                      {company.projects} Projects
                    </span>
                    <span className="location">
                      <FaMapMarkerAlt />
                      {company.location}
                    </span>
                  </div>
                  <div className="company-awards">
                    {company.awards.map((award, i) => (
                      <span key={i} className="award-badge">
                        {award}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="view-all-companies"
          >
            <Link to="/companies" className="view-all-btn">
              View All Companies
              <motion.span
                initial={{ x: -10, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.3 }}
              >
                →
              </motion.span>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Design Suggestion Form Section */}
      <section className="design-suggestion">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2>Get Design Suggestions</h2>
            <p>Fill out the form below and we'll connect you with the perfect designer for your project</p>
          </motion.div>
          
          <motion.form 
            onSubmit={handleSubmit} 
            className="suggestion-form"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <div className="form-group">
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your Name"
                required
              />
            </div>
            <div className="form-group">
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Your Email"
                required
              />
            </div>
            <div className="form-group">
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Your Phone"
                required
              />
            </div>
            <div className="form-group">
              <select
                name="projectType"
                value={formData.projectType}
                onChange={handleChange}
                required
              >
                <option value="">Select Project Type</option>
                <option value="residential">Residential</option>
                <option value="commercial">Commercial</option>
                <option value="renovation">Renovation</option>
              </select>
            </div>
            <div className="form-group">
              <select
                name="budget"
                value={formData.budget}
                onChange={handleChange}
                required
              >
                <option value="">Select Budget Range</option>
                <option value="0-5">₹0 - ₹5 Lakhs</option>
                <option value="5-10">₹5 - ₹10 Lakhs</option>
                <option value="10-20">₹10 - ₹20 Lakhs</option>
                <option value="20+">₹20 Lakhs+</option>
              </select>
            </div>
            <div className="form-group">
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Describe your project"
                required
              ></textarea>
            </div>
            <button type="submit" className="submit-btn">
              Get Suggestions
              <motion.span
                initial={{ x: -10, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.3 }}
              >
                →
              </motion.span>
            </button>
          </motion.form>
        </div>
      </section>

      {/* Location Based Professionals Section */}
      {showProfessionals && (
        <section id="professionals-section" className="location-based-section">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2>Recommended Professionals Near You</h2>
              <p>Based on your project requirements and location, here are the best matches for you</p>
              <LocationBasedProfessionals formData={formData} />
            </motion.div>
          </div>
        </section>
      )}

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            Why Choose Us
          </motion.h2>
          <motion.div 
            className="features-grid"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.div className="feature-card" variants={itemVariants}>
              <FaStar />
              <h3>Verified Experts</h3>
              <p>All our professionals are thoroughly vetted and verified for quality and reliability</p>
            </motion.div>
            <motion.div className="feature-card" variants={itemVariants}>
              <FaUsers />
              <h3>Client-Focused</h3>
              <p>We prioritize your needs and ensure satisfaction through every step of the project</p>
            </motion.div>
            <motion.div className="feature-card" variants={itemVariants}>
              <FaShieldAlt />
              <h3>Secure & Reliable</h3>
              <p>Your project details and payments are protected with industry-standard security</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2>Ready to Start Your Project?</h2>
            <p>Join thousands of satisfied customers who found their perfect design match</p>
            <Link to="/register" className="cta-button">
              Get Started
              <motion.span
                initial={{ x: -10, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.3 }}
              >
                →
              </motion.span>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default HomePage; 