import React, { useState } from 'react';
import LessonTemplate from './LessonTemplate';
import { AlertCircle, X } from 'lucide-react';

const AlertBannerLesson = ({ onNext, onPrev, currentIndex, totalLessons, isLearnMode }) => {
  const annotations = [
    { id: 'icon', title: 'Status Icon', description: 'Ikon visual (Peringatan, Sukses, Info) untuk pengenalan cepat.' },
    { id: 'message', title: 'Alert Message', description: 'Pesan utama yang harus dibaca oleh pengguna.' },
    { id: 'dismiss', title: 'Dismiss Button', description: 'Tombol untuk menutup alert agar layar tidak terlalu penuh.' }
  ];

  const concept = (
    <p><strong>Alert (Banner)</strong> menampilkan informasi sistem terpenting tanpa memblokir layar layaknya sebuah Modal.</p>
  );

  const renderLiveComponent = ({ activeAnnotation, setActiveAnnotation, isLearnMode: learnMode }) => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [isVisible, setIsVisible] = useState(true);
    
    const getElClass = (id) => (!learnMode ? '' : `annotated-element ${activeAnnotation === id ? 'highlighted' : ''}`);

    return (
      <div style={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', backgroundColor: '#ffffff', padding: '0 20px' }}>
        
        {!isVisible && !learnMode && (
          <button onClick={() => setIsVisible(true)} style={{ padding: '8px 16px', backgroundColor: '#f1f5f9', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>Munculkan Kembali Alert</button>
        )}

        {(isVisible || learnMode) && (
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', padding: '16px', backgroundColor: '#fef2f2', border: '1px solid #fecaca', borderRadius: '8px', width: '100%', maxWidth: '400px' }}>
            
            <div 
              className={getElClass('icon')} data-label="Status Icon"
              onMouseMove={(e) => { e.stopPropagation(); learnMode && setActiveAnnotation('icon'); }}
              onMouseLeave={(e) => { e.stopPropagation(); learnMode && setActiveAnnotation(null); }}
              style={{ color: '#ef4444', marginTop: '2px' }}
            >
              <AlertCircle size={20} />
            </div>
            
            <div 
              className={getElClass('message')} data-label="Alert Message"
              onMouseMove={(e) => { e.stopPropagation(); learnMode && setActiveAnnotation('message'); }}
              onMouseLeave={(e) => { e.stopPropagation(); learnMode && setActiveAnnotation(null); }}
              style={{ flex: 1 }}
            >
              <h4 style={{ margin: '0 0 4px 0', color: '#991b1b', fontSize: '14px', fontWeight: '600' }}>Pembayaran Gagal</h4>
              <p style={{ margin: 0, color: '#b91c1c', fontSize: '13px' }}>Kartu kredit Anda telah kadaluarsa. Harap perbarui metode pembayaran.</p>
            </div>
            
            <button 
              className={getElClass('dismiss')} data-label="Dismiss Button"
              onMouseMove={(e) => { e.stopPropagation(); learnMode && setActiveAnnotation('dismiss'); }}
              onMouseLeave={(e) => { e.stopPropagation(); learnMode && setActiveAnnotation(null); }}
              onClick={() => !learnMode && setIsVisible(false)}
              style={{ background: 'none', border: 'none', color: '#ef4444', cursor: learnMode ? 'default' : 'pointer', padding: '4px' }}
            >
              <X size={16} />
            </button>
            
          </div>
        )}
      </div>
    );
  };

  return (
    <LessonTemplate
      title="Alert (Banner)"
      conceptContent={concept}
      summary="Pastikan warna Alert sesuai dengan konteksnya (Merah=Bahaya, Kuning=Peringatan, Hijau=Sukses)."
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

export default AlertBannerLesson;

