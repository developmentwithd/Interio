import React, { useState, useEffect } from 'react';
import { FaSearch, FaFilter, FaShoppingCart, FaHeart, FaStar, FaPaintBrush } from 'react-icons/fa';
import { useCart } from '../context/CartContext';
import './Paint.css';

const Paint = () => {
  const [paintItems, setPaintItems] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [priceRange, setPriceRange] = useState([0, 5000]);
  const [wishlist, setWishlist] = useState([]);
  const { addToCart } = useCart();

  // Sample paint data - replace with actual data from your backend
  const paintItemsData = [
    {
      id: 1,
      name: 'Premium Interior Paint',
      category: 'interior',
      price: 2500,
      rating: 4.5,
      reviews: 128,
      image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg', // blue color swatch
      description: 'High-quality interior paint with excellent coverage and durability',
      color: '#3498db',
      finish: 'Matte',
      coverage: '12 sq.m/L',
      inStock: true
    },
    {
      id: 2,
      name: 'Exterior Weather Shield',
      category: 'exterior',
      price: 3200,
      rating: 4.3,
      reviews: 95,
      image: 'https://images.pexels.com/photos/1395967/pexels-photo-1395967.jpeg', // red color swatch
      description: 'Weather-resistant exterior paint for long-lasting protection',
      color: '#e74c3c',
      finish: 'Satin',
      coverage: '10 sq.m/L',
      inStock: true
    },
    {
      id: 3,
      name: 'Eco-Friendly Paint',
      category: 'eco',
      price: 2800,
      rating: 4.7,
      reviews: 156,
      image: 'https://images.pexels.com/photos/1743229/pexels-photo-1743229.jpeg', // green color swatch
      description: 'Environmentally friendly paint with zero VOCs',
      color: '#2ecc71',
      finish: 'Eggshell',
      coverage: '11 sq.m/L',
      inStock: false
    },
    {
      id: 4,
      name: 'Textured Wall Paint',
      category: 'texture',
      price: 3500,
      rating: 4.6,
      reviews: 89,
      image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg', // purple color swatch
      description: 'Premium textured paint for creating unique wall finishes',
      color: '#9b59b6',
      finish: 'Textured',
      coverage: '8 sq.m/L',
      inStock: true
    },
    {
      id: 5,
      name: 'Metallic Finish Paint',
      category: 'metal',
      price: 4200,
      rating: 4.4,
      reviews: 112,
      image: 'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?w=800&auto=format&fit=crop&q=60',
      description: 'Luxurious metallic finish paint for elegant surfaces',
      color: '#f1c40f',
      finish: 'Metallic',
      coverage: '9 sq.m/L',
      inStock: true
    },
    {
      id: 6,
      name: 'Kitchen & Bath Paint',
      category: 'interior',
      price: 2900,
      rating: 4.8,
      reviews: 167,
      image: 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=800&auto=format&fit=crop&q=60',
      description: 'Specialized paint for high-moisture areas',
      color: '#1abc9c',
      finish: 'Semi-Gloss',
      coverage: '11 sq.m/L',
      inStock: true
    },
    {
      id: 7,
      name: 'Anti-Bacterial Paint',
      category: 'interior',
      price: 3800,
      rating: 4.9,
      reviews: 203,
      image: 'https://images.unsplash.com/photo-1465101178521-c1a9136a3fdc?w=800&auto=format&fit=crop&q=60',
      description: 'Advanced paint with built-in anti-bacterial properties',
      color: '#e67e22',
      finish: 'Matte',
      coverage: '10 sq.m/L',
      inStock: true
    },
    {
      id: 8,
      name: 'Heat Reflective Paint',
      category: 'exterior',
      price: 4500,
      rating: 4.5,
      reviews: 145,
      image: 'https://images.unsplash.com/photo-1468449032589-876ed4b3eacf?w=800&auto=format&fit=crop&q=60',
      description: 'Energy-efficient paint that reflects heat',
      color: '#34495e',
      finish: 'Satin',
      coverage: '9 sq.m/L',
      inStock: true
    }
  ];

  const categories = [
    { id: 'all', name: 'All Paints' },
    { id: 'interior', name: 'Interior' },
    { id: 'exterior', name: 'Exterior' },
    { id: 'eco', name: 'Eco-Friendly' },
    { id: 'texture', name: 'Texture' },
    { id: 'metal', name: 'Metal' }
  ];

  const handleSearch = (e) => {
    setSearchQuery(e.target.value);
  };

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
  };

  const handlePriceChange = (e) => {
    const value = parseInt(e.target.value);
    setPriceRange([0, value]);
  };

  const filteredItems = paintItemsData.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    const matchesPrice = item.price >= priceRange[0] && item.price <= priceRange[1];
    return matchesSearch && matchesCategory && matchesPrice;
  });

  const handleAddToCart = (item) => {
    addToCart({
      ...item,
      type: 'paint',
      quantity: 1
    });
  };

  return (
    <div className="paint-page">
      <div className="paint-header">
        <h1>Paint Collection</h1>
        <p>Discover our premium collection of paints for your home</p>
      </div>

      <div className="paint-controls">
        <div className="search-bar">
          <FaSearch className="search-icon" />
          <input
            type="text"
            placeholder="Search paints..."
            value={searchQuery}
            onChange={handleSearch}
          />
        </div>

        <div className="filters">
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

          <div className="price-filter">
            <label>Price Range: ₹0 - ₹{priceRange[1].toLocaleString()}</label>
            <input
              type="range"
              min="0"
              max="5000"
              step="100"
              value={priceRange[1]}
              onChange={handlePriceChange}
            />
          </div>
        </div>
      </div>

      <div className="paint-grid">
        {filteredItems.map(item => (
          <div key={item.id} className="paint-card">
            <div className="paint-image">
              <img src={item.image} alt={item.name} />
              {!item.inStock && (
                <div className="out-of-stock">Out of Stock</div>
              )}
              <button
                className={`wishlist-button ${wishlist.includes(item.id) ? 'active' : ''}`}
                onClick={() => handleAddToCart(item)}
                disabled={!item.inStock}
              >
                <FaHeart />
              </button>
              <div className="color-preview" style={{ backgroundColor: item.color }}></div>
            </div>
            <div className="paint-info">
              <h3>{item.name}</h3>
              <p className="description">{item.description}</p>
              <div className="paint-specs">
                <span className="finish">Finish: {item.finish}</span>
                <span className="coverage">Coverage: {item.coverage}</span>
              </div>
              <div className="rating">
                <div className="stars">
                  {[...Array(5)].map((_, index) => (
                    <FaStar
                      key={index}
                      className={index < Math.floor(item.rating) ? 'star-filled' : 'star-empty'}
                    />
                  ))}
                </div>
                <span className="reviews">({item.reviews} reviews)</span>
              </div>
              <div className="price">₹{item.price.toLocaleString()}</div>
              <button 
                className={`add-to-cart ${!item.inStock ? 'disabled' : ''}`}
                disabled={!item.inStock}
                onClick={() => handleAddToCart(item)}
              >
                <FaShoppingCart />
                {item.inStock ? 'Add to Cart' : 'Out of Stock'}
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredItems.length === 0 && (
        <div className="no-results">
          <p>No paint items found matching your criteria.</p>
        </div>
      )}
    </div>
  );
};

export default Paint; 