import React from 'react';
import LessonTemplate from './LessonTemplate';
import { Wrench } from 'lucide-react';

const PlaceholderLesson = ({ isLearnMode, title }) => {
  return (
    <LessonTemplate
      title={title}
      isLearnMode={isLearnMode}
      summary={`Materi "${title}" saat ini sedang dalam tahap penyusunan.`}
      conceptContent={
        <div style={{ textAlign: 'center', padding: '40px 20px', color: '#64748b' }}>
          <Wrench size={48} style={{ marginBottom: '16px', opacity: 0.5 }} />
          <h3>Sedang Dibangun</h3>
          <p>Materi pembelajaran dan interaktif untuk modul ini akan segera tersedia.</p>
          {title === 'Alert (Banner)' && <p style={{marginTop: '12px', fontSize: '0.85rem', color: '#0ea5e9'}}>Catatan: Membahas Alert (persisten) yang menempel pada layout.</p>}
          {title === 'Toast / Notifikasi' && <p style={{marginTop: '12px', fontSize: '0.85rem', color: '#0ea5e9'}}>Catatan: Membahas Toast (transient) yang muncul sementara.</p>}
        </div>
      }
      interactivePreview={
        <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#f8fafc', color: '#94a3b8' }}>
          <p>Simulasi belum tersedia.</p>
        </div>
      }
    />
  );
};

export default PlaceholderLesson;
