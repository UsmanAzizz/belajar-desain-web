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
      Menu navigasi vertikal yang menampung banyak tautan atau kategori berlapis tanpa menutupi layar utama.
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
      fontSize: '14px',
      cursor: learnMode ? 'default' : 'pointer',
      backgroundColor: activeTab === tabId ? '#e0f2fe' : 'transparent',
      color: activeTab === tabId ? '#0284c7' : '#64748b',
      transition: 'all 0.2s'
    });

    return (
      <div style={{ height: '100%', display: 'flex', flexDirection: 'column', backgroundColor: '#f1f5f9' }}>
        <div style={{ height: '64px', backgroundColor: '#f8fafc', borderBottom: '1px dashed #cbd5e1', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#94a3b8', fontWeight: 'bold', fontSize: '14px', letterSpacing: '2px' }}>NAVBAR</div>
        <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
          {/* Sidebar */}
        <aside 
          className={getElClass('sidebar-container')}
          data-label="Wadah Sidebar"
          onMouseMove={(e) => { e.stopPropagation(); learnMode && setActiveAnnotation('sidebar-container'); }}
          onMouseLeave={(e) => { e.stopPropagation(); learnMode && setActiveAnnotation(null); }}
          style={{ 
            width: '160px', backgroundColor: '#ffffff', borderRight: '1px solid #e2e8f0',
            padding: '24px 16px', display: 'flex', flexDirection: 'column', gap: '8px',
            position: 'relative', zIndex: 2
          }}
        >
          <div style={{ marginBottom: '20px', padding: '0 8px', color: '#94a3b8', fontSize: '12px', fontWeight: 'bold' }}>MENU UTAMA</div>
          
          <div 
            className={activeTab === 'beranda' ? getElClass('menu-active') : getElClass('menu-item')}
            data-label={activeTab === 'beranda' ? "Menu Aktif" : "Item Menu"}
            onMouseMove={(e) => { e.stopPropagation(); learnMode && setActiveAnnotation(activeTab === 'beranda' ? 'menu-active' : 'menu-item'); }}
            onMouseLeave={(e) => { e.stopPropagation(); learnMode && setActiveAnnotation(null); }}
            onClick={() => handleTabClick('beranda')}
            style={itemStyle('beranda')}
          >
            <Home size={20} /> Beranda
          </div>

          <div 
            className={activeTab === 'siswa' ? getElClass('menu-active') : getElClass('menu-item')}
            data-label={activeTab === 'siswa' ? "Menu Aktif" : "Item Menu"}
            onMouseMove={(e) => { e.stopPropagation(); learnMode && setActiveAnnotation(activeTab === 'siswa' ? 'menu-active' : 'menu-item'); }}
            onMouseLeave={(e) => { e.stopPropagation(); learnMode && setActiveAnnotation(null); }}
            onClick={() => handleTabClick('siswa')}
            style={itemStyle('siswa')}
          >
            <Users size={20} /> Data Siswa
          </div>

          <div 
            className={activeTab === 'pengaturan' ? getElClass('menu-active') : getElClass('menu-item')}
            data-label={activeTab === 'pengaturan' ? "Menu Aktif" : "Item Menu"}
            onMouseMove={(e) => { e.stopPropagation(); learnMode && setActiveAnnotation(activeTab === 'pengaturan' ? 'menu-active' : 'menu-item'); }}
            onMouseLeave={(e) => { e.stopPropagation(); learnMode && setActiveAnnotation(null); }}
            onClick={() => handleTabClick('pengaturan')}
            style={itemStyle('pengaturan')}
          >
            <Settings size={20} /> Pengaturan
          </div>
        </aside>
                {/* Main Content Area */}
          <div style={{ flex: 1, padding: '24px', backgroundColor: '#f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {!learnMode ? (
              <div style={{
                width: '100%', maxWidth: '400px', minHeight: '150px',
                backgroundColor: '#f0fdf4', border: '1px solid #22c55e',
                borderRadius: '12px', display: 'flex', flexDirection: 'column', 
                alignItems: 'center', justifyContent: 'center',
                transition: 'all 0.3s'
              }}>
                <h2 style={{ color: '#166534', fontSize: '1.35rem', margin: 0, textTransform: 'capitalize' }}>{activeTab}</h2>
                <p style={{ color: '#22c55e', marginTop: '8px', fontSize: '0.85rem' }}>Klik menu lain di sidebar untuk mengubah layar ini.</p>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    );
  };

  return (
    <LessonTemplate
      title="Menu Samping (Sidebar)"
      conceptContent={concept}
      summary="Sangat cocok digunakan jika aplikasimu memiliki puluhan menu kompleks (seperti panel admin)."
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
