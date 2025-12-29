import React, { useState } from 'react';
import { FaTrash, FaEdit, FaShoppingCart } from 'react-icons/fa';
import { useCart } from '../context/CartContext';
import './MyDesigns.css';

function MyDesigns() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const { cartItems, removeFromCart } = useCart();

  const handleDelete = (itemId) => {
    removeFromCart(itemId);
  };

  const handleAddToCart = (item) => {
    // This function is already handled by the cart context
    console.log('Item already in cart:', item);
  };

  const filteredItems = cartItems.filter(item => {
    if (selectedCategory === 'all') return true;
    return item.type === selectedCategory;
  });

  return (
    <div className="my-designs-page">
      <div className="my-designs-header">
        <h1>My Designs</h1>
        <p>View and manage your saved designs</p>
      </div>

      <div className="designs-controls">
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

      <div className="designs-grid">
        {filteredItems.map((item) => (
          <div key={item.id} className="design-card">
            <div className="design-image">
              <img src={item.image} alt={item.name} />
            </div>
            <div className="design-info">
              <h3>{item.name}</h3>
              <p className="category">{item.category}</p>
              <p className="price">${item.price}</p>
              <div className="design-actions">
                <button
                  className="delete-button"
                  onClick={() => handleDelete(item.id)}
                >
                  <FaTrash /> Remove
                </button>
                <button
                  className="add-to-cart"
                  onClick={() => handleAddToCart(item)}
                >
                  <FaShoppingCart /> Add to Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MyDesigns; 