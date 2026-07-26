import React from 'react';
import { BookOpen, ArrowRight, Navigation, Layout, MousePointerClick, Type, Square, CheckCircle2, GraduationCap, Home, Users, Settings } from 'lucide-react';
import './Dashboard.css';

const Dashboard = ({ onSelect, visitedLessons }) => {
  return (
    <div className="dashboard-container" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: 'calc(100vh - 100px)' }}>
      {/* Infografis Diorama UI */}
      <div style={{
        position: 'relative',
        width: '900px',
        height: '450px',
        overflow: 'hidden'
      }}>
        
                        {/* SVG Garis Penghubung (Z-Index 3 agar melintas DI ATAS miniatur) */}
        <svg width="100%" height="100%" style={{ position: 'absolute', top: 0, left: 0, pointerEvents: 'none', zIndex: 3 }}>
          {/* L1: Navbar */}
          <path d="M 130,85 L 216,85" fill="none" stroke="#94a3b8" strokeWidth="2" strokeDasharray="4 4" />
          <circle cx="216" cy="85" r="4" fill="#0ea5e9" />
          
          {/* L2: Breadcrumb */}
          <path d="M 130,165 L 162,165 Q 170,165 170,157 L 170,133 Q 170,125 178,125 L 340,125" fill="none" stroke="#94a3b8" strokeWidth="2" strokeDasharray="4 4" />
          <circle cx="340" cy="125" r="4" fill="#0ea5e9" />
          
          {/* L3: Sidebar */}
          <path d="M 130,245 L 142,245 Q 150,245 150,237 L 150,141 Q 150,133 158,133 L 260,133" fill="none" stroke="#94a3b8" strokeWidth="2" strokeDasharray="4 4" />
          <circle cx="260" cy="133" r="4" fill="#0ea5e9" />
          
          {/* L4: Footer */}
          <path d="M 130,325 L 182,325 Q 190,325 190,333 L 190,352 Q 190,360 198,360 L 480,360" fill="none" stroke="#94a3b8" strokeWidth="2" strokeDasharray="4 4" />
          <circle cx="480" cy="360" r="4" fill="#0ea5e9" />

          {/* R1: Konten Utama */}
          <path d="M 770,85 L 758,85 Q 750,85 750,93 L 750,107 Q 750,115 742,115 L 675,115" fill="none" stroke="#94a3b8" strokeWidth="2" strokeDasharray="4 4" />
          <circle cx="675" cy="115" r="4" fill="#0ea5e9" />
          
          {/* R2: Container */}
          <path d="M 770,165 L 738,165 Q 730,165 730,173 L 730,187 Q 730,195 722,195 L 630,195" fill="none" stroke="#94a3b8" strokeWidth="2" strokeDasharray="4 4" />
          <circle cx="630" cy="195" r="4" fill="#0ea5e9" />
          
          {/* R3: Grid & Kolom */}
          <path d="M 770,245 L 718,245 Q 710,245 710,253 L 710,257 Q 710,265 702,265 L 610,265" fill="none" stroke="#94a3b8" strokeWidth="2" strokeDasharray="4 4" />
          <circle cx="610" cy="265" r="4" fill="#0ea5e9" />
        </svg>


        {/* --- KIRI --- */}
        <div style={{ position: 'absolute', left: '30px', top: '70px', padding: '6px 16px', backgroundColor: '#f0f9ff', color: '#0284c7', borderRadius: '8px', fontWeight: 'bold', border: '2px solid #bae6fd', zIndex: 4 }}>Navbar</div>
        <div style={{ position: 'absolute', left: '30px', top: '150px', padding: '6px 16px', backgroundColor: '#f0f9ff', color: '#0284c7', borderRadius: '8px', fontWeight: 'bold', border: '2px solid #bae6fd', zIndex: 4 }}>Breadcrumb</div>
        <div style={{ position: 'absolute', left: '30px', top: '230px', padding: '6px 16px', backgroundColor: '#f0f9ff', color: '#0284c7', borderRadius: '8px', fontWeight: 'bold', border: '2px solid #bae6fd', zIndex: 4 }}>Sidebar</div>
        <div style={{ position: 'absolute', left: '30px', top: '310px', padding: '6px 16px', backgroundColor: '#f0f9ff', color: '#0284c7', borderRadius: '8px', fontWeight: 'bold', border: '2px solid #bae6fd', zIndex: 4 }}>Footer</div>
        
        {/* --- KANAN --- */}
        <div style={{ position: 'absolute', right: '30px', top: '70px', padding: '6px 16px', backgroundColor: '#f0f9ff', color: '#0284c7', borderRadius: '8px', fontWeight: 'bold', border: '2px solid #bae6fd', zIndex: 4 }}>Konten Utama</div>
        <div style={{ position: 'absolute', right: '30px', top: '150px', padding: '6px 16px', backgroundColor: '#f0f9ff', color: '#0284c7', borderRadius: '8px', fontWeight: 'bold', border: '2px solid #bae6fd', zIndex: 4 }}>Container</div>
        <div style={{ position: 'absolute', right: '30px', top: '230px', padding: '6px 16px', backgroundColor: '#f0f9ff', color: '#0284c7', borderRadius: '8px', fontWeight: 'bold', border: '2px solid #bae6fd', zIndex: 4 }}>Grid & Kolom</div>

        {/* Miniatur UI (Centered) */}
        <div style={{
          position: 'absolute',
          left: '200px',
          top: '65px',
          width: '500px',
          height: '320px',
          border: '2px solid #e2e8f0',
          borderRadius: '12px',
          overflow: 'hidden',
          backgroundColor: '#f8fafc',
          boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)',
          pointerEvents: 'none',
          userSelect: 'none',
          zIndex: 2
        }}>
          {/* Mock Navbar (Height 40, top=65) */}
          <div style={{ height: '40px', backgroundColor: '#ffffff', borderBottom: '2px solid #e2e8f0', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div style={{ width: '20px', height: '20px', backgroundColor: '#0ea5e9', borderRadius: '6px' }}></div>
              <div style={{ width: '60px', height: '12px', backgroundColor: '#bae6fd', borderRadius: '6px' }}></div>
            </div>
            <div style={{ display: 'flex', gap: '12px' }}>
              <div style={{ width: '36px', height: '8px', backgroundColor: '#e0f2fe', borderRadius: '4px' }}></div>
              <div style={{ width: '28px', height: '8px', backgroundColor: '#f1f5f9', borderRadius: '4px' }}></div>
              <div style={{ width: '32px', height: '8px', backgroundColor: '#f1f5f9', borderRadius: '4px' }}></div> 
            </div>
          </div>

          {/* Mock Body */}
          <div style={{ display: 'flex', height: '280px' }}>
            {/* Mock Sidebar (Width 120, top=105) */}
            <div style={{ width: '120px', backgroundColor: '#ffffff', borderRight: '2px solid #e2e8f0', padding: '12px 8px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div style={{ width: '40px', height: '6px', backgroundColor: '#e2e8f0', borderRadius: '3px', marginBottom: '4px', marginLeft: '4px' }}></div>
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '6px', backgroundColor: '#f0f9ff', borderRadius: '6px' }}>
                <div style={{ width: '14px', height: '14px', backgroundColor: '#38bdf8', borderRadius: '4px' }}></div> {/* Sidebar target Y=133 */}
                <div style={{ width: '40px', height: '8px', backgroundColor: '#7dd3fc', borderRadius: '4px' }}></div>
              </div>
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '6px' }}>
                <div style={{ width: '14px', height: '14px', backgroundColor: '#cbd5e1', borderRadius: '4px' }}></div>
                <div style={{ width: '48px', height: '8px', backgroundColor: '#e2e8f0', borderRadius: '4px' }}></div>
              </div>
            </div>

            {/* Mock Content area (Konten Utama) Target Y=115 */}
            <div style={{ flex: 1, padding: '20px', display: 'flex', flexDirection: 'column', position: 'relative' }}>
              
              {/* Breadcrumb Target Y=125 */}
              <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
                <div style={{ width: '24px', height: '8px', backgroundColor: '#cbd5e1', borderRadius: '4px' }}></div>
                <div style={{ width: '40px', height: '8px', backgroundColor: '#cbd5e1', borderRadius: '4px' }}></div>
              </div>

              {/* Mock Container Target Y=195 */}
              <div style={{ flex: 1, backgroundColor: '#ffffff', border: '2px dashed #cbd5e1', borderRadius: '12px', padding: '16px', display: 'flex', flexDirection: 'column', marginBottom: '32px' }}>
                <div style={{ width: '100px', height: '8px', backgroundColor: '#e2e8f0', borderRadius: '4px', marginBottom: '8px' }}></div>
                <div style={{ width: '60px', height: '8px', backgroundColor: '#e2e8f0', borderRadius: '4px', marginBottom: '16px' }}></div>
                
                {/* Mock Grid Target Y=265 */}
                <div style={{ display: 'flex', gap: '12px', marginTop: 'auto', marginBottom: 'auto' }}>
                  <div style={{ flex: 1, height: '50px', backgroundColor: '#f8fafc', border: '2px solid #e2e8f0', borderRadius: '8px' }}></div>
                  <div style={{ flex: 1, height: '50px', backgroundColor: '#f8fafc', border: '2px solid #e2e8f0', borderRadius: '8px' }}></div>
                  <div style={{ flex: 1, height: '50px', backgroundColor: '#f8fafc', border: '2px solid #e2e8f0', borderRadius: '8px' }}></div>
                </div>
              </div>

              {/* Mock Footer Target Y=360 */}
              <div style={{ position: 'absolute', bottom: '20px', left: 0, right: 0, display: 'flex', justifyContent: 'center' }}>
                <div style={{ width: '120px', height: '6px', backgroundColor: '#cbd5e1', borderRadius: '3px' }}></div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;

