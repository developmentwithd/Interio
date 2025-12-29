import React, { useState, useEffect } from 'react';
import { FaHeart, FaStar, FaShoppingCart, FaTrash } from 'react-icons/fa';
import { useCart } from '../context/CartContext';
import './Favorites.css';

function Favorites() {
  const [favorites, setFavorites] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const { addToCart } = useCart();

  // Sample favorites data - replace with actual data from your backend
  const favoritesData = [
    {
      id: 1,
      name: 'Modern Sofa',
      category: 'furniture',
      price: 25000,
      rating: 4.5,
      reviews: 128,
      image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg',
      description: 'Elegant modern sofa with premium fabric',
      inStock: true
    },
    {
      id: 2,
      name: 'Premium Interior Paint',
      category: 'paint',
      price: 2500,
      rating: 4.8,
      reviews: 89,
      image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg',
      description: 'High-quality interior paint with excellent coverage',
      color: '#3498db',
      finish: 'Matte',
      coverage: '400 sq ft per gallon',
      inStock: true
    }
  ];

  useEffect(() => {
    // In a real application, fetch favorites from your backend
    setFavorites(favoritesData);
  }, []);

  const handleRemoveFromFavorites = (itemId) => {
    setFavorites(favorites.filter(item => item.id !== itemId));
  };

  const handleAddToCart = (item) => {
    addToCart({
      ...item,
      type: item.category,
      quantity: 1
    });
  };

  const filteredItems = favorites.filter(item => {
    if (selectedCategory === 'all') return true;
    return item.category === selectedCategory;
  });

  return (
    <div className="favorites-page">
      <div className="favorites-header">
        <h1>My Favorites</h1>
        <p>View and manage your favorite items</p>
      </div>

      <div className="favorites-controls">
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="category-filter"
        >
          <option value="all">All Categories</option>
          <option value="furniture">Furniture</option>
          <option value="paint">Paint</option>
        </select>
      </div>

      <div className="favorites-grid">
        {filteredItems.map((item) => (
          <div key={item.id} className="favorite-card">
            <div className="favorite-image">
              <img src={item.image} alt={item.name} />
              <button
                className="remove-favorite"
                onClick={() => handleRemoveFromFavorites(item.id)}
              >
                <FaTrash />
              </button>
            </div>
            <div className="favorite-info">
              <h3>{item.name}</h3>
              <p className="category">{item.category}</p>
              <div className="rating">
                {[...Array(5)].map((_, index) => (
                  <FaStar
                    key={index}
                    className={index < item.rating ? 'star-filled' : 'star-empty'}
                  />
                ))}
                <span>({item.reviews})</span>
              </div>
              <p className="price">₹{item.price.toLocaleString()}</p>
              <button
                className="add-to-cart"
                onClick={() => handleAddToCart(item)}
                disabled={!item.inStock}
              >
                <FaShoppingCart /> Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredItems.length === 0 && (
        <div className="no-favorites">
          <FaHeart className="empty-heart" />
          <p>No favorites yet. Start adding items to your wishlist!</p>
        </div>
      )}
    </div>
  );
}

export default Favorites; 