import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import TabSystem from './components/TabSystem';
import JSONEditor from './components/JSONEditor';
import SearchTool from './components/SearchTool';
import InfoCards from './components/InfoCards';
import JWTConverter from './components/tools/JWTConverter';
import Base64Tool from './components/tools/Base64Tool';
import TimeConverter from './components/tools/TimeConverter';
import QueryTool from './components/tools/QueryTool';
import CodeGenerator from './components/tools/CodeGenerator';
import AboutTool from './components/tools/AboutTool';
import PrivacyPolicy from './components/tools/PrivacyPolicy';
import UniversalConverter from './components/tools/UniversalConverter';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState(1);
  const [searchResults, setSearchResults] = useState<HTMLElement[]>([]);
  const [currentResultIndex, setCurrentResultIndex] = useState(-1);
  const [jsonData, setJsonData] = useState<any[]>([]);
  const [refreshTrigger, setRefreshTrigger] = useState<{tabId: number, timestamp: number} | null>(null);
  
  // Store data for each tab separately
  const [tabData, setTabData] = useState<Record<number, any[]>>({});
  // Store JSON input for each tab separately
  const [tabJsonInput, setTabJsonInput] = useState<Record<number, string>>({});
  
  // Modals state
  const [openTool, setOpenTool] = useState<string | null>(null);
  
  // Listen for custom events to open tools
  useEffect(() => {
    const handleOpenTool = (e: Event) => {
      if (e instanceof CustomEvent) {
        setOpenTool(e.detail);
      }
    };
    
    window.addEventListener('open-tool', handleOpenTool);
    return () => window.removeEventListener('open-tool', handleOpenTool);
  }, []);
  
  const handleSearch = (searchText: string) => {
    if (!searchText) {
      setSearchResults([]);
      setCurrentResultIndex(-1);
      return;
    }
    
    const elements = document.querySelectorAll('#jsonGrid td, #jsonGrid th, #jsonInput');
    const matches: HTMLElement[] = [];
    
    elements.forEach((el) => {
      if (el.textContent?.toLowerCase().includes(searchText.toLowerCase())) {
        matches.push(el as HTMLElement);
      }
    });
    
    setSearchResults(matches);
    setCurrentResultIndex(matches.length > 0 ? 0 : -1);
    
    // Highlight first result
    if (matches.length > 0) {
      highlightElement(matches[0]);
    }
  };
  
  const navigateSearch = (direction: 'prev' | 'next') => {
    if (searchResults.length === 0) return;
    
    let newIndex = direction === 'next' 
      ? (currentResultIndex + 1) % searchResults.length
      : (currentResultIndex - 1 + searchResults.length) % searchResults.length;
    
    setCurrentResultIndex(newIndex);
    highlightElement(searchResults[newIndex]);
  };
  
  const highlightElement = (element: HTMLElement) => {
    // Remove previous highlights
    searchResults.forEach(el => {
      el.style.backgroundColor = '';
    });
    
    // Scroll to and highlight element
    element.scrollIntoView({ behavior: 'smooth', block: 'center' });
    
    // Create pulsing highlight effect
    const originalBackground = element.style.backgroundColor;
    element.style.backgroundColor = 'yellow';
    
    setTimeout(() => {
      element.style.backgroundColor = originalBackground;
    }, 1500);
  };
  
  const handleDataChange = (data: any[], jsonInput?: string) => {
    setJsonData(data);
    // Store data for the current active tab
    setTabData(prev => ({
      ...prev,
      [activeTab]: data
    }));
    // Store JSON input for the current active tab
    if (jsonInput !== undefined) {
      setTabJsonInput(prev => ({
        ...prev,
        [activeTab]: jsonInput
      }));
    }
  };

  const handleTabClose = (tabId: number) => {
    // Clear data for the closed tab
    setTabData(prev => {
      const newData = { ...prev };
      delete newData[tabId];
      return newData;
    });
    
    // Clear JSON input for the closed tab
    setTabJsonInput(prev => {
      const newInput = { ...prev };
      delete newInput[tabId];
      return newInput;
    });
  };

  const handleTabRefresh = (tabId: number) => {
    setRefreshTrigger({ tabId, timestamp: Date.now() });
    // Clear data for the specific tab
    setTabData(prev => ({
      ...prev,
      [tabId]: []
    }));
    // Clear JSON input for the specific tab
    setTabJsonInput(prev => ({
      ...prev,
      [tabId]: ''
    }));
    
    // Clear the refresh trigger after a short delay
    setTimeout(() => {
      setRefreshTrigger(null);
    }, 100);
  };
  
  const closeTool = () => {
    setOpenTool(null);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      <Header />
      
      <div className="container mx-auto p-4 flex-grow">
        <div className="bg-white rounded-lg shadow-md overflow-hidden mb-6">
          <div className="p-4 flex flex-col md:flex-row items-center justify-between gap-4">
            <SearchTool 
              onSearch={handleSearch} 
              resultsCount={searchResults.length} 
              onNavigate={navigateSearch} 
            />
            
            <UniversalConverter />
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-md overflow-hidden mb-6">
          <TabSystem onTabChange={setActiveTab} onTabRefresh={handleTabRefresh} onTabClose={handleTabClose} />
          <div className="p-4">
            <JSONEditor 
              tabId={activeTab} 
              onDataChange={handleDataChange} 
              refreshTrigger={refreshTrigger}
              initialData={tabData[activeTab] || []}
              initialJsonInput={tabJsonInput[activeTab] || ''}
            />
          </div>
        </div>
        
        <InfoCards />
      </div>
      
      <footer className="mt-auto py-4 text-center text-gray-500 text-sm bg-gray-50 border-t border-gray-200">
        © 2025 Ashutosh & Rahul - All Rights Reserved. Beta Version 3.5.4
      </footer>
      
      {/* Tools/Popups */}
      {openTool === 'jwt' && <JWTConverter onClose={closeTool} />}
      {openTool === 'base64' && <Base64Tool onClose={closeTool} />}
      {openTool === 'time' && <TimeConverter onClose={closeTool} />}
      {openTool === 'query' && <QueryTool onClose={closeTool} jsonData={jsonData} />}
      {openTool === 'code' && <CodeGenerator onClose={closeTool} jsonData={jsonData} />}
      {openTool === 'about' && <AboutTool onClose={closeTool} />}
      {openTool === 'privacy' && <PrivacyPolicy onClose={closeTool} />}
    </div>
  );
};

export default App;