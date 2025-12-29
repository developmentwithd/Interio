import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import HomeDesign from './components/HomeDesign';
import RecommendedContractors from './components/RecommendedContractors';
import ContractorDetails from './components/ContractorDetails';
import ContactPage from './pages/ContactPage';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/home-design" element={<HomeDesign />} />
            <Route path="/recommended-contractors" element={<RecommendedContractors />} />
            <Route path="/contractor/:id" element={<ContractorDetails />} />
            <Route path="/contact/:id" element={<ContactPage />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App; 