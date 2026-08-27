import React, { useState } from 'react';
import LessonTemplate from './LessonTemplate';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const PaginationLesson = ({ onNext, onPrev, currentIndex, totalLessons, isLearnMode }) => {
  const annotations = [
    { id: 'prev-next', title: 'Navigasi', description: 'Tombol Sebelum/Selanjutnya untuk berpindah hal secara sekuensial.' },
    { id: 'page-numbers', title: 'Page Numbers', description: 'Tombol angka untuk melompat langsung ke halaman spesifik.' },
    { id: 'active-page', title: 'Active Page', description: 'Indikator visual untuk mengetahui di halaman mana pengguna berada.' }
  ];

  const concept = (
    <p><strong>Pagination</strong> memecah kumpulan data masif menjadi potongan-potongan kecil agar halaman dimuat lebih cepat.</p>
  );

  const renderLiveComponent = ({ activeAnnotation, setActiveAnnotation, isLearnMode: learnMode }) => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [currentPage, setCurrentPage] = useState(2);
    
    const getElClass = (id) => (!learnMode ? '' : `annotated-element ${activeAnnotation === id ? 'highlighted' : ''}`);

    const pages = [1, 2, 3, '...', 10];

    return (
      <div style={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', backgroundColor: '#ffffff' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          
          {/* Navigasi Prev */}
          <button 
            className={getElClass('prev-next')} data-label="Navigasi"
            onMouseMove={(e) => { e.stopPropagation(); learnMode && setActiveAnnotation('prev-next'); }}
            onMouseLeave={(e) => { e.stopPropagation(); learnMode && setActiveAnnotation(null); }}
            onClick={() => !learnMode && currentPage > 1 && setCurrentPage(currentPage - 1)}
            style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px', border: '1px solid #e2e8f0', backgroundColor: '#ffffff', borderRadius: '6px', color: '#64748b', cursor: learnMode ? 'default' : 'pointer' }}
          >
            <ChevronLeft size={16} />
          </button>

          {/* Numbers */}
          <div 
            className={getElClass('page-numbers')} data-label="Page Numbers"
            onMouseMove={(e) => { e.stopPropagation(); learnMode && setActiveAnnotation('page-numbers'); }}
            onMouseLeave={(e) => { e.stopPropagation(); learnMode && setActiveAnnotation(null); }}
            style={{ display: 'flex', gap: '4px' }}
          >
            {pages.map((p, i) => (
              <button
                key={i}
                className={currentPage === p ? getElClass('active-page') : ''} data-label="Active Page"
                onMouseMove={(e) => { e.stopPropagation(); learnMode && currentPage === p && setActiveAnnotation('active-page'); }}
                onMouseLeave={(e) => { e.stopPropagation(); learnMode && currentPage === p && setActiveAnnotation(null); }}
                onClick={() => !learnMode && typeof p === 'number' && setCurrentPage(p)}
                style={{
                  width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  border: currentPage === p ? '1px solid #0ea5e9' : '1px solid #e2e8f0',
                  backgroundColor: currentPage === p ? '#f0f9ff' : (typeof p === 'string' ? 'transparent' : '#ffffff'),
                  color: currentPage === p ? '#0ea5e9' : '#475569',
                  borderRadius: '6px', fontWeight: currentPage === p ? '600' : '400',
                  cursor: learnMode || typeof p === 'string' ? 'default' : 'pointer'
                }}
              >
                {p}
              </button>
            ))}
          </div>

          {/* Navigasi Next */}
          <button 
            className={getElClass('prev-next')} data-label="Navigasi"
            onMouseMove={(e) => { e.stopPropagation(); learnMode && setActiveAnnotation('prev-next'); }}
            onMouseLeave={(e) => { e.stopPropagation(); learnMode && setActiveAnnotation(null); }}
            onClick={() => !learnMode && currentPage < 10 && setCurrentPage(currentPage + 1)}
            style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px', border: '1px solid #e2e8f0', backgroundColor: '#ffffff', borderRadius: '6px', color: '#64748b', cursor: learnMode ? 'default' : 'pointer' }}
          >
            <ChevronRight size={16} />
          </button>

        </div>
      </div>
    );
  };

  return (
    <LessonTemplate
      title="Pagination"
      conceptContent={concept}
      summary="Navigasi halaman meminimalisir 'cognitive overload' dengan menampilkan sekumpulan kecil opsi atau data secara bertahap."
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

export default PaginationLesson;

