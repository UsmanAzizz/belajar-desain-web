import React, { useState } from 'react';
import { 
  Home, Navigation, Layout, FileText, ArrowDownSquare, Box, Columns, MoreHorizontal,
  MousePointerClick, Type, CreditCard, List, Maximize, Bell, Folder,
  Table, MessageCircle, AlertTriangle, Mouse, Smartphone, Maximize2, ChevronDown 
} from 'lucide-react';
import './Sidebar.css';

const courseModules = [
  {
    id: 'layouting',
    title: 'Fondasi Layouting',
    lessons: [
      { id: 'intro', title: 'Pengenalan UI', icon: <Home size={18} /> },
      { id: 'navbar', title: 'Navbar (Navigasi)', icon: <Navigation size={18} /> },
      { id: 'sidebar', title: 'Sidebar', icon: <Layout size={18} /> },
      { id: 'maincontent', title: 'Konten Utama', icon: <FileText size={18} /> },
      { id: 'footer', title: 'Footer (Penutup)', icon: <ArrowDownSquare size={18} /> },
      { id: 'container', title: 'Container / Wrapper', icon: <Box size={18} /> },
      { id: 'grid', title: 'Grid & Kolom', icon: <Columns size={18} /> },
      { id: 'breadcrumb', title: 'Breadcrumb', icon: <MoreHorizontal size={18} /> },
    ]
  },
  {
    id: 'components',
    title: 'Komponen Interaktif',
    lessons: [
      { id: 'button', title: 'Tombol (Button)', icon: <MousePointerClick size={18} /> },
      { id: 'textfield', title: 'Input Teks', icon: <Type size={18} /> },
      { id: 'card', title: 'Kartu (Card)', icon: <CreditCard size={18} /> },
      { id: 'dropdown', title: 'Dropdown / Select', icon: <List size={18} /> },
      { id: 'modal', title: 'Modal / Dialog', icon: <Maximize size={18} /> },
      { id: 'tab', title: 'Tab Navigation', icon: <Folder size={18} /> },
      { id: 'table', title: 'Tabel (Table)', icon: <Table size={18} /> },
      { id: 'pagination', title: 'Pagination', icon: <MoreHorizontal size={18} /> },
      { id: 'tooltip', title: 'Tooltip', icon: <MessageCircle size={18} /> },
      { id: 'alertbanner', title: 'Alert (Banner)', icon: <AlertTriangle size={18} /> },
      { id: 'toast', title: 'Toast / Notifikasi', icon: <Bell size={18} /> },
    ]
  },
  {
    id: 'advanced',
    title: 'Konsep Lanjutan',
    lessons: [
      { id: 'scroll', title: 'Logika Scroll', icon: <Mouse size={18} /> },
      { id: 'responsive', title: 'Responsive Design', icon: <Smartphone size={18} /> },
      { id: 'spacing', title: 'Spacing & Whitespace', icon: <Maximize2 size={18} /> },
    ]
  }
];

const Sidebar = ({ activeMenu, setActiveMenu }) => {
  const initialModule = courseModules.find(m => m.lessons.some(l => l.id === activeMenu))?.id || 'layouting';
  const [activeModule, setActiveModule] = useState(initialModule);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = React.useRef(null);

  React.useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const currentModule = courseModules.find(m => m.id === activeModule) || courseModules[0];

  return (
    <aside className="sidebar">
      <div className="sidebar-header" ref={dropdownRef} style={{ position: 'relative' }}>
        <button 
          className="modern-dropdown-btn" 
          onClick={() => setDropdownOpen(!dropdownOpen)}
        >
          <span className="dropdown-title">{currentModule.title}</span>
          <ChevronDown size={16} className={`dropdown-arrow ${dropdownOpen ? 'open' : ''}`} />
        </button>
        
        {dropdownOpen && (
          <div className="modern-dropdown-menu">
            {courseModules.map(m => (
              <button 
                key={m.id} 
                className={`dropdown-option ${activeModule === m.id ? 'selected' : ''}`}
                onClick={() => {
                  setActiveModule(m.id);
                  setActiveMenu(m.lessons[0].id); // Default pilih materi pertama di modul tersebut
                  setDropdownOpen(false);
                }}
              >
                {m.title}
              </button>
            ))}
          </div>
        )}
      </div>
      <ul className="menu-list">
        {currentModule.lessons.map(item => (
          <li key={item.id}>
            <button 
              className={`menu-item ${activeMenu === item.id ? 'active' : ''}`}
              onClick={() => setActiveMenu(item.id)}
              style={{ display: 'flex', alignItems: 'center', gap: '12px' }}
            >
              <span className="menu-icon" style={{ display: 'flex', alignItems: 'center' }}>{item.icon}</span>
              {item.title}
            </button>
          </li>
        ))}
      </ul>
    </aside>
  );
};

export { courseModules };
export default Sidebar;
