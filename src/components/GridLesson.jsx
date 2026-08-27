import React from 'react';
import LessonTemplate from './LessonTemplate';
import { Columns } from 'lucide-react';

const GridLesson = ({ onNext, onPrev, currentIndex, totalLessons, isLearnMode }) => {
  const annotations = [
    {
      id: 'gl-col',
      title: 'Kolom (Column)',
      description: 'Pecahan blok vertikal tempat konten diletakkan. Biasanya dibagi menjadi 12 bagian dalam satu baris.'
    },
    {
      id: 'gl-gap',
      title: 'Celah (Gap)',
      description: 'Jarak antar kolom agar konten satu dengan yang lainnya tidak berdesakan.'
    }
  ];

  const concept = (
    <p>
      Sistem petak struktural pembagi kolom yang memandu elemen agar selalu sejajar, rata, dan proporsional.
    </p>
  );

  const renderLiveComponent = ({ activeAnnotation, setActiveAnnotation, isLearnMode: learnMode }) => {
    const getElClass = (id) => {
      if (!learnMode) return '';
      return `annotated-element ${activeAnnotation === id ? 'highlighted' : ''}`;
    };

    return (
      <div style={{ height: '100%', display: 'flex', flexDirection: 'column', backgroundColor: '#f1f5f9' }}>
        {/* Mock Navbar */}
        <div style={{ height: '64px', backgroundColor: '#f8fafc', borderBottom: '1px dashed #cbd5e1', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#94a3b8', fontWeight: 'bold', fontSize: '14px', letterSpacing: '2px' }}>NAVBAR</div>
        
        <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
          {/* Mock Sidebar */}
          <div style={{ width: '160px', backgroundColor: '#f8fafc', borderRight: '1px dashed #cbd5e1', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#94a3b8', fontWeight: 'bold', fontSize: '14px', letterSpacing: '2px', writingMode: 'vertical-rl', textOrientation: 'mixed' }}>SIDEBAR</div>
          
          <div style={{ display: 'flex', flex: 1, flexDirection: 'column', overflowY: 'auto' }}>
            <div style={{ display: 'flex', flex: 1, alignItems: 'center', justifyContent: 'center', padding: '48px 24px 24px 24px' }}>
        
        <div 
          className={getElClass('gl-gap')}
          data-label="Sistem Grid (Gap 24px)"
          onMouseMove={(e) => { e.stopPropagation(); learnMode && setActiveAnnotation('gl-gap'); }}
          onMouseLeave={(e) => { e.stopPropagation(); learnMode && setActiveAnnotation(null); }}
          style={{ 
            display: 'flex', 
            gap: '24px', 
            width: '100%', 
            maxWidth: '600px',
            padding: '24px',
            border: learnMode ? '1px dashed #cbd5e1' : 'none',
            borderRadius: '8px'
          }}
        >
          {/* Card 1 */}
          <div 
            className={getElClass('gl-col')}
            data-label="Kolom 1"
            onMouseMove={(e) => { e.stopPropagation(); learnMode && setActiveAnnotation('gl-col'); }}
            onMouseLeave={(e) => { e.stopPropagation(); learnMode && setActiveAnnotation(null); }}
            style={{ 
              flex: 1, 
              height: '100px', 
              backgroundColor: '#ffffff', 
              border: '1px solid #e2e8f0', 
              borderRadius: '8px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: learnMode ? 'none' : '0 1px 2px rgba(0,0,0,0.05)'
            }}
          >
            <Columns size={24} color="#94a3b8" style={{ marginBottom: '8px' }} />
            <div style={{ width: '60%', height: '8px', backgroundColor: '#e2e8f0', borderRadius: '4px' }} />
          </div>

          {/* Card 2 */}
          <div 
            className={getElClass('gl-col')}
            data-label="Kolom 2"
            onMouseMove={(e) => { e.stopPropagation(); learnMode && setActiveAnnotation('gl-col'); }}
            onMouseLeave={(e) => { e.stopPropagation(); learnMode && setActiveAnnotation(null); }}
            style={{ 
              flex: 1, 
              height: '100px', 
              backgroundColor: '#ffffff', 
              border: '1px solid #e2e8f0', 
              borderRadius: '8px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: learnMode ? 'none' : '0 1px 2px rgba(0,0,0,0.05)'
            }}
          >
            <Columns size={24} color="#94a3b8" style={{ marginBottom: '8px' }} />
            <div style={{ width: '60%', height: '8px', backgroundColor: '#e2e8f0', borderRadius: '4px' }} />
          </div>

          {/* Card 3 */}
          <div 
            className={getElClass('gl-col')}
            data-label="Kolom 3"
            onMouseMove={(e) => { e.stopPropagation(); learnMode && setActiveAnnotation('gl-col'); }}
            onMouseLeave={(e) => { e.stopPropagation(); learnMode && setActiveAnnotation(null); }}
            style={{ 
              flex: 1, 
              height: '100px', 
              backgroundColor: '#ffffff', 
              border: '1px solid #e2e8f0', 
              borderRadius: '8px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: learnMode ? 'none' : '0 1px 2px rgba(0,0,0,0.05)'
            }}
          >
            <Columns size={24} color="#94a3b8" style={{ marginBottom: '8px' }} />
            <div style={{ width: '60%', height: '8px', backgroundColor: '#e2e8f0', borderRadius: '4px' }} />
          </div>
        </div>
      </div>
      {/* Mock Footer */}
      <div style={{ height: '64px', backgroundColor: '#f8fafc', borderTop: '1px dashed #cbd5e1', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#94a3b8', fontWeight: 'bold', fontSize: '14px', letterSpacing: '2px' }}>FOOTER</div>
    </div>
  </div>
</div>
    );
  };

  return (
    <LessonTemplate
      title="Kisi Sejajar (Grid Layout)"
      summary="Sistem petak matematis untuk menyusun konten agar selalu rapi dan selaras sempurna secara visual."
      conceptContent={concept}
      liveComponent={renderLiveComponent}
      annotations={annotations}
      onNext={onNext}
      onPrev={onPrev}
      currentIndex={currentIndex}
      totalLessons={totalLessons}
      isLearnMode={isLearnMode}
    />
  );
};

export default GridLesson;
