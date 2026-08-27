import React, { useState } from 'react';
import LessonTemplate from './LessonTemplate';
import { Info } from 'lucide-react';

const TooltipLesson = ({ onNext, onPrev, currentIndex, totalLessons, isLearnMode }) => {
  const annotations = [
    { id: 'target', title: 'Target Element', description: 'Ikon atau teks yang memerlukan penjelasan ekstra.' },
    { id: 'bubble', title: 'Tooltip Bubble', description: 'Kotak kecil melayang yang berisi teks keterangan singkat.' }
  ];

  const concept = (
    <p><strong>Tooltip</strong> menjelaskan fungsi suatu tombol tanpa perlu menambahkan teks panjang secara permanen di antarmuka.</p>
  );

  const renderLiveComponent = ({ activeAnnotation, setActiveAnnotation, isLearnMode: learnMode }) => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [isHovered, setIsHovered] = useState(false);
    
    const getElClass = (id) => (!learnMode ? '' : `annotated-element ${activeAnnotation === id ? 'highlighted' : ''}`);

    return (
      <div style={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', backgroundColor: '#ffffff' }}>
        <div style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: '8px', padding: '20px' }}>
          
          <span style={{ color: '#334155', fontWeight: '500' }}>Biaya Admin</span>
          
          {/* Target Element */}
          <div 
            className={getElClass('target')} data-label="Target Element"
            onMouseMove={(e) => { e.stopPropagation(); if(!learnMode) setIsHovered(true); else setActiveAnnotation('target'); }}
            onMouseLeave={(e) => { e.stopPropagation(); if(!learnMode) setIsHovered(false); else setActiveAnnotation(null); }}
            style={{ display: 'flex', alignItems: 'center', color: '#94a3b8', cursor: learnMode ? 'default' : 'help' }}
          >
            <Info size={16} />
          </div>

          {/* Tooltip Bubble */}
          {(isHovered || activeAnnotation === 'bubble') && (
            <div 
              className={getElClass('bubble')} data-label="Tooltip Bubble"
              onMouseMove={(e) => { e.stopPropagation(); learnMode && setActiveAnnotation('bubble'); }}
              onMouseLeave={(e) => { e.stopPropagation(); learnMode && setActiveAnnotation(null); }}
              style={{ position: 'absolute', bottom: '100%', left: '50%', transform: 'translateX(-50%)', marginBottom: '8px', padding: '6px 10px', backgroundColor: '#1e293b', color: '#f8fafc', fontSize: '12px', borderRadius: '4px', whiteSpace: 'nowrap', zIndex: 10, pointerEvents: 'none' }}
            >
              Potongan standar 2% per transaksi
              {/* Tooltip Arrow */}
              <div style={{ position: 'absolute', top: '100%', left: '50%', transform: 'translateX(-50%)', borderWidth: '4px', borderStyle: 'solid', borderColor: '#1e293b transparent transparent transparent' }}></div>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <LessonTemplate
      title="Tooltip"
      conceptContent={concept}
      summary="Tooltip adalah dokumentasi mini yang muncul hanya saat pengguna benar-benar membutuhkannya."
      annotations={annotations}
      liveComponent={renderLiveComponent}
      onNext={onNext}
      onPrev={onPrev}
      currentIndex={currentIndex}
      totalLessons={totalLessons}
      isLearnMode={isLearnMode}
    />
  );
};

export default TooltipLesson;

