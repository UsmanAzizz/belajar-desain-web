import React, { useState } from 'react';
import LessonTemplate from './LessonTemplate';
import { CheckCircle2, X } from 'lucide-react';

const ToastLesson = ({ onNext, onPrev, currentIndex, totalLessons, isLearnMode }) => {
  const annotations = [
    { id: 'container', title: 'Toast Container', description: 'Kotak mengambang kecil di sudut layar.' },
    { id: 'auto-dismiss', title: 'Auto Dismiss', description: 'Toast biasanya menghilang sendiri setelah beberapa detik (tanpa interaksi).' }
  ];

  const concept = (
    <p><strong>Toast (Notifikasi)</strong> memberikan umpan balik (feedback) atas aksi yang baru saja dilakukan pengguna tanpa mendistraksi mereka.</p>
  );

  const renderLiveComponent = ({ activeAnnotation, setActiveAnnotation, isLearnMode: learnMode }) => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [isVisible, setIsVisible] = useState(false);
    
    const getElClass = (id) => (!learnMode ? '' : `annotated-element ${activeAnnotation === id ? 'highlighted' : ''}`);

    const showToast = () => {
      if(learnMode) return;
      setIsVisible(true);
      setTimeout(() => setIsVisible(false), 3000);
    };

    return (
      <div style={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', backgroundColor: '#ffffff', position: 'relative' }}>
        
        <button 
          onClick={showToast}
          style={{ padding: '10px 20px', backgroundColor: '#0ea5e9', color: 'white', borderRadius: '8px', border: 'none', cursor: learnMode ? 'default' : 'pointer', fontWeight: '600' }}
        >
          Simpan Profil
        </button>

        {(isVisible || learnMode) && (
          <div 
            className={getElClass('container')} data-label="Toast Container"
            onMouseMove={(e) => { e.stopPropagation(); learnMode && setActiveAnnotation('container'); }}
            onMouseLeave={(e) => { e.stopPropagation(); learnMode && setActiveAnnotation(null); }}
            style={{ 
              position: 'absolute', bottom: '24px', right: '24px', 
              display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px', 
              backgroundColor: '#334155', color: '#ffffff', borderRadius: '8px', 
              boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)', zIndex: 100 
            }}
          >
            <CheckCircle2 size={18} style={{ color: '#4ade80' }} />
            <div style={{ flex: 1, fontSize: '14px' }}>
              Profil berhasil disimpan
            </div>
            {learnMode && (
              <div 
                className={getElClass('auto-dismiss')} data-label="Auto Dismiss"
                onMouseMove={(e) => { e.stopPropagation(); setActiveAnnotation('auto-dismiss'); }}
                onMouseLeave={(e) => { e.stopPropagation(); setActiveAnnotation(null); }}
                style={{ fontSize: '11px', color: '#94a3b8', fontStyle: 'italic', marginLeft: '8px' }}
              >
                (Hilang dlm 3d)
              </div>
            )}
          </div>
        )}
      </div>
    );
  };

  return (
    <LessonTemplate
      title="Toast / Notifikasi"
      conceptContent={concept}
      summary="Toast ibarat tepukan ringan di pundak pengguna: memberitahu sesuatu sudah selesai tanpa perlu dijawab."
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

export default ToastLesson;

