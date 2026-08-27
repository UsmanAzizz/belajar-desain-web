import React, { useState } from 'react';
import LessonTemplate from './LessonTemplate';

const TabLesson = ({ onNext, onPrev, currentIndex, totalLessons, isLearnMode }) => {
  const annotations = [
    { id: 'tab-list', title: 'Tab List', description: 'Deretan tombol tab yang merepresentasikan kategori atau halaman.' },
    { id: 'active-tab', title: 'Active Tab', description: 'Tab yang sedang dipilih, biasanya disorot dengan warna atau garis bawah.' },
    { id: 'tab-panel', title: 'Tab Panel', description: 'Area konten yang berubah sesuai dengan tab yang dipilih.' }
  ];

  const concept = (
    <p><strong>Tab Navigation</strong> membagi konten ke dalam kelompok terkait tanpa memindahkan pengguna ke halaman baru.</p>
  );

  const renderLiveComponent = ({ activeAnnotation, setActiveAnnotation, isLearnMode: learnMode }) => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [activeTab, setActiveTab] = useState('profil');
    
    const getElClass = (id) => (!learnMode ? '' : `annotated-element ${activeAnnotation === id ? 'highlighted' : ''}`);

    const tabs = [
      { id: 'profil', label: 'Profil' },
      { id: 'keamanan', label: 'Keamanan' },
      { id: 'notifikasi', label: 'Notifikasi' }
    ];

    return (
      <div style={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', backgroundColor: '#ffffff' }}>
        <div style={{ width: '400px', backgroundColor: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '12px', overflow: 'hidden' }}>
          
          {/* Tab List */}
          <div 
            className={getElClass('tab-list')} data-label="Tab List"
            onMouseMove={(e) => { e.stopPropagation(); learnMode && setActiveAnnotation('tab-list'); }}
            onMouseLeave={(e) => { e.stopPropagation(); learnMode && setActiveAnnotation(null); }}
            style={{ display: 'flex', borderBottom: '1px solid #e2e8f0', backgroundColor: '#f8fafc' }}
          >
            {tabs.map((tab) => (
              <button
                key={tab.id}
                className={activeTab === tab.id ? getElClass('active-tab') : ''} data-label="Active Tab"
                onClick={() => !learnMode && setActiveTab(tab.id)}
                onMouseMove={(e) => { e.stopPropagation(); learnMode && activeTab === tab.id && setActiveAnnotation('active-tab'); }}
                onMouseLeave={(e) => { e.stopPropagation(); learnMode && activeTab === tab.id && setActiveAnnotation(null); }}
                style={{
                  flex: 1, padding: '12px 16px', border: 'none', background: 'none', cursor: learnMode ? 'default' : 'pointer', fontWeight: '500',
                  color: activeTab === tab.id ? '#0ea5e9' : '#64748b',
                  borderBottom: activeTab === tab.id ? '2px solid #0ea5e9' : '2px solid transparent',
                  transition: 'all 0.2s'
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>
          
          {/* Tab Panel */}
          <div 
            className={getElClass('tab-panel')} data-label="Tab Panel"
            onMouseMove={(e) => { e.stopPropagation(); learnMode && setActiveAnnotation('tab-panel'); }}
            onMouseLeave={(e) => { e.stopPropagation(); learnMode && setActiveAnnotation(null); }}
            style={{ padding: '24px', minHeight: '120px' }}
          >
            {activeTab === 'profil' && <p style={{ color: '#334155', margin: 0 }}>Ini adalah panel konten untuk <strong>Profil</strong>. Atur foto dan bio Anda di sini.</p>}
            {activeTab === 'keamanan' && <p style={{ color: '#334155', margin: 0 }}>Ini adalah panel konten untuk <strong>Keamanan</strong>. Ubah password Anda secara berkala.</p>}
            {activeTab === 'notifikasi' && <p style={{ color: '#334155', margin: 0 }}>Ini adalah panel konten untuk <strong>Notifikasi</strong>. Kelola preferensi email Anda.</p>}
          </div>
          
        </div>
      </div>
    );
  };

  return (
    <LessonTemplate
      title="Tab Navigation"
      conceptContent={concept}
      summary="Tab membantu merapikan konten panjang tanpa membuat pengguna tersesat di halaman yang berbeda."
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

export default TabLesson;

