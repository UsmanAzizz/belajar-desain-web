import React, { useState } from 'react';
import LessonTemplate from './LessonTemplate';
import { ChevronDown, Check } from 'lucide-react';

const DropdownLesson = ({ onNext, onPrev, currentIndex, totalLessons, isLearnMode }) => {
  const annotations = [
    { id: 'trigger', title: 'Trigger Button', description: 'Tombol yang menampilkan status saat ini dan ikon chevron.' },
    { id: 'menu', title: 'Dropdown Menu', description: 'Kotak melayang berisi daftar opsi.' },
    { id: 'option', title: 'Option Item', description: 'Satu baris pilihan yang bisa diklik.' }
  ];

  const concept = (
    <p><strong>Dropdown</strong> sangat berguna untuk menghemat ruang layar ketika terdapat banyak opsi namun hanya satu yang bisa dipilih pada satu waktu.</p>
  );

  const renderLiveComponent = ({ activeAnnotation, setActiveAnnotation, isLearnMode: learnMode }) => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [isOpen, setIsOpen] = useState(false);
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [selected, setSelected] = useState('Pilih opsi...');
    
    const getElClass = (id) => (!learnMode ? '' : `annotated-element ${activeAnnotation === id ? 'highlighted' : ''}`);

    return (
      <div style={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', backgroundColor: '#ffffff' }}>
        <div style={{ position: 'relative', width: '240px' }}>
          <button 
            className={getElClass('trigger')} data-label="Trigger Button"
            onClick={() => !learnMode && setIsOpen(!isOpen)}
            onMouseMove={(e) => { e.stopPropagation(); learnMode && setActiveAnnotation('trigger'); }}
            onMouseLeave={(e) => { e.stopPropagation(); learnMode && setActiveAnnotation(null); }}
            style={{ width: '100%', padding: '12px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#ffffff', border: '1px solid #cbd5e1', borderRadius: '8px', cursor: learnMode ? 'default' : 'pointer', color: '#334155', fontWeight: '500' }}
          >
            <span>{selected}</span>
            <ChevronDown size={18} style={{ color: '#64748b' }} />
          </button>
          
          {(isOpen || activeAnnotation === 'menu' || activeAnnotation === 'option') && (
            <div 
              className={getElClass('menu')} data-label="Dropdown Menu"
              onMouseMove={(e) => { e.stopPropagation(); learnMode && setActiveAnnotation('menu'); }}
              onMouseLeave={(e) => { e.stopPropagation(); learnMode && setActiveAnnotation(null); }}
              style={{ position: 'absolute', top: '100%', left: 0, width: '100%', marginTop: '8px', backgroundColor: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '8px', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)', zIndex: 10, overflow: 'hidden' }}
            >
              {['Desain UI/UX', 'Pengembangan Web', 'Manajemen Produk'].map((opt, i) => (
                <div 
                  key={opt}
                  className={i === 0 ? getElClass('option') : ''} data-label="Option Item"
                  onClick={() => { if (!learnMode) { setSelected(opt); setIsOpen(false); } }}
                  onMouseMove={(e) => { e.stopPropagation(); learnMode && i === 0 && setActiveAnnotation('option'); }}
                  onMouseLeave={(e) => { e.stopPropagation(); learnMode && i === 0 && setActiveAnnotation(null); }}
                  style={{ padding: '12px 16px', cursor: learnMode ? 'default' : 'pointer', borderBottom: i < 2 ? '1px solid #f1f5f9' : 'none', display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: selected === opt && !learnMode ? '#f0f9ff' : 'transparent', color: '#334155', transition: 'background 0.2s' }}
                >
                  {opt}
                  {selected === opt && <Check size={16} color="#0ea5e9" />}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <LessonTemplate
      title="Dropdown / Select"
      conceptContent={concept}
      summary="Pilihan tersembunyi membantu menjaga antarmuka tetap bersih tanpa menghilangkan opsi dari pengguna."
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

export default DropdownLesson;

