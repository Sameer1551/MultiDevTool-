import React, { useState, useEffect } from 'react';
import { Menu, Clock } from 'lucide-react';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [istTime, setIstTime] = useState('');
  const [gmtTime, setGmtTime] = useState('');

  useEffect(() => {
    const updateClocks = () => {
      const now = new Date();
      
      // IST (Indian Standard Time) - using proper timezone conversion
      const istFormatted = now.toLocaleString("en-IN", { 
        timeZone: "Asia/Kolkata", 
        hour12: true,
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      });
      
      // GMT (Greenwich Mean Time) - using proper timezone conversion
      const gmtFormatted = now.toLocaleString("en-GB", { 
        timeZone: "UTC", 
        hour12: true,
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      });

      setIstTime(istFormatted);
      setGmtTime(gmtFormatted);
    };

    updateClocks();
    const interval = setInterval(updateClocks, 1000);
    
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="bg-gradient-to-r from-slate-700 to-purple-800 text-white p-4 shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        <h1 className="text-2xl font-bold">Multi Use DEV Tools</h1>
        
        <div className="flex items-center space-x-6">
          <div className="hidden md:flex items-center space-x-2">
            <Clock size={18} />
            <span className="text-sm">{`IST: ${istTime}`}</span>
          </div>
          
          <div className="hidden md:flex items-center space-x-2">
            <Clock size={18} />
            <span className="text-sm">{`GMT: ${gmtTime}`}</span>
          </div>
          
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="bg-indigo-600 hover:bg-indigo-700 px-3 py-2 rounded-md flex items-center transition-colors duration-200"
          >
            <Menu size={20} />
            <span className="ml-2">Menu</span>
          </button>
        </div>
      </div>
      
      {isMenuOpen && (
        <div className="absolute right-4 mt-2 w-56 rounded-md shadow-lg bg-white z-50 transform transition-all duration-300 ease-in-out">
          <div className="py-1">
            <button 
              className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left"
              onClick={() => {
                window.dispatchEvent(new CustomEvent('open-tool', { detail: 'jwt' }));
                setIsMenuOpen(false);
              }}
            >
              JWT Converter
            </button>
            <button 
              className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left"
              onClick={() => {
                window.dispatchEvent(new CustomEvent('open-tool', { detail: 'base64' }));
                setIsMenuOpen(false);
              }}
            >
              Base64 Encode/Decode
            </button>
            <button 
              className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left"
              onClick={() => {
                window.dispatchEvent(new CustomEvent('open-tool', { detail: 'time' }));
                setIsMenuOpen(false);
              }}
            >
              Time Converter
            </button>
            <button 
              className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left"
              onClick={() => {
                window.dispatchEvent(new CustomEvent('open-tool', { detail: 'query' }));
                setIsMenuOpen(false);
              }}
            >
              Run Queries
            </button>
            <button 
              className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left"
              onClick={() => {
                window.dispatchEvent(new CustomEvent('open-tool', { detail: 'code' }));
                setIsMenuOpen(false);
              }}
            >
              Generate AI Code
            </button>
            <button 
              className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left"
              onClick={() => {
                window.dispatchEvent(new CustomEvent('open-tool', { detail: 'about' }));
                setIsMenuOpen(false);
              }}
            >
              About Us
            </button>
            <button 
              className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left"
              onClick={() => {
                window.dispatchEvent(new CustomEvent('open-tool', { detail: 'privacy' }));
                setIsMenuOpen(false);
              }}
            >
              Privacy Policy
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;