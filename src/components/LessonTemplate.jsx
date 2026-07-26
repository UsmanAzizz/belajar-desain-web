import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Globe, ChevronLeft, ChevronRight, RotateCw } from 'lucide-react';
import './LessonTemplate.css';

const LessonTemplate = ({ 
  title, 
  summary, 
  conceptContent, 
  liveComponent, 
  annotations,
  onNext,
  onPrev,
  currentIndex,
  totalLessons,
  isLearnMode // Di-pass dari App.jsx
}) => {
  const [activeAnnotation, setActiveAnnotation] = useState(null);

  const hasNext = currentIndex !== undefined && currentIndex < totalLessons - 1;
  const hasPrev = currentIndex !== undefined; 

  return (
    <div className={`lesson-container ${!isLearnMode ? 'preview-mode-active' : ''}`}>
      
      {/* Header & Concept (Sembunyikan di Mode Preview) */}
      {isLearnMode && (
        <div className="card lesson-header">
          <div className="header-top">
            <h2>{title}</h2>
          </div>
          <div className="concept-content">
            {conceptContent}
          </div>
        </div>
      )}

      {/* Side-by-Side Annotation Layout */}
      <div className="side-by-side">
        {/* Kiri: Komponen Hidup */}
        <div className={`card live-preview-panel ${isLearnMode ? 'learn-mode' : 'preview-mode'}`}>
          
          {/* Browser Chrome Mockup Header */}
          <div className="browser-mockup-header">
            <div className="browser-navigation">
              <ChevronLeft size={18} />
              <ChevronRight size={18} className="disabled" />
              <RotateCw size={14} style={{ marginLeft: '4px' }} />
            </div>
            <div className="browser-address-bar">
              <Globe size={14} className="url-icon" />
              <span className="url">uimaster.smk/{title.toLowerCase().replace(/ /g, '-').replace(/[()]/g, '')}</span>
            </div>
            <div className="browser-menu">
              <div className="hamburger-line"></div>
              <div className="hamburger-line"></div>
              <div className="hamburger-line"></div>
            </div>
          </div>

          <div className={`preview-content ${activeAnnotation ? 'has-active-annotation' : ''}`}>
            {typeof liveComponent === 'function' 
              ? liveComponent({ activeAnnotation, setActiveAnnotation, isLearnMode }) 
              : liveComponent}
          </div>
        </div>

        {/* Kanan: Daftar Penjelasan (Sembunyikan di Mode Preview) */}
        {isLearnMode && (
          <div className="card annotations-panel">
            <h3>Poin Penjelasan</h3>
            <p className="annotation-hint">Arahkan area di samping atau teks di bawah.</p>
            <ul className="annotation-list">
              {annotations.map(ann => (
                <li 
                  key={ann.id} 
                  className={`annotation-item ${activeAnnotation === ann.id ? 'active' : ''}`}
                  onMouseEnter={() => setActiveAnnotation(ann.id)}
                  onMouseLeave={() => setActiveAnnotation(null)}
                >
                  <h4>{ann.title}</h4>
                  <p>{ann.description}</p>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

    </div>
  );
};

export default LessonTemplate;
