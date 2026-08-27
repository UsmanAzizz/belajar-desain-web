import React, { useState } from 'react';
import LessonTemplate from './LessonTemplate';
import { X } from 'lucide-react';

const ModalLesson = ({ onNext, onPrev, currentIndex, totalLessons, isLearnMode }) => {
  const annotations = [
    { id: 'overlay', title: 'Overlay (Latar Belakang)', description: 'Latar gelap yang memblokir interaksi dengan elemen di belakangnya.' },
    { id: 'dialog', title: 'Dialog Box', description: 'Kotak utama yang menampung pesan atau formulir.' },
    { id: 'actions', title: 'Action Buttons', description: 'Tombol untuk mengonfirmasi atau membatalkan tindakan.' }
  ];

  const concept = (
    <p><strong>Modal (Dialog)</strong> digunakan untuk meminta perhatian penuh pengguna, biasanya untuk peringatan krusial atau tindakan yang tidak boleh diabaikan.</p>
  );

  const renderLiveComponent = ({ activeAnnotation, setActiveAnnotation, isLearnMode: learnMode }) => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [isOpen, setIsOpen] = useState(false);
    
    const getElClass = (id) => (!learnMode ? '' : `annotated-element ${activeAnnotation === id ? 'highlighted' : ''}`);

    return (
      <div style={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', backgroundColor: '#ffffff', position: 'relative' }}>
        
        {!isOpen && !learnMode && (
          <button 
            onClick={() => setIsOpen(true)}
            style={{ padding: '10px 20px', backgroundColor: '#0ea5e9', color: 'white', borderRadius: '8px', border: 'none', cursor: 'pointer', fontWeight: '600' }}
          >
            Tampilkan Modal
          </button>
        )}

        {(isOpen || learnMode) && (
          <div style={{ position: learnMode ? 'relative' : 'absolute', top: 0, left: 0, width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100, overflow: 'hidden' }}>
            {/* Overlay */}
            <div 
              className={getElClass('overlay')} data-label="Overlay"
              onMouseMove={(e) => { e.stopPropagation(); learnMode && setActiveAnnotation('overlay'); }}
              onMouseLeave={(e) => { e.stopPropagation(); learnMode && setActiveAnnotation(null); }}
              onClick={() => !learnMode && setIsOpen(false)}
              style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(15, 23, 42, 0.4)', backdropFilter: 'blur(2px)' }}
            ></div>
            
            {/* Dialog Box */}
            <div 
              className={getElClass('dialog')} data-label="Dialog Box"
              onMouseMove={(e) => { e.stopPropagation(); learnMode && setActiveAnnotation('dialog'); }}
              onMouseLeave={(e) => { e.stopPropagation(); learnMode && setActiveAnnotation(null); }}
              style={{ position: 'relative', backgroundColor: '#ffffff', width: '320px', borderRadius: '12px', padding: '24px', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)', zIndex: 101 }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                <h3 style={{ margin: 0, color: '#0f172a', fontSize: '18px' }}>Hapus Data?</h3>
                <button 
                  onClick={() => !learnMode && setIsOpen(false)}
                  style={{ background: 'none', border: 'none', cursor: learnMode ? 'default' : 'pointer', padding: '4px', color: '#64748b' }}
                >
                  <X size={20} />
                </button>
              </div>
              <p style={{ color: '#475569', fontSize: '14px', marginBottom: '24px', lineHeight: '1.5' }}>Tindakan ini tidak dapat dibatalkan. Data yang dihapus akan hilang selamanya.</p>
              
              {/* Action Buttons */}
              <div 
                className={getElClass('actions')} data-label="Action Buttons"
                onMouseMove={(e) => { e.stopPropagation(); learnMode && setActiveAnnotation('actions'); }}
                onMouseLeave={(e) => { e.stopPropagation(); learnMode && setActiveAnnotation(null); }}
                style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end', padding: learnMode ? '8px' : '0' }}
              >
                <button onClick={() => !learnMode && setIsOpen(false)} style={{ padding: '8px 16px', backgroundColor: '#f1f5f9', color: '#475569', border: 'none', borderRadius: '6px', fontWeight: '600', cursor: learnMode ? 'default' : 'pointer' }}>Batal</button>
                <button onClick={() => !learnMode && setIsOpen(false)} style={{ padding: '8px 16px', backgroundColor: '#ef4444', color: 'white', border: 'none', borderRadius: '6px', fontWeight: '600', cursor: learnMode ? 'default' : 'pointer' }}>Ya, Hapus</button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <LessonTemplate
      title="Modal / Dialog"
      conceptContent={concept}
      summary="Gunakan modal secara hati-hati agar tidak mengganggu alur kerja pengguna."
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

export default ModalLesson;

