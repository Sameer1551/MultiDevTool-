import React, { useState, useRef, useEffect } from 'react';
import { Search, ChevronLeft, ChevronRight } from 'lucide-react';

interface SearchToolProps {
  onSearch: (searchText: string) => void;
  resultsCount: number;
  onNavigate: (direction: 'prev' | 'next') => void;
}

const SearchTool: React.FC<SearchToolProps> = ({ onSearch, resultsCount, onNavigate }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  // Focus input on mount
  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchTerm(value);
    onSearch(value);
  };

  return (
    <div className="flex items-center space-x-2">
      <div className="relative">
        <input
          ref={inputRef}
          type="text"
          value={searchTerm}
          onChange={handleSearch}
          placeholder="Search..."
          className="pl-9 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
        />
        <Search size={18} className="absolute left-3 top-2.5 text-gray-400" />
      </div>
      
      {resultsCount > 0 && (
        <>
          <span className="text-sm text-gray-600 bg-gray-100 px-2 py-1 rounded-md">
            {resultsCount} found
          </span>
          
          <button
            onClick={() => onNavigate('prev')}
            className="p-1 bg-indigo-100 text-indigo-700 rounded-md hover:bg-indigo-200 transition-colors duration-200"
            title="Previous result"
          >
            <ChevronLeft size={20} />
          </button>
          
          <button
            onClick={() => onNavigate('next')}
            className="p-1 bg-indigo-100 text-indigo-700 rounded-md hover:bg-indigo-200 transition-colors duration-200"
            title="Next result"
          >
            <ChevronRight size={20} />
          </button>
        </>
      )}
    </div>
  );
};

export default SearchTool;