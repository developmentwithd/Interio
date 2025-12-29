import React, { useState } from 'react';
import { FaUpload, FaSearch, FaFilter, FaHeart, FaShare, FaDownload } from 'react-icons/fa';
import './UserDesign.css';

const UserDesign = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Sample design data - replace with actual data from your backend
  const designs = [
    {
      id: 1,
      title: 'Modern Living Room',
      category: 'living-room',
      image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg',
      likes: 245,
      downloads: 120,
      designer: 'John Doe',
      date: '2024-03-15'
    },
    {
      id: 2,
      title: 'Contemporary Kitchen',
      category: 'kitchen',
      image: 'https://images.pexels.com/photos/1395967/pexels-photo-1395967.jpeg',
      likes: 189,
      downloads: 95,
      designer: 'Jane Smith',
      date: '2024-03-14'
    },
    {
      id: 3,
      title: 'Minimalist Bedroom',
      category: 'bedroom',
      image: 'https://images.pexels.com/photos/1743229/pexels-photo-1743229.jpeg',
      likes: 312,
      downloads: 156,
      designer: 'Mike Johnson',
      date: '2024-03-13'
    },
    // Add more sample designs as needed
  ];

  const categories = [
    { id: 'all', name: 'All Designs' },
    { id: 'living-room', name: 'Living Room' },
    { id: 'kitchen', name: 'Kitchen' },
    { id: 'bedroom', name: 'Bedroom' },
    { id: 'bathroom', name: 'Bathroom' },
    { id: 'office', name: 'Office' }
  ];

  const handleSearch = (e) => {
    setSearchQuery(e.target.value);
  };

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
  };

  const filteredDesigns = designs.filter(design => {
    const matchesSearch = design.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || design.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="user-design-page">
      <div className="design-header">
        <h1>Design Gallery</h1>
        <p>Explore and discover amazing interior designs</p>
      </div>

      <div className="design-controls">
        <div className="search-bar">
          <FaSearch className="search-icon" />
          <input
            type="text"
            placeholder="Search designs..."
            value={searchQuery}
            onChange={handleSearch}
          />
        </div>

        <div className="category-filter">
          <FaFilter className="filter-icon" />
          <select
            value={selectedCategory}
            onChange={(e) => handleCategoryChange(e.target.value)}
          >
            {categories.map(category => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
        </div>

        <button className="upload-button">
          <FaUpload />
          Upload Design
        </button>
      </div>

      <div className="designs-grid">
        {filteredDesigns.map(design => (
          <div key={design.id} className="design-card">
            <div className="design-image">
              <img src={design.image} alt={design.title} />
              <div className="design-overlay">
                <button className="action-button like">
                  <FaHeart />
                  <span>{design.likes}</span>
                </button>
                <button className="action-button share">
                  <FaShare />
                </button>
                <button className="action-button download">
                  <FaDownload />
                  <span>{design.downloads}</span>
                </button>
              </div>
            </div>
            <div className="design-info">
              <h3>{design.title}</h3>
              <div className="design-meta">
                <span className="designer">By {design.designer}</span>
                <span className="date">{new Date(design.date).toLocaleDateString()}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredDesigns.length === 0 && (
        <div className="no-results">
          <p>No designs found matching your criteria.</p>
        </div>
      )}
    </div>
  );
};

export default UserDesign; 