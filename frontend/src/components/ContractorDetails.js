import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { recommendedContractors } from '../data/recommended-contractors';
import './ContractorDetails.css';

const ContractorDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [message, setMessage] = useState('');
  const [chatMessages, setChatMessages] = useState([]);
  const [isChatOpen, setIsChatOpen] = useState(false);

  const contractor = recommendedContractors.find(c => c.id === parseInt(id));

  if (!contractor) {
    return <div className="contractor-not-found">Contractor not found</div>;
  }

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (message.trim()) {
      setChatMessages([...chatMessages, 
        { text: message, sender: 'user', timestamp: new Date() },
        { text: "Thank you for your message. Our team will get back to you shortly.", sender: 'contractor', timestamp: new Date() }
      ]);
      setMessage('');
    }
  };

  return (
    <div className="contractor-details-container">
      <div className="contractor-header">
        <button className="back-button" onClick={() => navigate(-1)}>
          ← Back
        </button>
        <h1>{contractor.name}</h1>
      </div>

      <div className="contractor-content">
        <div className="contractor-main-info">
          <div className="contractor-image-container">
            <img src={contractor.image} alt={contractor.name} />
          </div>
          
          <div className="contractor-info">
            <div className="rating-section">
              <span className="rating">★ {contractor.rating}</span>
              <span className="reviews">({contractor.reviews} reviews)</span>
            </div>
            
            <div className="specialties">
              {contractor.specialties.map((specialty, index) => (
                <span key={index} className="specialty-tag">{specialty}</span>
              ))}
            </div>

            <div className="contact-info">
              <h3>Contact Information</h3>
              <p>📞 Phone: {contractor.contact}</p>
              <p>✉️ Email: {contractor.email}</p>
              <p>📍 Address: {contractor.address}</p>
            </div>

            <div className="price-range">
              <h3>Price Range</h3>
              <p>₹{contractor.priceRange.min} - ₹{contractor.priceRange.max} lakhs</p>
            </div>
          </div>
        </div>

        <div className="contractor-description">
          <h3>About</h3>
          <p>{contractor.description}</p>
        </div>

        <div className="chat-section">
          <button 
            className="chat-toggle-button"
            onClick={() => setIsChatOpen(!isChatOpen)}
          >
            {isChatOpen ? 'Close Chat' : 'Chat with Contractor'}
          </button>

          {isChatOpen && (
            <div className="chat-container">
              <div className="chat-messages">
                {chatMessages.map((msg, index) => (
                  <div key={index} className={`message ${msg.sender}`}>
                    <div className="message-content">{msg.text}</div>
                    <div className="message-time">
                      {msg.timestamp.toLocaleTimeString()}
                    </div>
                  </div>
                ))}
              </div>
              
              <form onSubmit={handleSendMessage} className="chat-input-form">
                <input
                  type="text"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Type your message..."
                  className="chat-input"
                />
                <button type="submit" className="send-button">Send</button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ContractorDetails; 