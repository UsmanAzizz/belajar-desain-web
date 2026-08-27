import React, { useState } from 'react';
import LessonTemplate from './LessonTemplate';

const ButtonLesson = ({ onNext, onPrev, currentIndex, totalLessons, isLearnMode }) => {
  const annotations = [
    {
      id: 'primary-btn',
      title: 'Primary Button',
      description: 'Warna paling mencolok untuk aksi terpenting (Hanya 1 per layar).'
    },
    {
      id: 'secondary-btn',
      title: 'Secondary Button',
      description: 'Tombol alternatif yang membaur dengan latar (misal: "Batal").'
    },
    {
      id: 'hover-state',
      title: 'Hover State',
      description: 'Respon visual saat disorot agar pengguna tahu itu bisa diklik.'
    }
  ];

  const concept = (
    <p>
      Tantangan utama <strong>Button</strong> adalah membuat pengguna tahu <strong>mana yang harus diklik duluan</strong> (Hirarki Visual).
    </p>
  );

  const renderLiveComponent = ({ activeAnnotation, setActiveAnnotation, isLearnMode: learnMode }) => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [clicked, setClicked] = useState('');

    const getElClass = (id) => {
      if (!learnMode) return '';
      return `annotated-element ${activeAnnotation === id ? 'highlighted' : ''}`;
    };

    const handleClick = (type) => {
      if (!learnMode) {
        setClicked(type);
        setTimeout(() => setClicked(''), 1000);
      }
    };

    return (
      <div style={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '30px', backgroundColor: '#ffffff' }}>
        
        <div style={{ display: 'flex', gap: '20px', alignItems: 'center', marginTop: learnMode ? '30px' : '0' }}>
          {/* Secondary Button */}
          <button 
            className={getElClass('secondary-btn')}
            data-label="Secondary"
            onMouseMove={(e) => { e.stopPropagation(); learnMode && setActiveAnnotation('secondary-btn'); }}
            onMouseLeave={(e) => { e.stopPropagation(); learnMode && setActiveAnnotation(null); }}
            onClick={() => handleClick('secondary')}
            style={{ 
              padding: '12px 24px', backgroundColor: '#f1f5f9', color: '#475569', border: 'none', 
              borderRadius: '8px', fontWeight: '600', cursor: learnMode ? 'default' : 'pointer',
              transform: clicked === 'secondary' ? 'scale(0.95)' : 'scale(1)',
              transition: 'all 0.2s'
            }}
          >
            {clicked === 'secondary' ? 'Dibatalkan' : 'Batal'}
          </button>

          {/* Primary Button */}
          <button 
            className={`${getElClass('primary-btn')} ${activeAnnotation === 'hover-state' ? 'force-hover' : ''}`}
            data-label="Primary"
            onMouseMove={(e) => { e.stopPropagation(); learnMode && setActiveAnnotation('primary-btn'); }}
            onMouseLeave={(e) => { e.stopPropagation(); learnMode && setActiveAnnotation(null); }}
            onClick={() => handleClick('primary')}
            style={{ 
              padding: '12px 24px', 
              backgroundColor: activeAnnotation === 'hover-state' || clicked === 'primary' ? '#0284c7' : '#0ea5e9', 
              color: 'white', border: 'none', borderRadius: '8px', fontWeight: '600', 
              cursor: learnMode ? 'default' : 'pointer',
              transform: clicked === 'primary' ? 'scale(0.95)' : 'scale(1)',
              transition: 'all 0.2s',
              boxShadow: clicked === 'primary' ? 'none' : '0 4px 6px -1px rgba(14, 165, 233, 0.3)'
            }}
          >
            {clicked === 'primary' ? 'Disimpan ✓' : 'Simpan Data'}
          </button>
        </div>

        {learnMode && (
          <div 
              className={getElClass('hover-state')}
              data-label="Hover State"
              onMouseMove={(e) => { e.stopPropagation(); setActiveAnnotation('hover-state'); }}
              onMouseLeave={(e) => { e.stopPropagation(); setActiveAnnotation(null); }}
              style={{ padding: '16px', border: '1px dashed #cbd5e1', borderRadius: '8px', color: '#64748b', fontSize: '0.85rem' }}
          >
            Coba arahkan panah mouse ke tombol biru!
          </div>
        )}
      </div>
    );
  };

  return (
    <LessonTemplate
      title="Tombol (Button)"
      conceptContent={concept}
      summary="Kenapa penting: Desain tombol mengarahkan mata pengguna ke tindakan paling krusial."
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

export default ButtonLesson;
