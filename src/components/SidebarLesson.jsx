import React, { useState } from 'react';
import LessonTemplate from './LessonTemplate';
import { Layout, Home, Settings, Users, Monitor } from 'lucide-react';

const SidebarLesson = ({ onNext, onPrev, currentIndex, totalLessons, isLearnMode }) => {
  const annotations = [
    {
      id: 'sidebar-container',
      title: 'Wadah Sidebar',
      description: 'Membatasi area menu agar tidak tercampur dengan konten utama.'
    },
    {
      id: 'menu-active',
      title: 'Menu Aktif',
      description: 'Memberitahu pengguna posisi halaman mereka saat ini (biasanya beda warna).'
    },
    {
      id: 'menu-item',
      title: 'Ikon & Teks',
      description: 'Ikon membantu otak memproses informasi navigasi lebih cepat.'
    }
  ];

  const concept = (
    <p>
      <strong>Sidebar</strong> sangat cocok jika aplikasimu memiliki puluhan menu kompleks (seperti panel admin).
    </p>
  );

  const renderLiveComponent = ({ activeAnnotation, setActiveAnnotation, isLearnMode: learnMode }) => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [activeTab, setActiveTab] = useState('beranda');

    const getElClass = (id) => {
      if (!learnMode) return '';
      return `annotated-element ${activeAnnotation === id ? 'highlighted' : ''}`;
    };

    const handleTabClick = (tab) => {
      if (!learnMode) setActiveTab(tab);
    }

    const itemStyle = (tabId) => ({
      display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', 
      borderRadius: '8px', fontWeight: activeTab === tabId ? '600' : 'normal',
      cursor: learnMode ? 'default' : 'pointer',
      backgroundColor: activeTab === tabId ? '#e0f2fe' : 'transparent',
      color: activeTab === tabId ? '#0284c7' : '#64748b',
      transition: 'all 0.2s'
    });

    return (
      <div style={{ height: '100%', display: 'flex' }}>
        {/* Sidebar */}
        <aside 
          className={getElClass('sidebar-container')}
          data-label="Wadah Sidebar"
          onMouseOver={(e) => { e.stopPropagation(); learnMode && setActiveAnnotation('sidebar-container'); }}
          onMouseOut={(e) => { e.stopPropagation(); learnMode && setActiveAnnotation(null); }}
          style={{ 
            width: '240px', backgroundColor: '#ffffff', borderRight: '1px solid #e2e8f0',
            padding: '24px 16px', display: 'flex', flexDirection: 'column', gap: '8px',
            position: 'relative', zIndex: 2
          }}
        >
          <div style={{ marginBottom: '20px', padding: '0 8px', color: '#94a3b8', fontSize: '0.85rem', fontWeight: 'bold' }}>MENU UTAMA</div>
          
          <div 
            className={activeTab === 'beranda' ? getElClass('menu-active') : getElClass('menu-item')}
            data-label={activeTab === 'beranda' ? "Menu Aktif" : "Item Menu"}
            onMouseOver={(e) => { e.stopPropagation(); learnMode && setActiveAnnotation(activeTab === 'beranda' ? 'menu-active' : 'menu-item'); }}
            onMouseOut={(e) => { e.stopPropagation(); learnMode && setActiveAnnotation(null); }}
            onClick={() => handleTabClick('beranda')}
            style={itemStyle('beranda')}
          >
            <Home size={20} /> Beranda
          </div>

          <div 
            className={activeTab === 'siswa' ? getElClass('menu-active') : getElClass('menu-item')}
            data-label={activeTab === 'siswa' ? "Menu Aktif" : "Item Menu"}
            onMouseOver={(e) => { e.stopPropagation(); learnMode && setActiveAnnotation(activeTab === 'siswa' ? 'menu-active' : 'menu-item'); }}
            onMouseOut={(e) => { e.stopPropagation(); learnMode && setActiveAnnotation(null); }}
            onClick={() => handleTabClick('siswa')}
            style={itemStyle('siswa')}
          >
            <Users size={20} /> Data Siswa
          </div>

          <div 
            className={activeTab === 'pengaturan' ? getElClass('menu-active') : getElClass('menu-item')}
            data-label={activeTab === 'pengaturan' ? "Menu Aktif" : "Item Menu"}
            onMouseOver={(e) => { e.stopPropagation(); learnMode && setActiveAnnotation(activeTab === 'pengaturan' ? 'menu-active' : 'menu-item'); }}
            onMouseOut={(e) => { e.stopPropagation(); learnMode && setActiveAnnotation(null); }}
            onClick={() => handleTabClick('pengaturan')}
            style={itemStyle('pengaturan')}
          >
            <Settings size={20} /> Pengaturan
          </div>
        </aside>
        
        {/* Area konten */}
        <div style={{ flex: 1, padding: '20px', backgroundColor: learnMode ? 'transparent' : '#f8fafc', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          {!learnMode ? (
            <div style={{
              width: '100%', maxWidth: '350px', minHeight: '120px',
              backgroundColor: '#f0f9ff', border: '2px solid #0ea5e9',
              borderRadius: '12px', display: 'flex', flexDirection: 'column', 
              alignItems: 'center', justifyContent: 'center',
              transition: 'all 0.3s'
            }}>
              <h2 style={{ color: '#0369a1', fontSize: '1.35rem', margin: 0 }}>Halaman {activeTab}</h2>
              <p style={{ color: '#0ea5e9', marginTop: '8px', fontSize: '0.85rem' }}>Konten berhasil dimuat.</p>
            </div>
          ) : (
            <div style={{
              width: '100%', maxWidth: '350px', minHeight: '120px',
              backgroundColor: 'rgba(248, 250, 252, 0.6)',
              border: '2px solid #e2e8f0',
              borderRadius: '12px', display: 'flex', flexDirection: 'column', 
              alignItems: 'center', justifyContent: 'center', color: '#94a3b8'
            }}>
              <Monitor size={28} style={{ opacity: 0.5, marginBottom: '8px' }} />
              <span style={{ fontWeight: '600', fontSize: '0.9rem' }}>Area Konten (Standby)</span>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <LessonTemplate
      title="Menu Samping (Sidebar)"
      conceptContent={concept}
      summary="Kenapa penting: Sidebar merapikan puluhan menu tanpa memenuhi layar atas."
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

export default SidebarLesson;
