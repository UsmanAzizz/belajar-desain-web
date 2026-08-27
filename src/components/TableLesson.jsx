import React from 'react';
import LessonTemplate from './LessonTemplate';

const TableLesson = ({ onNext, onPrev, currentIndex, totalLessons, isLearnMode }) => {
  const annotations = [
    { id: 'header', title: 'Table Header', description: 'Baris atas yang mendeskripsikan tipe data di masing-masing kolom.' },
    { id: 'row', title: 'Data Row', description: 'Satu baris horizontal yang merepresentasikan satu entitas data.' },
    { id: 'cell', title: 'Data Cell', description: 'Titik temu antara baris dan kolom yang berisi nilai tunggal.' }
  ];

  const concept = (
    <p><strong>Table (Tabel)</strong> adalah cara paling efisien untuk membandingkan data dengan banyak atribut secara visual.</p>
  );

  const renderLiveComponent = ({ activeAnnotation, setActiveAnnotation, isLearnMode: learnMode }) => {
    const getElClass = (id) => (!learnMode ? '' : `annotated-element ${activeAnnotation === id ? 'highlighted' : ''}`);

    const data = [
      { id: 1, nama: 'Andi', divisi: 'Engineering', status: 'Aktif' },
      { id: 2, nama: 'Budi', divisi: 'Marketing', status: 'Cuti' },
      { id: 3, nama: 'Citra', divisi: 'Design', status: 'Aktif' }
    ];

    return (
      <div style={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', backgroundColor: '#ffffff' }}>
        <div style={{ width: '450px', backgroundColor: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '8px', overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead 
              className={getElClass('header')} data-label="Table Header"
              onMouseMove={(e) => { e.stopPropagation(); learnMode && setActiveAnnotation('header'); }}
              onMouseLeave={(e) => { e.stopPropagation(); learnMode && setActiveAnnotation(null); }}
              style={{ backgroundColor: '#f8fafc', borderBottom: '1px solid #e2e8f0' }}
            >
              <tr>
                <th style={{ padding: '12px 16px', color: '#475569', fontWeight: '600', fontSize: '14px' }}>Nama</th>
                <th style={{ padding: '12px 16px', color: '#475569', fontWeight: '600', fontSize: '14px' }}>Divisi</th>
                <th style={{ padding: '12px 16px', color: '#475569', fontWeight: '600', fontSize: '14px' }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {data.map((row, i) => (
                <tr 
                  key={row.id}
                  className={i === 0 ? getElClass('row') : ''} data-label="Data Row"
                  onMouseMove={(e) => { e.stopPropagation(); learnMode && i === 0 && setActiveAnnotation('row'); }}
                  onMouseLeave={(e) => { e.stopPropagation(); learnMode && i === 0 && setActiveAnnotation(null); }}
                  style={{ borderBottom: i !== data.length - 1 ? '1px solid #e2e8f0' : 'none' }}
                >
                  <td 
                    className={i === 0 ? getElClass('cell') : ''} data-label="Data Cell"
                    onMouseMove={(e) => { e.stopPropagation(); learnMode && i === 0 && setActiveAnnotation('cell'); }}
                    onMouseLeave={(e) => { e.stopPropagation(); learnMode && i === 0 && setActiveAnnotation(null); }}
                    style={{ padding: '12px 16px', color: '#334155', fontSize: '14px' }}
                  >
                    {row.nama}
                  </td>
                  <td style={{ padding: '12px 16px', color: '#334155', fontSize: '14px' }}>{row.divisi}</td>
                  <td style={{ padding: '12px 16px', fontSize: '14px' }}>
                    <span style={{ 
                      padding: '4px 8px', borderRadius: '9999px', fontSize: '12px', fontWeight: '500',
                      backgroundColor: row.status === 'Aktif' ? '#dcfce3' : '#fef3c7',
                      color: row.status === 'Aktif' ? '#166534' : '#92400e'
                    }}>
                      {row.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  return (
    <LessonTemplate
      title="Tabel (Table)"
      conceptContent={concept}
      summary="Pastikan header tabel selalu terlihat dan sel data rata kiri (teks) atau rata kanan (angka)."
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

export default TableLesson;

