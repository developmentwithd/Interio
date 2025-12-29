import React, { useEffect } from 'react';
import './Modal.css';

const Modal = ({ isOpen, message, onClose, autoClose = false, autoCloseTime = 2000 }) => {
  useEffect(() => {
    if (isOpen && autoClose) {
      const timer = setTimeout(() => {
        onClose();
      }, autoCloseTime);

      return () => clearTimeout(timer);
    }
  }, [isOpen, autoClose, autoCloseTime, onClose]);

  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-icon">✓</div>
        <h3 className="modal-title">Success!</h3>
        <p className="modal-message">{message}</p>
        {!autoClose && (
          <button className="modal-button" onClick={onClose}>
            OK
          </button>
        )}
      </div>
    </div>
  );
};

export default Modal; 