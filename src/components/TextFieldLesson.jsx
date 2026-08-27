import React, { useState } from 'react';
import LessonTemplate from './LessonTemplate';

const TextFieldLesson = ({ onNext, onPrev, currentIndex, totalLessons, isLearnMode }) => {
  const annotations = [
    {
      id: 'tf-label',
      title: 'Label Text',
      description: 'Memberi tahu pasti apa yang harus diketikkan (misal: "Email").'
    },
    {
      id: 'tf-placeholder',
      title: 'Placeholder',
      description: 'Teks contoh samar yang akan menghilang otomatis saat pengguna mengetik.'
    },
    {
      id: 'tf-border',
      title: 'Focus State',
      description: 'Garis batas menebal/menyala agar pengguna sadar kotak sedang aktif.'
    }
  ];

  const concept = (
    <p>
      <strong>Input Teks (Text Field)</strong> adalah gerbang utama bagi pengguna memasukkan data mereka ke dalam aplikasimu.
    </p>
  );

  const renderLiveComponent = ({ activeAnnotation, setActiveAnnotation, isLearnMode: learnMode }) => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [isFocused, setIsFocused] = useState(false);
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [val, setVal] = useState('');

    const getElClass = (id) => {
      if (!learnMode) return '';
      return `annotated-element ${activeAnnotation === id ? 'highlighted' : ''}`;
    };

    return (
      <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#ffffff' }}>
        
        <div style={{ width: '320px', display: 'flex', flexDirection: 'column', gap: '8px', marginTop: learnMode ? '40px' : '0' }}>
          
          <label 
            className={getElClass('tf-label')}
            data-label="Label"
            onMouseMove={(e) => { e.stopPropagation(); learnMode && setActiveAnnotation('tf-label'); }}
            onMouseLeave={(e) => { e.stopPropagation(); learnMode && setActiveAnnotation(null); }}
            style={{ fontSize: '0.9rem', fontWeight: '600', color: '#334155' }}
          >
            Alamat Email
          </label>

          <div 
            className={getElClass('tf-border')}
            data-label="Border Aktif (Focus)"
            onMouseMove={(e) => { e.stopPropagation(); learnMode && setActiveAnnotation('tf-border'); }}
            onMouseLeave={(e) => { e.stopPropagation(); learnMode && setActiveAnnotation(null); }}
            style={{ 
              display: 'flex', alignItems: 'center',
              border: (activeAnnotation === 'tf-border' || (isFocused && !learnMode)) ? '1px solid #0ea5e9' : '1px solid #cbd5e1',
              borderRadius: '8px', padding: '12px', transition: 'all 0.2s',
              boxShadow: (activeAnnotation === 'tf-border' || (isFocused && !learnMode)) ? '0 0 0 4px rgba(14, 165, 233, 0.1)' : 'none',
              backgroundColor: '#f8fafc'
            }}
          >
            <input 
              type="text" 
              className={getElClass('tf-placeholder')}
              data-label="Placeholder"
              onMouseMove={(e) => { e.stopPropagation(); learnMode && setActiveAnnotation('tf-placeholder'); }}
              onMouseLeave={(e) => { e.stopPropagation(); learnMode && setActiveAnnotation(null); }}
              onFocus={() => !learnMode && setIsFocused(true)}
              onBlur={() => !learnMode && setIsFocused(false)}
              value={val}
              onChange={(e) => setVal(e.target.value)}
              placeholder="contoh@gmail.com" 
              style={{
                border: 'none', background: 'transparent', outline: 'none', width: '100%',
                fontSize: '0.95rem', color: '#0f172a'
              }}
              readOnly={learnMode}
            />
          </div>
          
        </div>
      </div>
    );
  };

  return (
    <LessonTemplate
      title="Input Teks (Text Field)"
      conceptContent={concept}
      summary="Kenapa penting: Tanpa input jelas, pengguna tidak sadar di mana harus mengetik."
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

export default TextFieldLesson;
