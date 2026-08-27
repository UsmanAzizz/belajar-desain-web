import React from 'react';
import LessonTemplate from './LessonTemplate';
import { ChevronRight, Home } from 'lucide-react';

const BreadcrumbLesson = ({ onNext, onPrev, currentIndex, totalLessons, isLearnMode }) => {
  const annotations = [
    {
      id: 'bc-container',
      title: 'Wadah Breadcrumb',
      description: 'Menampung seluruh jejak navigasi agar tampil rapi memanjang di satu baris.'
    },
    {
      id: 'bc-home',
      title: 'Akar / Beranda',
      description: 'Titik awal hierarki situs. Memungkinkan pengguna kembali ke halaman utama dalam sekali klik.'
    },
    {
      id: 'bc-separator',
      title: 'Pemisah (Separator)',
      description: 'Tanda panah, garis miring, atau chevron yang menunjukkan aliran tingkatan dari halaman induk ke anak.'
    },
    {
      id: 'bc-current',
      title: 'Halaman Saat Ini',
      description: 'Halaman tempat pengguna sedang berada. Biasanya dicetak tebal dan tidak bisa diklik.'
    }
  ];

  const concept = (
    <p>
      Jejak visual penanda lokasi agar pengguna dapat melompat kembali ke halaman kategori di atasnya.
    </p>
  );

  const renderLiveComponent = ({ activeAnnotation, setActiveAnnotation, isLearnMode: learnMode }) => {
    const getElClass = (id) => {
      if (!learnMode) return '';
      return `annotated-element ${activeAnnotation === id ? 'highlighted' : ''}`;
    };

    return (
      <div style={{ height: '100%', display: 'flex', flexDirection: 'column', backgroundColor: '#f1f5f9' }}>
        {/* Mock Navbar Area */}
        <div style={{ height: '64px', backgroundColor: '#f8fafc', borderBottom: '1px dashed #cbd5e1', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#94a3b8', fontWeight: 'bold', fontSize: '14px', letterSpacing: '2px' }}>NAVBAR</div>
        
        <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
          {/* Mock Sidebar */}
          <div style={{ width: '160px', backgroundColor: '#f8fafc', borderRight: '1px dashed #cbd5e1', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#94a3b8', fontWeight: 'bold', fontSize: '14px', letterSpacing: '2px', writingMode: 'vertical-rl', textOrientation: 'mixed' }}>SIDEBAR</div>
          
          <div style={{ padding: '24px', flex: 1, display: 'flex', flexDirection: 'column', overflowY: 'auto' }}>
          
          {/* Breadcrumb Container */}
          <div 
            className={getElClass('bc-container')}
            data-label="Wadah Breadcrumb"
            onMouseMove={(e) => { e.stopPropagation(); learnMode && setActiveAnnotation('bc-container'); }}
            onMouseLeave={(e) => { e.stopPropagation(); learnMode && setActiveAnnotation(null); }}
            style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', padding: '8px', borderRadius: '4px' }}
          >
            
            <div 
              className={getElClass('bc-home')}
              data-label="Akar/Root"
              onMouseMove={(e) => { e.stopPropagation(); learnMode && setActiveAnnotation('bc-home'); }}
              onMouseLeave={(e) => { e.stopPropagation(); learnMode && setActiveAnnotation(null); }}
              style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#0ea5e9', cursor: 'pointer', padding: '4px 8px', borderRadius: '4px' }}
            >
              <Home size={16} />
              <span>Beranda</span>
            </div>

            <div 
              className={getElClass('bc-separator')}
              data-label="Pemisah"
              onMouseMove={(e) => { e.stopPropagation(); learnMode && setActiveAnnotation('bc-separator'); }}
              onMouseLeave={(e) => { e.stopPropagation(); learnMode && setActiveAnnotation(null); }}
              style={{ display: 'flex', alignItems: 'center', color: '#94a3b8', padding: '4px' }}
            >
              <ChevronRight size={16} />
            </div>

            <div 
              className={getElClass('bc-home')} /* Can reuse the same annotation or treat as parent */
              onMouseMove={(e) => { e.stopPropagation(); learnMode && setActiveAnnotation('bc-home'); }}
              onMouseLeave={(e) => { e.stopPropagation(); learnMode && setActiveAnnotation(null); }}
              style={{ display: 'flex', alignItems: 'center', color: '#0ea5e9', cursor: 'pointer', padding: '4px 8px', borderRadius: '4px' }}
            >
              <span>Dashboard</span>
            </div>

            <div 
              className={getElClass('bc-separator')}
              onMouseMove={(e) => { e.stopPropagation(); learnMode && setActiveAnnotation('bc-separator'); }}
              onMouseLeave={(e) => { e.stopPropagation(); learnMode && setActiveAnnotation(null); }}
              style={{ display: 'flex', alignItems: 'center', color: '#94a3b8', padding: '4px' }}
            >
              <ChevronRight size={16} />
            </div>

            <div 
              className={getElClass('bc-current')}
              data-label="Halaman Saat Ini"
              onMouseMove={(e) => { e.stopPropagation(); learnMode && setActiveAnnotation('bc-current'); }}
              onMouseLeave={(e) => { e.stopPropagation(); learnMode && setActiveAnnotation(null); }}
              style={{ display: 'flex', alignItems: 'center', color: '#334155', fontWeight: 'bold', padding: '4px 8px', borderRadius: '4px' }}
            >
              <span>Pengaturan Akun</span>
            </div>

          </div>

          {/* Main Title below Breadcrumb */}
          <div style={{ width: '100%', flex: 1, backgroundColor: '#f8fafc', border: '1px dashed #cbd5e1', borderRadius: '8px', marginTop: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#94a3b8', fontWeight: 'bold', fontSize: '14px', letterSpacing: '2px' }}>KONTEN UTAMA</div>

          
        </div>
        </div>
        {/* Mock Footer */}
        <div style={{ height: '64px', backgroundColor: '#f8fafc', borderTop: '1px dashed #cbd5e1', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#94a3b8', fontWeight: 'bold', fontSize: '14px', letterSpacing: '2px' }}>FOOTER</div>
      </div>
    );
  };

  return (
    <LessonTemplate
      title="Jejak Navigasi (Breadcrumb)"
      summary="Penanda lokasi layaknya jejak remah roti agar pengguna selalu tahu posisi mereka saat ini."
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

export default BreadcrumbLesson;
