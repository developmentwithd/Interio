import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import HomeNavbar from './components/HomeNavbar';
import Footer from './components/Footer';
import Login from './pages/Login';
import Register from './pages/Register';
import Home from './pages/Home';
import Profile from './pages/Profile';
import EditProfile from './pages/EditProfile';
import RecommendedContractors from './pages/RecommendedContractors';
import LocationBasedProfessionals from './components/LocationBasedProfessionals';
import ContactPage from './pages/ContactPage.jsx';
import Interior from './pages/Interior';
import About from './pages/About';
import Contact from './pages/Contact';
import UserDesign from './pages/UserDesign';
import Furniture from './pages/Furniture';
import Paint from './pages/Paint';
import MyDesigns from './pages/MyDesigns';
import Favorites from './pages/Favorites';
import { CartProvider } from './context/CartContext';
import './App.css';

const PrivateRoute = ({ children }) => {
  const token = localStorage.getItem('token');
  return token ? children : <Navigate to="/login" />;
};

function App() {
  return (
    <CartProvider>
      <Router>
        <div className="app">
          <HomeNavbar />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/recommended-contractors" element={<RecommendedContractors />} />
              <Route path="/location-based-professionals" element={<LocationBasedProfessionals />} />
              <Route path="/interior" element={<Interior />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/contact/:id" element={<ContactPage />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route
                path="/profile"
                element={
                  <PrivateRoute>
                    <Profile />
                  </PrivateRoute>
                }
              />
              <Route
                path="/edit-profile"
                element={
                  <PrivateRoute>
                    <EditProfile />
                  </PrivateRoute>
                }
              />
              <Route
                path="/home"
                element={
                  <PrivateRoute>
                    <Home />
                  </PrivateRoute>
                }
              />
              <Route path="/user-design" element={<UserDesign />} />
              <Route path="/furniture" element={<Furniture />} />
              <Route path="/paint" element={<Paint />} />
              <Route path="/my-designs" element={<MyDesigns />} />
              <Route path="/favorites" element={<Favorites />} />
              <Route path="/" element={<Navigate to="/login" />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </CartProvider>
  );
}

export default App;
