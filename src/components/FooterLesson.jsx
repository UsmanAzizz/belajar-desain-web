import React from 'react';
import LessonTemplate from './LessonTemplate';

const FooterLesson = ({ onNext, onPrev, currentIndex, totalLessons, isLearnMode }) => {
  const annotations = [
    {
      id: 'ft-bg',
      title: 'Background Footer',
      description: 'Wadah utama yang membentang penuh menandakan akhir dari halaman web.'
    },
    {
      id: 'ft-brand',
      title: 'Informasi Hak Cipta',
      description: 'Menandakan siapa pemilik atau pembuat situs web ini (Copyright).'
    },
    {
      id: 'ft-links',
      title: 'Tautan Tambahan',
      description: 'Menaruh link seperti Kebijakan Privasi, Syarat Ketentuan, atau Kontak yang jarang diklik namun penting secara legal.'
    }
  ];

  const concept = (
    <p>
      Bagian terbawah sebagai jangkar penutup yang berisi tautan darurat, hak cipta, dan informasi kontak.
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
          
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflowY: 'visible' }}>
            {/* Mock Content Above */}
            <div style={{ flex: 1, padding: '24px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ width: '80%', flex: 1, backgroundColor: '#f8fafc', border: '1px dashed #cbd5e1', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#94a3b8', fontWeight: 'bold', fontSize: '14px', letterSpacing: '2px' }}>KONTEN UTAMA (AREA SCROLL)</div>
          <div style={{ color: '#94a3b8', fontSize: '12px', marginTop: '16px' }}>Scroll ke bawah ↓</div>
        </div>
        
        {/* Footer Area */}
        <div 
          className={getElClass('ft-bg')}
          data-label="Background Footer"
          onMouseMove={(e) => { e.stopPropagation(); learnMode && setActiveAnnotation('ft-bg'); }}
          onMouseLeave={(e) => { e.stopPropagation(); learnMode && setActiveAnnotation(null); }}
          style={{ 
          backgroundColor: '#ffffff', 
          borderTop: '1px solid #e2e8f0', 
          padding: '24px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <div 
            className={getElClass('ft-brand')}
            data-label="Copyright"
            onMouseMove={(e) => { e.stopPropagation(); learnMode && setActiveAnnotation('ft-brand'); }}
            onMouseLeave={(e) => { e.stopPropagation(); learnMode && setActiveAnnotation(null); }}
            style={{ padding: '8px', borderRadius: '4px' }}
          >
            <div style={{ width: '120px', height: '12px', backgroundColor: '#94a3b8', borderRadius: '4px' }} />
          </div>

          <div 
            className={getElClass('ft-links')}
            data-label="Tautan Bawah"
            onMouseMove={(e) => { e.stopPropagation(); learnMode && setActiveAnnotation('ft-links'); }}
            onMouseLeave={(e) => { e.stopPropagation(); learnMode && setActiveAnnotation(null); }}
            style={{ display: 'flex', gap: '16px', padding: '8px', borderRadius: '4px' }}
          >
            <div style={{ width: '60px', height: '12px', backgroundColor: '#cbd5e1', borderRadius: '4px' }} />
            <div style={{ width: '80px', height: '12px', backgroundColor: '#cbd5e1', borderRadius: '4px' }} />
            <div style={{ width: '40px', height: '12px', backgroundColor: '#cbd5e1', borderRadius: '4px' }} />
          </div>
          </div>
        </div>
      </div>
    </div>
    );
  };

  return (
    <LessonTemplate
      title="Penutup Halaman (Footer)"
      summary="Bagian terbawah halaman sebagai tempat berlabuh jangkar informasi legal dan navigasi darurat."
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

export default FooterLesson;
