import React, { useState, useEffect } from 'react';
import { FaSearch, FaFilter, FaShoppingCart, FaHeart, FaStar } from 'react-icons/fa';
import { useCart } from '../context/CartContext';
import './Furniture.css';

const Furniture = () => {
  const [furnitureItems, setFurnitureItems] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [priceRange, setPriceRange] = useState([0, 100000]);
  const [wishlist, setWishlist] = useState([]);
  const { addToCart } = useCart();

  // Sample furniture data - replace with actual data from your backend
  const furnitureItemsData = [
    {
      id: 1,
      name: 'Modern Sofa Set',
      category: 'living-room',
      price: 45000,
      rating: 4.5,
      reviews: 128,
      image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg',
      description: 'Elegant 3-seater sofa with premium fabric and wooden frame',
      inStock: true
    },
    {
      id: 2,
      name: 'Dining Table Set',
      category: 'dining',
      price: 35000,
      rating: 4.3,
      reviews: 95,
      image: 'https://images.pexels.com/photos/1395967/pexels-photo-1395967.jpeg',
      description: '6-seater dining table with chairs, perfect for family gatherings',
      inStock: true
    },
    {
      id: 3,
      name: 'Queen Size Bed',
      category: 'bedroom',
      price: 55000,
      rating: 4.7,
      reviews: 156,
      image: 'https://images.pexels.com/photos/1743229/pexels-photo-1743229.jpeg',
      description: 'Comfortable queen size bed with storage and headboard',
      inStock: false
    },
    // Add more furniture items as needed
  ];

  const categories = [
    { id: 'all', name: 'All Furniture' },
    { id: 'living-room', name: 'Living Room' },
    { id: 'bedroom', name: 'Bedroom' },
    { id: 'dining', name: 'Dining' },
    { id: 'office', name: 'Office' },
    { id: 'outdoor', name: 'Outdoor' }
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

  const handleWishlist = (id) => {
    if (wishlist.includes(id)) {
      setWishlist(wishlist.filter((itemId) => itemId !== id));
    } else {
      setWishlist([...wishlist, id]);
    }
  };

  const handleAddToCart = (item) => {
    addToCart({
      ...item,
      type: 'furniture',
      quantity: 1
    });
  };

  const filteredItems = furnitureItemsData.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    const matchesPrice = item.price >= priceRange[0] && item.price <= priceRange[1];
    return matchesSearch && matchesCategory && matchesPrice;
  });

  return (
    <div className="furniture-page">
      <div className="furniture-header">
        <h1>Furniture Collection</h1>
        <p>Discover our premium collection of furniture for your home</p>
      </div>

      <div className="furniture-controls">
        <div className="search-bar">
          <FaSearch className="search-icon" />
          <input
            type="text"
            placeholder="Search furniture..."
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
              max="100000"
              step="1000"
              value={priceRange[1]}
              onChange={handlePriceChange}
            />
          </div>
        </div>
      </div>

      <div className="furniture-grid">
        {filteredItems.map((item) => (
          <div key={item.id} className="furniture-card">
            <div className="furniture-image">
              <img src={item.image} alt={item.name} />
              {!item.inStock && (
                <div className="out-of-stock">Out of Stock</div>
              )}
              <button
                className={`wishlist-button ${wishlist.includes(item.id) ? 'active' : ''}`}
                onClick={() => handleWishlist(item.id)}
              >
                <FaHeart />
              </button>
            </div>
            <div className="furniture-info">
              <h3>{item.name}</h3>
              <p className="description">{item.description}</p>
              <div className="rating">
                {[...Array(5)].map((_, index) => (
                  <FaStar
                    key={index}
                    className={index < item.rating ? 'star-filled' : 'star-empty'}
                  />
                ))}
                <span>({item.reviews})</span>
              </div>
              <div className="price">₹{item.price.toLocaleString()}</div>
              <button
                className="add-to-cart"
                onClick={() => handleAddToCart(item)}
                disabled={!item.inStock}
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
          <p>No furniture items found matching your criteria.</p>
        </div>
      )}
    </div>
  );
};

export default Furniture; 