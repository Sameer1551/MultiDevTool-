import React, { useState } from 'react';

const UniversalConverter: React.FC = () => {
  const [input, setInput] = useState('');
  const [result, setResult] = useState<string | null>(null);
  const [resultVisible, setResultVisible] = useState(false);

  const convertInput = () => {
    if (!input.trim()) {
      setResult('Please enter a value to convert.');
      setResultVisible(true);
      return;
    }

    // Check if input is a MongoDB ObjectId
    if (/^[0-9a-fA-F]{24}$/.test(input)) {
      const timestampHex = input.substring(0, 8);
      const timestamp = parseInt(timestampHex, 16);
      const date = new Date(timestamp * 1000);
      setResult(`MongoID Date: UTC: ${date.toUTCString()} | Local: ${date.toLocaleString()}`);
      setResultVisible(true);
      return;
    }

    // Check if input is a Unix timestamp
    if (!isNaN(Number(input))) {
      const timestamp = parseInt(input);
      let date;
      
      if (input.length === 13) {
        // Milliseconds
        date = new Date(timestamp);
      } else if (input.length === 10) {
        // Seconds
        date = new Date(timestamp * 1000);
      } else {
        // Try best guess
        if (timestamp > 1000000000000) {
          date = new Date(timestamp);
        } else {
          date = new Date(timestamp * 1000);
        }
      }
      
      setResult(`Timestamp Date: UTC: ${date.toUTCString()} | Local: ${date.toLocaleString()}`);
      setResultVisible(true);
      return;
    }

    // Check if input is a Date format (DD-MM-YYYY or MM/DD/YYYY or YYYY-MM-DD etc)
    try {
      const dateParts = input.split(/[-/\s:]/);
      let date;
      
      // Try various date formats
      const formats = [
        // DD-MM-YYYY
        new Date(`${dateParts[2]}-${dateParts[1]}-${dateParts[0]}`),
        // MM-DD-YYYY
        new Date(`${dateParts[2]}-${dateParts[0]}-${dateParts[1]}`),
        // YYYY-MM-DD
        new Date(input)
      ];
      
      for (const testDate of formats) {
        if (!isNaN(testDate.getTime())) {
          date = testDate;
          break;
        }
      }
      
      if (date && !isNaN(date.getTime())) {
        setResult(`Unix Timestamp: ${Math.floor(date.getTime() / 1000)}`);
        setResultVisible(true);
        return;
      }
    } catch (e) {
      // Ignore errors in date parsing
    }

    // If no conversion was performed
    setResult("Invalid input. Use Unix Timestamp, Date format, or MongoID.");
    setResultVisible(true);
  };

  return (
    <div className="flex items-center gap-2 max-w-3xl">
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter Date & time to convert"
        className="flex-grow px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
      />
      
      <button
        onClick={convertInput}
        className="bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-2 rounded-md transition-colors duration-200"
      >
        Convert
      </button>
      
      {resultVisible && result && (
        <div className="absolute mt-12 p-3 bg-white border border-gray-200 rounded-md shadow-lg z-10 text-sm">
          {result}
        </div>
      )}
    </div>
  );
};

export default UniversalConverter;