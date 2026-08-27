import React from 'react';
import LessonTemplate from './LessonTemplate';
import { Maximize2, Monitor } from 'lucide-react';

const ContainerLesson = ({ onNext, onPrev, currentIndex, totalLessons, isLearnMode }) => {
  const annotations = [
    {
      id: 'ct-box',
      title: 'Batas Lebar (Max-Width)',
      description: 'Menjaga agar teks atau gambar tidak meregang terlalu panjang di layar lebar, sehingga mata tidak cepat lelah.'
    },
    {
      id: 'ct-margin',
      title: 'Margin Otomatis (Auto)',
      description: 'Sisa ruang kosong di sisi kiri dan kanan akan terbagi rata, membuat kotak secara otomatis berada persis di tengah.'
    }
  ];

  const concept = (
    <p>
      Pembatas kasat mata agar konten selalu berada di tengah dan tidak meluber terlalu lebar di layar besar.
    </p>
  );

  const renderLiveComponent = ({ activeAnnotation, setActiveAnnotation, isLearnMode: learnMode }) => {
    const getElClass = (id) => {
      if (!learnMode) return '';
      return `annotated-element ${activeAnnotation === id ? 'highlighted' : ''}`;
    };

    return (
      <div style={{ height: '100%', display: 'flex', flexDirection: 'column', backgroundColor: '#e2e8f0', position: 'relative', overflow: 'hidden' }}>
        
        {/* Mock Navbar */}
        <div style={{ height: '64px', backgroundColor: '#f8fafc', borderBottom: '1px dashed #cbd5e1', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#94a3b8', fontWeight: 'bold', fontSize: '14px', letterSpacing: '2px', zIndex: 10 }}>NAVBAR</div>
        
        <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
          {/* Mock Sidebar */}
          <div style={{ width: '160px', backgroundColor: '#f8fafc', borderRight: '1px dashed #cbd5e1', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#94a3b8', fontWeight: 'bold', fontSize: '14px', letterSpacing: '2px', writingMode: 'vertical-rl', textOrientation: 'mixed', zIndex: 10 }}>SIDEBAR</div>
          
          <div style={{ flex: 1, position: 'relative', overflowY: 'auto', display: 'flex', flexDirection: 'column', paddingTop: '32px' }}>

        {/* The Container Element */}
        <div 
          className={getElClass('ct-margin')}
          data-label="Margin Auto (Kiri Kanan)"
          onMouseMove={(e) => { e.stopPropagation(); learnMode && setActiveAnnotation('ct-margin'); }}
          onMouseLeave={(e) => { e.stopPropagation(); learnMode && setActiveAnnotation(null); }}
          style={{ 
            height: '100%',
            width: '100%',
            display: 'flex',
            justifyContent: 'center', // ini menirukan margin: 0 auto
            alignItems: 'center'
          }}
        >
          <div 
            className={getElClass('ct-box')}
            data-label="Container (Max-Width)"
            onMouseMove={(e) => { e.stopPropagation(); learnMode && setActiveAnnotation('ct-box'); }}
            onMouseLeave={(e) => { e.stopPropagation(); learnMode && setActiveAnnotation(null); }}
            style={{
              width: '60%',
              height: '70%',
              backgroundColor: '#ffffff',
              border: '1px solid #cbd5e1',
              borderRadius: '8px',
              boxShadow: learnMode ? 'none' : '0 4px 6px -1px rgba(0,0,0,0.1)',
              display: 'flex',
              flexDirection: 'column',
              padding: '24px',
              position: 'relative'
            }}
          >
            <div style={{ position: 'absolute', top: '-14px', left: '50%', transform: 'translateX(-50%)', backgroundColor: '#bae6fd', color: '#0369a1', padding: '2px 8px', borderRadius: '4px', fontSize: '10px', fontWeight: 'bold', zIndex: 20 }}>
              600px Max-Width
            </div>
            <div style={{ width: '40%', height: '16px', backgroundColor: '#e2e8f0', borderRadius: '4px', marginBottom: '16px' }} />
            <div style={{ width: '100%', height: '8px', backgroundColor: '#f1f5f9', borderRadius: '4px', marginBottom: '8px' }} />
            <div style={{ width: '100%', height: '8px', backgroundColor: '#f1f5f9', borderRadius: '4px', marginBottom: '8px' }} />
            <div style={{ width: '80%', height: '8px', backgroundColor: '#f1f5f9', borderRadius: '4px', marginBottom: '8px' }} />
          </div>
        </div>
        
        {/* Tanda Panah Penunjuk Margin (Hanya ilustrasi visual) */}
        {!learnMode && (
          <>
            <div style={{ position: 'absolute', top: '50%', left: '15%', transform: 'translateY(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', color: '#94a3b8', zIndex: 5 }}>
              <span style={{ fontSize: '12px', fontWeight: 'bold', zIndex: 20 }}>auto</span>
              <div style={{ width: '40px', borderBottom: '1px dashed #cbd5e1', marginTop: '4px' }} />
            </div>
            <div style={{ position: 'absolute', top: '50%', right: '15%', transform: 'translateY(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', color: '#94a3b8', zIndex: 5 }}>
              <span style={{ fontSize: '12px', fontWeight: 'bold', zIndex: 20 }}>auto</span>
              <div style={{ width: '40px', borderBottom: '1px dashed #cbd5e1', marginTop: '4px' }} />
            </div>
          </>
        )}
        
            {/* Mock Footer */}
            <div style={{ height: '64px', backgroundColor: '#f8fafc', borderTop: '1px dashed #cbd5e1', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#94a3b8', fontWeight: 'bold', fontSize: '14px', letterSpacing: '2px', zIndex: 10, marginTop: 'auto' }}>FOOTER</div>

          </div>
        </div>
      </div>
    );
  };

  return (
    <LessonTemplate
      title="Batas Konten (Container)"
      summary="Pawang lebar halaman yang memastikan tampilan antarmuka web tidak meluber di monitor raksasa."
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

export default ContainerLesson;
