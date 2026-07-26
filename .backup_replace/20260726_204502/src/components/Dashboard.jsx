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
          <path d="M 130,85 C 180,85 180,85 216,85" fill="none" stroke="#94a3b8" strokeWidth="2" strokeDasharray="4 4" />
          <circle cx="216" cy="85" r="4" fill="#0ea5e9" />
          
          {/* L2: Breadcrumb */}
          <path d="M 130,165 C 180,165 240,125 340,125" fill="none" stroke="#94a3b8" strokeWidth="2" strokeDasharray="4 4" />
          <circle cx="340" cy="125" r="4" fill="#0ea5e9" />
          
          {/* L3: Sidebar */}
          <path d="M 130,245 C 180,245 180,133 260,133" fill="none" stroke="#94a3b8" strokeWidth="2" strokeDasharray="4 4" />
          <circle cx="260" cy="133" r="4" fill="#0ea5e9" />
          
          {/* L4: Footer */}
          <path d="M 130,325 C 180,325 240,360 480,360" fill="none" stroke="#94a3b8" strokeWidth="2" strokeDasharray="4 4" />
          <circle cx="480" cy="360" r="4" fill="#0ea5e9" />

          {/* R1: Dropdown */}
          <path d="M 770,85 C 720,85 720,85 675,85" fill="none" stroke="#94a3b8" strokeWidth="2" strokeDasharray="4 4" />
          <circle cx="675" cy="85" r="4" fill="#0ea5e9" />
          
          {/* R2: Card */}
          <path d="M 770,165 C 720,165 700,175 630,175" fill="none" stroke="#94a3b8" strokeWidth="2" strokeDasharray="4 4" />
          <circle cx="630" cy="175" r="4" fill="#0ea5e9" />
          
          {/* R3: TextField */}
          <path d="M 770,245 C 720,245 700,228 614,228" fill="none" stroke="#94a3b8" strokeWidth="2" strokeDasharray="4 4" />
          <circle cx="614" cy="228" r="4" fill="#0ea5e9" />
          
          {/* R4: Tombol */}
          <path d="M 770,325 C 720,325 700,279 614,279" fill="none" stroke="#94a3b8" strokeWidth="2" strokeDasharray="4 4" />
          <circle cx="614" cy="279" r="4" fill="#0ea5e9" />
        </svg>

        {/* --- KIRI --- */}
        <div style={{ position: 'absolute', left: '30px', top: '70px', padding: '6px 16px', backgroundColor: '#f0f9ff', color: '#0284c7', borderRadius: '8px', fontWeight: 'bold', border: '2px solid #bae6fd', zIndex: 4 }}>Navbar</div>
        <div style={{ position: 'absolute', left: '30px', top: '150px', padding: '6px 16px', backgroundColor: '#f0f9ff', color: '#0284c7', borderRadius: '8px', fontWeight: 'bold', border: '2px solid #bae6fd', zIndex: 4 }}>Breadcrumb</div>
        <div style={{ position: 'absolute', left: '30px', top: '230px', padding: '6px 16px', backgroundColor: '#f0f9ff', color: '#0284c7', borderRadius: '8px', fontWeight: 'bold', border: '2px solid #bae6fd', zIndex: 4 }}>Sidebar</div>
        <div style={{ position: 'absolute', left: '30px', top: '310px', padding: '6px 16px', backgroundColor: '#f0f9ff', color: '#0284c7', borderRadius: '8px', fontWeight: 'bold', border: '2px solid #bae6fd', zIndex: 4 }}>Footer</div>
        
        {/* --- KANAN --- */}
        <div style={{ position: 'absolute', right: '30px', top: '70px', padding: '6px 16px', backgroundColor: '#f0f9ff', color: '#0284c7', borderRadius: '8px', fontWeight: 'bold', border: '2px solid #bae6fd', zIndex: 4 }}>Dropdown</div>
        <div style={{ position: 'absolute', right: '30px', top: '150px', padding: '6px 16px', backgroundColor: '#f0f9ff', color: '#0284c7', borderRadius: '8px', fontWeight: 'bold', border: '2px solid #bae6fd', zIndex: 4 }}>Card</div>
        <div style={{ position: 'absolute', right: '30px', top: '230px', padding: '6px 16px', backgroundColor: '#f0f9ff', color: '#0284c7', borderRadius: '8px', fontWeight: 'bold', border: '2px solid #bae6fd', zIndex: 4 }}>Text Field</div>
        <div style={{ position: 'absolute', right: '30px', top: '310px', padding: '6px 16px', backgroundColor: '#f0f9ff', color: '#0284c7', borderRadius: '8px', fontWeight: 'bold', border: '2px solid #bae6fd', zIndex: 4 }}>Tombol</div>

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
              <div style={{ width: '32px', height: '8px', backgroundColor: '#e2e8f0', borderRadius: '4px' }}></div> {/* Dropdown target */}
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
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '6px' }}>
                <div style={{ width: '14px', height: '14px', backgroundColor: '#cbd5e1', borderRadius: '4px' }}></div>
                <div style={{ width: '42px', height: '8px', backgroundColor: '#e2e8f0', borderRadius: '4px' }}></div>
              </div>
            </div>

            {/* Mock Content area (Padding 20) */}
            <div style={{ flex: 1, padding: '20px', display: 'flex', flexDirection: 'column', position: 'relative' }}>
              
              {/* Breadcrumb Target Y=125 */}
              <div style={{ display: 'flex', gap: '8px', marginBottom: '12px' }}>
                <div style={{ width: '24px', height: '8px', backgroundColor: '#cbd5e1', borderRadius: '4px' }}></div>
                <div style={{ width: '40px', height: '8px', backgroundColor: '#cbd5e1', borderRadius: '4px' }}></div>
              </div>

              {/* Mock Card */}
              <div style={{ width: '100%', maxWidth: '240px', backgroundColor: '#ffffff', border: '2px solid #e2e8f0', borderRadius: '12px', padding: '16px', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)', alignSelf: 'center' }}>
                {/* Card Title */}
                <div style={{ width: '100px', height: '12px', backgroundColor: '#cbd5e1', borderRadius: '6px', marginBottom: '20px' }}></div>
                
                {/* Mock TextField Target Y=228 */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginBottom: '16px' }}>
                  <div style={{ width: '60px', height: '8px', backgroundColor: '#e2e8f0', borderRadius: '4px' }}></div>
                  <div style={{ height: '32px', border: '2px solid #e2e8f0', borderRadius: '6px', backgroundColor: '#f8fafc', padding: '0 10px', display: 'flex', alignItems: 'center' }}>
                    <div style={{ width: '80px', height: '6px', backgroundColor: '#cbd5e1', borderRadius: '3px', opacity: 0.5 }}></div>
                  </div>
                </div>

                {/* Mock Button Target Y=279 */}
                <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                  <div style={{ backgroundColor: '#0ea5e9', padding: '8px 16px', borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <div style={{ width: '50px', height: '8px', backgroundColor: '#ffffff', borderRadius: '4px' }}></div>
                  </div>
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
