import os
import io

files = {}

files['src/components/DropdownLesson.jsx'] = '''import React, { useState } from 'react';
import LessonTemplate from './LessonTemplate';
import { ChevronDown, Check } from 'lucide-react';

const DropdownLesson = ({ onNext, onPrev, currentIndex, totalLessons, isLearnMode }) => {
  const annotations = [
    { id: 'trigger', title: 'Trigger Button', description: 'Tombol yang menampilkan status saat ini dan ikon chevron.' },
    { id: 'menu', title: 'Dropdown Menu', description: 'Kotak (container) yang melayang berisi daftar opsi.' },
    { id: 'option', title: 'Option Item', description: 'Satu baris pilihan yang bisa diklik oleh pengguna.' }
  ];

  const concept = (
    <p><strong>Dropdown</strong> sangat berguna untuk menghemat ruang layar ketika terdapat banyak opsi namun hanya satu yang bisa dipilih.</p>
  );

  const renderLiveComponent = ({ activeAnnotation, setActiveAnnotation, isLearnMode: learnMode }) => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [isOpen, setIsOpen] = useState(false);
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [selected, setSelected] = useState('Pilih opsi...');
    
    const getElClass = (id) => (!learnMode ? '' : \nnotated-element \\);

    return (
      <div style={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', backgroundColor: '#ffffff' }}>
        <div style={{ position: 'relative', width: '240px' }}>
          <button 
            className={getElClass('trigger')}
            onClick={() => !learnMode && setIsOpen(!isOpen)}
            onMouseEnter={() => learnMode && setActiveAnnotation('trigger')}
            onMouseLeave={() => learnMode && setActiveAnnotation(null)}
            style={{ width: '100%', padding: '12px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#ffffff', border: '1px solid #cbd5e1', borderRadius: '8px', cursor: learnMode ? 'default' : 'pointer', color: '#334155', fontWeight: '500' }}
          >
            <span>{selected}</span>
            <ChevronDown size={18} style={{ color: '#64748b' }} />
          </button>
          
          {(isOpen || activeAnnotation === 'menu' || activeAnnotation === 'option') && (
            <div 
              className={getElClass('menu')}
              onMouseEnter={() => learnMode && setActiveAnnotation('menu')}
              onMouseLeave={() => learnMode && setActiveAnnotation(null)}
              style={{ position: 'absolute', top: '100%', left: 0, width: '100%', marginTop: '8px', backgroundColor: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '8px', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)', zIndex: 10, overflow: 'hidden' }}
            >
              {['Desain UI/UX', 'Pengembangan Web', 'Manajemen Produk'].map((opt, i) => (
                <div 
                  key={opt}
                  className={i === 0 ? getElClass('option') : ''}
                  onClick={() => { if (!learnMode) { setSelected(opt); setIsOpen(false); } }}
                  onMouseEnter={() => learnMode && i === 0 && setActiveAnnotation('option')}
                  onMouseLeave={() => learnMode && i === 0 && setActiveAnnotation(null)}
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
'''

files['src/components/ModalLesson.jsx'] = '''import React, { useState } from 'react';
import LessonTemplate from './LessonTemplate';
import { X } from 'lucide-react';

const ModalLesson = ({ onNext, onPrev, currentIndex, totalLessons, isLearnMode }) => {
  const annotations = [
    { id: 'overlay', title: 'Overlay (Background)', description: 'Latar belakang gelap (semi-transparan) yang memblokir interaksi dengan halaman di bawahnya.' },
    { id: 'dialog', title: 'Dialog Box', description: 'Kotak utama tempat konten atau pesan ditampilkan.' },
    { id: 'close-btn', title: 'Close Button', description: 'Tombol untuk menutup dialog.' }
  ];

  const concept = (
    <p><strong>Modal (Dialog)</strong> digunakan untuk meminta perhatian penuh pengguna, biasanya untuk peringatan krusial atau formulir singkat.</p>
  );

  const renderLiveComponent = ({ activeAnnotation, setActiveAnnotation, isLearnMode: learnMode }) => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [isOpen, setIsOpen] = useState(false);
    
    const getElClass = (id) => (!learnMode ? '' : \nnotated-element \\);

    return (
      <div style={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', backgroundColor: '#ffffff' }}>
        
        {!isOpen && !learnMode && (
          <button 
            onClick={() => setIsOpen(true)}
            style={{ padding: '10px 20px', backgroundColor: '#0ea5e9', color: 'white', borderRadius: '8px', border: 'none', cursor: 'pointer', fontWeight: '600' }}
          >
            Buka Modal
          </button>
        )}

        {(isOpen || learnMode) && (
          <div style={{ position: learnMode ? 'relative' : 'absolute', top: 0, left: 0, width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100 }}>
            {/* Overlay */}
            <div 
              className={getElClass('overlay')}
              onMouseEnter={() => learnMode && setActiveAnnotation('overlay')}
              onMouseLeave={() => learnMode && setActiveAnnotation(null)}
              onClick={() => !learnMode && setIsOpen(false)}
              style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(15, 23, 42, 0.4)', backdropFilter: 'blur(2px)' }}
            ></div>
            
            {/* Dialog */}
            <div 
              className={getElClass('dialog')}
              onMouseEnter={() => learnMode && setActiveAnnotation('dialog')}
              onMouseLeave={() => learnMode && setActiveAnnotation(null)}
              style={{ position: 'relative', backgroundColor: '#ffffff', width: '320px', borderRadius: '12px', padding: '24px', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)', zIndex: 101 }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                <h3 style={{ margin: 0, color: '#0f172a', fontSize: '18px' }}>Hapus Data?</h3>
                <button 
                  className={getElClass('close-btn')}
                  onMouseEnter={() => learnMode && setActiveAnnotation('close-btn')}
                  onMouseLeave={() => learnMode && setActiveAnnotation(null)}
                  onClick={() => !learnMode && setIsOpen(false)}
                  style={{ background: 'none', border: 'none', cursor: learnMode ? 'default' : 'pointer', padding: '4px', color: '#64748b' }}
                >
                  <X size={20} />
                </button>
              </div>
              <p style={{ color: '#475569', fontSize: '14px', marginBottom: '24px', lineHeight: '1.5' }}>Tindakan ini tidak dapat dibatalkan. Data yang dihapus akan hilang selamanya.</p>
              
              <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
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
      summary="Gunakan modal secara hemat, hanya jika pengguna harus segera merespon sebelum bisa melanjutkan tugasnya."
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
'''

for k, v in files.items():
    with io.open(k, 'w', encoding='utf-8') as f:
        f.write(v)
print("done")
