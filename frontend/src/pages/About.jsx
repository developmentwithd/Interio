import React from 'react';
import { FaUsers, FaHandshake, FaLightbulb, FaChartLine } from 'react-icons/fa';
import './About.css';

const About = () => {
  const teamMembers = [
    {
      name: "Rajesh Kumar",
      position: "Founder & CEO",
      image: "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg",
      description: "With over 15 years of experience in construction and real estate."
    },
    {
      name: "Priya Sharma",
      position: "Head of Operations",
      image: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg",
      description: "Expert in project management and client relations."
    },
    {
      name: "Amit Patel",
      position: "Technical Director",
      image: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg",
      description: "Specialized in sustainable construction practices."
    }
  ];

  const values = [
    {
      icon: <FaUsers />,
      title: "Customer First",
      description: "We prioritize our clients' needs and satisfaction above everything else."
    },
    {
      icon: <FaHandshake />,
      title: "Trust & Transparency",
      description: "Building long-term relationships through honest communication and reliable service."
    },
    {
      icon: <FaLightbulb />,
      title: "Innovation",
      description: "Constantly evolving and adopting new technologies and best practices."
    },
    {
      icon: <FaChartLine />,
      title: "Excellence",
      description: "Committed to delivering the highest quality in every project."
    }
  ];

  return (
    <div className="about-page">
      <div className="about-hero">
        <div className="hero-content">
          <h1>About Us</h1>
          <p>Transforming spaces with innovative interior design solutions</p>
        </div>
        <div className="hero-image">
          <img 
            src="https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg" 
            alt="Modern interior design showcase"
          />
        </div>
      </div>

      <section className="about-section mission-section">
        <div className="container">
          <h2>Our Mission</h2>
          <p>
            We are dedicated to revolutionizing the construction industry in India by creating a trusted platform
            that connects property owners with verified, skilled professionals. Our goal is to make quality
            construction services accessible, transparent, and efficient for everyone.
          </p>
        </div>
      </section>

      <section className="about-section values-section">
        <div className="container">
          <h2>Our Values</h2>
          <div className="values-grid">
            {values.map((value, index) => (
              <div key={index} className="value-card">
                <div className="value-icon">{value.icon}</div>
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="about-section team-section">
        <div className="container">
          <h2>Our Leadership Team</h2>
          <div className="team-grid">
            {teamMembers.map((member, index) => (
              <div key={index} className="team-card">
                <div className="team-image">
                  <img src={member.image} alt={member.name} />
                </div>
                <h3>{member.name}</h3>
                <p className="position">{member.position}</p>
                <p className="description">{member.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="about-section stats-section">
        <div className="container">
          <h2>Our Impact</h2>
          <div className="stats-grid">
            <div className="stat-card">
              <h3>10,000+</h3>
              <p>Happy Customers</p>
            </div>
            <div className="stat-card">
              <h3>5,000+</h3>
              <p>Verified Professionals</p>
            </div>
            <div className="stat-card">
              <h3>15,000+</h3>
              <p>Projects Completed</p>
            </div>
            <div className="stat-card">
              <h3>25+</h3>
              <p>Cities Covered</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About; 