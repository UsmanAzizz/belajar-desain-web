import React from 'react';
import { Eye, Edit3 } from 'lucide-react';
import './Navbar.css';

const Navbar = ({ isLearnMode, setIsLearnMode, showToggle }) => {
  return (
    <nav className="main-navbar">
            <div className="navbar-brand">
        <img src="/logo.png" alt="Logo" style={{ height: '32px' }} />
        <h1>UI Master SMK</h1>
      </div>

      
      <div className="navbar-actions">
        {showToggle && (
          <div className="global-mode-toggle">
            <button 
              className={`toggle-btn ${!isLearnMode ? 'active' : ''}`}
              onClick={() => setIsLearnMode(false)}
            >
              <Eye size={16} /> Mode Preview
            </button>
            <button 
              className={`toggle-btn ${isLearnMode ? 'active' : ''}`}
              onClick={() => setIsLearnMode(true)}
            >
              <Edit3 size={16} /> Mode Belajar
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
