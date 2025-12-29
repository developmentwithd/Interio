import React, { useEffect, useState, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FaPhone, FaMapMarkerAlt, FaStar, FaPaperPlane, FaComments } from 'react-icons/fa';
import { recommendedContractors } from '../data/recommended-contractors';
import './ContactPage.css';

const ContactPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [contractor, setContractor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [isChatOpen, setIsChatOpen] = useState(false);
  const chatEndRef = useRef(null);

  useEffect(() => {
    const fetchContractor = async () => {
      try {
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        const foundContractor = recommendedContractors.find(c => c.id === parseInt(id));
        if (foundContractor) {
          setContractor(foundContractor);
          // Add initial welcome message
          setMessages([
            {
              id: 1,
              text: `Hello! I'm ${foundContractor.name}. How can I help you today?`,
              sender: 'contractor',
              timestamp: new Date()
            }
          ]);
        } else {
          navigate('/not-found');
        }
      } catch (error) {
        console.error('Error fetching contractor:', error);
        navigate('/error');
      } finally {
        setLoading(false);
      }
    };

    fetchContractor();
  }, [id, navigate]);

  // Scroll to bottom of chat when new messages arrive
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleBackClick = () => {
    navigate(-1);
  };

  const handleCallClick = () => {
    window.location.href = `tel:${contractor?.contact}`;
  };

  const handleDirectionsClick = () => {
    if (contractor?.coordinates) {
      const { latitude, longitude } = contractor.coordinates;
      window.open(`https://www.google.com/maps/dir/?api=1&destination=${latitude},${longitude}`, '_blank');
    }
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (newMessage.trim()) {
      const userMessage = {
        id: messages.length + 1,
        text: newMessage,
        sender: 'user',
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, userMessage]);
      setNewMessage('');

      // Simulate contractor's response after 1 second
      setTimeout(() => {
        const contractorResponse = {
          id: messages.length + 2,
          text: "Thank you for your message. I'll get back to you shortly with more details.",
          sender: 'contractor',
          timestamp: new Date()
        };
        setMessages(prev => [...prev, contractorResponse]);
      }, 1000);
    }
  };

  const toggleChat = () => {
    setIsChatOpen(!isChatOpen);
  };

  if (loading) {
    return (
      <div className="contact-page loading">
        <div className="loading-spinner"></div>
        <p>Loading contractor information...</p>
      </div>
    );
  }

  if (!contractor) {
    return null;
  }

  return (
    <div className="contact-page">
      <div className="contact-header">
        <button className="back-button" onClick={handleBackClick}>
          ← Back
        </button>
        <h1>Contact {contractor.name}</h1>
      </div>

      <div className="contact-content">
        <div className="contractor-info">
          <div className="contractor-image">
            <img src={contractor.image} alt={contractor.name} />
          </div>
          
          <div className="contractor-details">
            <h2>{contractor.name}</h2>
            <div className="rating">
              <FaStar className="star-icon" />
              <span>{contractor.rating}</span>
              <span className="reviews">({contractor.reviews} reviews)</span>
            </div>
            
            <div className="specialties">
              {contractor.specialties.map((specialty, index) => (
                <span key={index} className="specialty-tag">{specialty}</span>
              ))}
            </div>

            <p className="description">{contractor.description}</p>

            <div className="price-range">
              Price Range: ₹{contractor.priceRange.min}L - ₹{contractor.priceRange.max}L
            </div>
          </div>
        </div>

        <div className="contact-actions">
          <button className="call-button" onClick={handleCallClick}>
            <FaPhone className="icon" />
            Call Now
          </button>

          <div className="location-info">
            <FaMapMarkerAlt className="icon" />
            <div className="address">
              <h3>Address</h3>
              <p>{contractor.address}</p>
              <button className="directions-button" onClick={handleDirectionsClick}>
                Get Directions
              </button>
            </div>
          </div>

          <div className="contact-form">
            <h3>Send a Message</h3>
            <form>
              <div className="form-group">
                <label htmlFor="name">Your Name</label>
                <input type="text" id="name" required />
              </div>
              
              <div className="form-group">
                <label htmlFor="phone">Phone Number</label>
                <input type="tel" id="phone" required />
              </div>
              
              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea id="message" rows="4" required></textarea>
              </div>
              
              <button type="submit" className="submit-button">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Chat Button */}
      <button className="chat-toggle-button" onClick={toggleChat}>
        <FaComments className="chat-icon" />
        {isChatOpen ? 'Close Chat' : 'Open Chat'}
      </button>

      {/* Chat Window */}
      {isChatOpen && (
        <div className="chat-window">
          <div className="chat-header">
            <h3>Chat with {contractor.name}</h3>
            <button className="close-chat" onClick={toggleChat}>×</button>
          </div>
          
          <div className="chat-messages">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`message ${message.sender === 'user' ? 'user-message' : 'contractor-message'}`}
              >
                <div className="message-content">
                  <p>{message.text}</p>
                  <span className="message-time">
                    {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              </div>
            ))}
            <div ref={chatEndRef} />
          </div>

          <form className="chat-input-form" onSubmit={handleSendMessage}>
            <input
              type="text"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              placeholder="Type your message..."
              required
            />
            <button type="submit" className="send-message-button">
              <FaPaperPlane />
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default ContactPage; 