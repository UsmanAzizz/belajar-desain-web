import React, { useState } from 'react';
import LessonTemplate from './LessonTemplate';
import { GraduationCap, Monitor } from 'lucide-react';

const NavbarLesson = ({ onNext, onPrev, currentIndex, totalLessons, isLearnMode }) => {
  const annotations = [
    {
      id: 'background',
      title: 'Background Navbar',
      description: 'Memisahkan navigasi dengan konten utama di bawahnya secara visual.'
    },
    {
      id: 'brand',
      title: 'Brand / Logo',
      description: 'Menampilkan identitas web. Biasanya bisa diklik untuk kembali ke Beranda.'
    },
    {
      id: 'menu',
      title: 'Link Navigasi',
      description: 'Jalan pintas ke halaman penting tanpa harus repot mencari.'
    }
  ];

  const concept = (
    <p>
      Bilah paling atas untuk menaruh logo dan tautan penting agar pengguna dapat bernavigasi dengan cepat.
    </p>
  );

  const renderLiveComponent = ({ activeAnnotation, setActiveAnnotation, isLearnMode: learnMode }) => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [activePage, setActivePage] = useState('Beranda');
    
    const getElClass = (id) => {
      if (!learnMode) return '';
      return `annotated-element ${activeAnnotation === id ? 'highlighted' : ''}`;
    };

    const handleMenuClick = (page) => {
      if (!learnMode) setActivePage(page);
    };

    return (
      <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
        <nav 
          className={getElClass('background')}
          data-label="Background Navbar"
          onMouseMove={(e) => { e.stopPropagation(); learnMode && setActiveAnnotation('background'); }}
          onMouseLeave={(e) => { e.stopPropagation(); learnMode && setActiveAnnotation(null); }}
          style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center', 
            padding: '0 24px',
            height: '64px',
            backgroundColor: '#ffffff', 
            borderBottom: '1px solid #e2e8f0',
            position: 'relative',
            zIndex: 2
          }}
        >
          <div 
            className={getElClass('brand')}
            data-label="Brand/Logo"
            onMouseMove={(e) => { e.stopPropagation(); learnMode && setActiveAnnotation('brand'); }}
            onMouseLeave={(e) => { e.stopPropagation(); learnMode && setActiveAnnotation(null); }}
            onClick={() => handleMenuClick('Beranda')}
            style={{ fontWeight: '700', fontSize: '1.25rem', color: '#0284c7', display: 'flex', alignItems: 'center', gap: '8px', padding: '4px', cursor: learnMode ? 'default' : 'pointer' }}
          >
            <GraduationCap size={24} /> WebSekolah
          </div>
          
          <ul 
            className={getElClass('menu')}
            data-label="Link Navigasi"
            onMouseMove={(e) => { e.stopPropagation(); learnMode && setActiveAnnotation('menu'); }}
            onMouseLeave={(e) => { e.stopPropagation(); learnMode && setActiveAnnotation(null); }}
            style={{ 
              listStyle: 'none', display: 'flex', gap: '24px', margin: 0, padding: '8px',
              fontSize: '0.95rem', fontWeight: '500'
            }}
          >
            <li onClick={() => handleMenuClick('Beranda')} style={{ transition: 'color 0.2s', cursor: learnMode ? 'default' : 'pointer', color: activePage === 'Beranda' ? '#0ea5e9' : '#64748b' }}>Beranda</li>
            <li onClick={() => handleMenuClick('Profil')} style={{ transition: 'color 0.2s', cursor: learnMode ? 'default' : 'pointer', color: activePage === 'Profil' ? '#0ea5e9' : '#64748b' }}>Profil</li>
            <li onClick={() => handleMenuClick('Kontak')} style={{ transition: 'color 0.2s', cursor: learnMode ? 'default' : 'pointer', color: activePage === 'Kontak' ? '#0ea5e9' : '#64748b' }}>Kontak</li>
          </ul>
        </nav>
        
        <div style={{ display: 'flex', flex: 1, backgroundColor: '#f1f5f9' }}>
          <div style={{ flex: 1, padding: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {!learnMode ? (
              <div style={{
                width: '100%', maxWidth: '350px', minHeight: '120px',
                backgroundColor: '#f0f9ff', border: '1px solid #0ea5e9',
                borderRadius: '12px', display: 'flex', flexDirection: 'column', 
                alignItems: 'center', justifyContent: 'center',
                transition: 'all 0.3s'
              }}>
                <h2 style={{ color: '#0369a1', fontSize: '1.35rem', margin: 0 }}>Halaman {activePage}</h2>
                <p style={{ color: '#0ea5e9', marginTop: '8px', fontSize: '0.85rem' }}>Konten berhasil dimuat.</p>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    );
  };

  return (
    <LessonTemplate
      title="Navigasi Atas (Navbar)"
      conceptContent={concept}
      summary="Kenapa penting: Navbar memastikan pengunjung tidak tersesat."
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

export default NavbarLesson;
