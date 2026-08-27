import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Sidebar, { courseModules } from './components/Sidebar';
import Dashboard from './components/Dashboard';
import NavbarLesson from './components/NavbarLesson';
import SidebarLesson from './components/SidebarLesson';
import ButtonLesson from './components/ButtonLesson';
import TextFieldLesson from './components/TextFieldLesson';
import CardLesson from './components/CardLesson';
import MainContentLesson from './components/MainContentLesson';
import FooterLesson from './components/FooterLesson';
import ContainerLesson from './components/ContainerLesson';
import GridLesson from './components/GridLesson';
import BreadcrumbLesson from './components/BreadcrumbLesson';
import DropdownLesson from './components/DropdownLesson';
import ModalLesson from './components/ModalLesson';
import TabLesson from './components/TabLesson';
import TableLesson from './components/TableLesson';
import PaginationLesson from './components/PaginationLesson';
import TooltipLesson from './components/TooltipLesson';
import AlertBannerLesson from './components/AlertBannerLesson';
import ToastLesson from './components/ToastLesson';
import PlaceholderLesson from './components/PlaceholderLesson';
import './App.css';

// Extract all lesson IDs and titles from courseModules for easy lookup
const allLessons = courseModules.reduce((acc, module) => {
  return acc.concat(module.lessons);
}, []);
const lessonIds = allLessons.map(l => l.id);

function App() {
  const [activeMenu, setActiveMenu] = useState('intro');
  const [isLearnMode, setIsLearnMode] = useState(true);
  
  const [visitedLessons, setVisitedLessons] = useState(() => {
    const saved = localStorage.getItem('visitedLessons');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    if (lessonIds.includes(activeMenu) && !visitedLessons.includes(activeMenu)) {
      const updatedVisited = [...visitedLessons, activeMenu];
      setVisitedLessons(updatedVisited);
      localStorage.setItem('visitedLessons', JSON.stringify(updatedVisited));
    }
  }, [activeMenu, visitedLessons]);

  const activeLessonData = allLessons.find(l => l.id === activeMenu) || allLessons[0];

  const renderContent = () => {
    switch (activeMenu) {
      case 'intro': return <Dashboard onSelect={setActiveMenu} visitedLessons={visitedLessons} />;
      case 'navbar': return <NavbarLesson isLearnMode={isLearnMode} />;
      case 'sidebar': return <SidebarLesson isLearnMode={isLearnMode} />;
      case 'button': return <ButtonLesson isLearnMode={isLearnMode} />;
      case 'textfield': return <TextFieldLesson isLearnMode={isLearnMode} />;
      case 'card': return <CardLesson isLearnMode={isLearnMode} />;
      case 'maincontent': return <MainContentLesson isLearnMode={isLearnMode} />;
      case 'footer': return <FooterLesson isLearnMode={isLearnMode} />;
      case 'container': return <ContainerLesson isLearnMode={isLearnMode} />;
      case 'grid': return <GridLesson isLearnMode={isLearnMode} />;
      case 'breadcrumb': return <BreadcrumbLesson isLearnMode={isLearnMode} />;
      case 'dropdown': return <DropdownLesson isLearnMode={isLearnMode} />;
      case 'modal': return <ModalLesson isLearnMode={isLearnMode} />;
      case 'tab': return <TabLesson isLearnMode={isLearnMode} />;
      case 'table': return <TableLesson isLearnMode={isLearnMode} />;
      case 'pagination': return <PaginationLesson isLearnMode={isLearnMode} />;
      case 'tooltip': return <TooltipLesson isLearnMode={isLearnMode} />;
      case 'alertbanner': return <AlertBannerLesson isLearnMode={isLearnMode} />;
      case 'toast': return <ToastLesson isLearnMode={isLearnMode} />;
      default: return <PlaceholderLesson isLearnMode={isLearnMode} title={activeLessonData.title} />;
    }
  };

  return (
    <div className={`app-container ${!isLearnMode ? 'preview-mode-active' : ''}`}>
      <Navbar 
        isLearnMode={isLearnMode} 
        setIsLearnMode={setIsLearnMode}
        showToggle={activeMenu !== 'intro'}
      />
      <div className="main-layout">
        <Sidebar activeMenu={activeMenu} setActiveMenu={setActiveMenu} />
        
        <main className="content-area">
          {renderContent()}
        </main>
      </div>
    </div>
  );
}

export default App;

