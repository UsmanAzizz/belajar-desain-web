import React, { useState } from 'react';
import LessonTemplate from './LessonTemplate';

const CardLesson = ({ onNext, onPrev, currentIndex, totalLessons, isLearnMode }) => {
  const annotations = [
    {
      id: 'card-border',
      title: 'Border & Shadow',
      description: 'Garis batas dan bayangan agar kotak terlihat "melayang" di atas latar.'
    },
    {
      id: 'card-content',
      title: 'Padding Konten',
      description: 'Jarak konten dengan pinggir kotak agar tidak terlihat sesak.'
    },
    {
      id: 'card-hierarchy',
      title: 'Hirarki Teks',
      description: 'Judul selalu lebih besar dan tebal membantu mata memindai informasi.'
    }
  ];

  const concept = (
    <p>
      <strong>Card (Kartu)</strong> adalah kotak wadah yang merangkum informasi singkat mengenai satu topik layaknya kartu pos.
    </p>
  );

  const renderLiveComponent = ({ activeAnnotation, setActiveAnnotation, isLearnMode: learnMode }) => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [selected, setSelected] = useState(false);

    const getElClass = (id) => {
      if (!learnMode) return '';
      return `annotated-element ${activeAnnotation === id ? 'highlighted' : ''}`;
    };

    return (
      <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#f0f4f8' }}>
        
        {/* Card Component */}
        <div 
          className={getElClass('card-border')}
          data-label="Border & Shadow"
          onMouseMove={(e) => { e.stopPropagation(); learnMode && setActiveAnnotation('card-border'); }}
          onMouseLeave={(e) => { e.stopPropagation(); learnMode && setActiveAnnotation(null); }}
          onClick={() => !learnMode && setSelected(!selected)}
          style={{ 
            width: '280px', backgroundColor: 'white', borderRadius: '12px', 
            border: selected && !learnMode ? '2px solid #0ea5e9' : '1px solid #e2e8f0',
            boxShadow: selected && !learnMode ? '0 10px 15px -3px rgba(14, 165, 233, 0.2)' : '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
            overflow: 'hidden',
            marginTop: learnMode ? '16px' : '0',
            cursor: learnMode ? 'default' : 'pointer',
            transition: 'all 0.3s ease'
          }}
        >
          <div style={{ width: '100%', height: '120px', backgroundColor: '#e0f2fe', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#0ea5e9', fontWeight: 'bold' }}>
            [ Gambar / Foto ]
          </div>

          <div 
            className={getElClass('card-content')}
            data-label="Padding Konten"
            onMouseMove={(e) => { e.stopPropagation(); learnMode && setActiveAnnotation('card-content'); }}
            onMouseLeave={(e) => { e.stopPropagation(); learnMode && setActiveAnnotation(null); }}
            style={{ padding: '16px 20px' }}
          >
            <div
              className={getElClass('card-hierarchy')}
              data-label="Hirarki Visual"
              onMouseMove={(e) => { e.stopPropagation(); learnMode && setActiveAnnotation('card-hierarchy'); }}
              onMouseLeave={(e) => { e.stopPropagation(); learnMode && setActiveAnnotation(null); }}
            >
              <h3 style={{ fontSize: '1.2rem', color: '#0f172a', marginBottom: '8px' }}>Pentingnya UI Design</h3>
              <p style={{ fontSize: '0.85rem', color: '#64748b', lineHeight: '1.5', marginBottom: '16px' }}>
                Desain UI bukan cuma soal warna cantik, tapi bagaimana membuat pengguna merasa nyaman.
              </p>
            </div>
            
            <button style={{ width: '100%', padding: '10px', backgroundColor: '#0ea5e9', color: 'white', border: 'none', borderRadius: '6px', fontWeight: '600', pointerEvents: 'none' }}>
              {selected && !learnMode ? 'Terbuka...' : 'Baca Selengkapnya'}
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <LessonTemplate
      title="Kartu Konten (Card)"
      conceptContent={concept}
      summary="Kenapa penting: Card mencegah informasi terlihat berantakan."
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

export default CardLesson;
