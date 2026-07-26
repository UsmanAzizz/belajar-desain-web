import React from 'react';
import { BookMarked, LogOut, Eye, Edit3 } from 'lucide-react';
import './Navbar.css';

const Navbar = ({ isLearnMode, setIsLearnMode, showToggle }) => {
  return (
    <nav className="main-navbar">
      <div className="navbar-brand">
        <BookMarked size={28} className="brand-icon" />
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
        <button className="icon-button logout-btn" title="Keluar">
          <LogOut size={24} />
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
