import React, { useState } from 'react';
import { X, Plus, RotateCcw } from 'lucide-react';

interface TabSystemProps {
  onTabChange: (tabId: number) => void;
  onTabRefresh: (tabId: number) => void;
  onTabClose: (tabId: number) => void;
}

const TabSystem: React.FC<TabSystemProps> = ({ onTabChange, onTabRefresh, onTabClose }) => {
  const [tabs, setTabs] = useState([{ id: 1, name: 'Collection 1' }]);
  const [activeTab, setActiveTab] = useState(1);

  const addTab = () => {
    if (tabs.length >= 10) return; // Limit to 10 tabs

    const tabIds = tabs.map(tab => tab.id);
    let newId = 1;
    while (tabIds.includes(newId)) {
      newId++;
    }

    const newTab = { id: newId, name: `Collection ${newId}` };
    setTabs([...tabs, newTab]);
    setActiveTab(newId);
    onTabChange(newId);
  };

  const closeTab = (id: number, e: React.MouseEvent) => {
    e.stopPropagation();
    
    // If this is the last tab, close it and create a new Collection 1 tab
    if (tabs.length === 1) {
      // Notify parent that tab is being closed
      onTabClose(id);
      
      // Create a new Collection 1 tab
      const newTab = { id: 1, name: 'Collection 1' };
      setTabs([newTab]);
      setActiveTab(1);
      onTabChange(1);
      return;
    }
    
    const newTabs = tabs.filter(tab => tab.id !== id);
    setTabs(newTabs);
    
    // Notify parent that tab is being closed
    onTabClose(id);
    
    // If we're closing the active tab, switch to the last tab
    if (activeTab === id) {
      const newActiveTab = newTabs[newTabs.length - 1].id;
      setActiveTab(newActiveTab);
      onTabChange(newActiveTab);
    }
  };

  const switchTab = (id: number) => {
    setActiveTab(id);
    onTabChange(id);
  };

  const refreshTab = (id: number, e: React.MouseEvent) => {
    e.stopPropagation();
    onTabRefresh(id);
  };

  return (
    <div className="bg-gray-100 p-2 flex items-center">
      <div className="flex space-x-1 overflow-x-auto flex-grow" style={{ scrollbarWidth: 'thin' }}>
        {tabs.map(tab => (
          <div
            key={tab.id}
            className={`flex items-center px-3 py-2 rounded-t-md cursor-pointer transition-colors duration-200 ${
              activeTab === tab.id 
                ? 'bg-orange-500 text-white font-medium' 
                : 'bg-blue-100 text-gray-700 hover:bg-blue-200'
            }`}
            onClick={() => switchTab(tab.id)}
          >
            <span className="truncate max-w-[120px]">{tab.name}</span>
            <button
              className="ml-2 text-sm hover:bg-blue-100 hover:text-blue-600 rounded-full p-1 transition-colors duration-200"
              onClick={(e) => refreshTab(tab.id, e)}
              title="Refresh tab"
            >
              <RotateCcw size={14} />
            </button>
            <button
              className="ml-1 text-sm hover:bg-red-100 hover:text-red-600 rounded-full p-1 transition-colors duration-200"
              onClick={(e) => closeTab(tab.id, e)}
              title="Close tab"
            >
              <X size={14} />
            </button>
          </div>
        ))}
        {tabs.length < 10 && (
          <button
            className="ml-2 bg-blue-500 hover:bg-blue-600 text-white p-1 rounded-md transition-colors duration-200"
            onClick={addTab}
            title="Add new tab"
          >
            <Plus size={20} />
          </button>
        )}
      </div>
    </div>
  );
};

export default TabSystem;