import React, { useState } from 'react';
import LessonTemplate from './LessonTemplate';
import { AlignLeft, LayoutPanelLeft } from 'lucide-react';

const MainContentLesson = ({ onNext, onPrev, currentIndex, totalLessons, isLearnMode }) => {
  const annotations = [
    {
      id: 'mc-area',
      title: 'Area Utama',
      description: 'Ruang khusus untuk menampilkan informasi atau data yang paling penting dari halaman ini.'
    },
    {
      id: 'mc-spacing',
      title: 'Ruang Napas (Padding)',
      description: 'Konten tidak boleh menempel ke tepi; harus ada jarak aman agar mudah dibaca.'
    }
  ];

  const concept = (
    <p>
      Area fokus utama tempat audiens berinteraksi dengan informasi penting tanpa gangguan.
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
        
        <div style={{ display: 'flex', flex: 1, overflow: 'visible' }}>
          {/* Mock Sidebar */}
          <div style={{ width: '160px', backgroundColor: '#f8fafc', borderRight: '1px dashed #cbd5e1', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#94a3b8', fontWeight: 'bold', fontSize: '14px', letterSpacing: '2px', writingMode: 'vertical-rl', textOrientation: 'mixed' }}>SIDEBAR</div>
          
          {/* Main Content Area */}
          <div 
            className={getElClass('mc-spacing')}
            data-label="Padding Area"
            onMouseMove={(e) => { e.stopPropagation(); learnMode && setActiveAnnotation('mc-spacing'); }}
            onMouseLeave={(e) => { e.stopPropagation(); learnMode && setActiveAnnotation(null); }}
            style={{ 
              flex: 1, 
              padding: '24px', 
              overflowY: 'visible',
              display: 'flex',
              flexDirection: 'column'
            }}
          >
            <div 
              className={getElClass('mc-area')}
              data-label="Konten Utama"
              onMouseMove={(e) => { e.stopPropagation(); learnMode && setActiveAnnotation('mc-area'); }}
              onMouseLeave={(e) => { e.stopPropagation(); learnMode && setActiveAnnotation(null); }}
              style={{
                backgroundColor: '#ffffff',
                border: '1px solid #e2e8f0',
                borderRadius: '8px',
                padding: '24px',
                flex: 1,
                boxShadow: learnMode ? 'none' : '0 1px 3px rgba(0,0,0,0.05)'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
                <LayoutPanelLeft size={24} color="#0ea5e9" />
                <div style={{ width: '150px', height: '24px', backgroundColor: '#e0f2fe', borderRadius: '4px' }} />
              </div>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div style={{ width: '100%', height: '12px', backgroundColor: '#f1f5f9', borderRadius: '4px' }} />
                <div style={{ width: '100%', height: '12px', backgroundColor: '#f1f5f9', borderRadius: '4px' }} />
                <div style={{ width: '80%', height: '12px', backgroundColor: '#f1f5f9', borderRadius: '4px' }} />
                <div style={{ width: '90%', height: '12px', backgroundColor: '#f1f5f9', borderRadius: '4px', marginTop: '12px' }} />
                <div style={{ width: '60%', height: '12px', backgroundColor: '#f1f5f9', borderRadius: '4px' }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <LessonTemplate
      title="Area Konten Utama"
      summary="Panggung utama tempat semua informasi penting disajikan. Pastikan area ini mendapat sorotan terbesar."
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

export default MainContentLesson;
