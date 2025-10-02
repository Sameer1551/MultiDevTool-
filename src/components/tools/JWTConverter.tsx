import React, { useState } from 'react';
import { X } from 'lucide-react';

interface JWTConverterProps {
  onClose: () => void;
}

const JWTConverter: React.FC<JWTConverterProps> = ({ onClose }) => {
  const [input, setInput] = useState('');
  const [result, setResult] = useState('');

  const convertJWT = () => {
    try {
      if (input.includes('.')) { // Assume JWT token
        const parts = input.split(".");
        if (parts.length !== 3) {
          throw new Error('Invalid JWT format. Expected 3 parts separated by dots.');
        }
        
        // Fix padding for base64url to base64
        const base64Payload = parts[1].replace(/-/g, '+').replace(/_/g, '/');
        const decodedPayload = atob(base64Payload);
        try {
          // Try to parse and format as JSON
          const jsonObj = JSON.parse(decodedPayload);
          setResult(JSON.stringify(jsonObj, null, 2));
        } catch {
          // If not valid JSON, just show the decoded string
          setResult(decodedPayload);
        }
      } else { // Assume JSON to encode
        try {
          // Try parsing as JSON first
          const jsonObj = JSON.parse(input);
          const encodedJWT = btoa(JSON.stringify(jsonObj))
            .replace(/\+/g, '-')
            .replace(/\//g, '_')
            .replace(/=+$/, '');
          setResult(encodedJWT);
        } catch {
          // If not valid JSON, encode as is
          const encodedJWT = btoa(input)
            .replace(/\+/g, '-')
            .replace(/\//g, '_')
            .replace(/=+$/, '');
          setResult(encodedJWT);
        }
      }
    } catch (e) {
      setResult(`Error: ${e instanceof Error ? e.message : 'Unknown error'}`);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-lg transform transition-all">
        <div className="flex items-center justify-between p-4 border-b">
          <h3 className="text-xl font-semibold text-gray-900">JWT Converter</h3>
          <button 
            onClick={onClose}
            className="text-gray-400 hover:text-gray-500 transition-colors duration-200"
          >
            <X size={24} />
          </button>
        </div>
        
        <div className="p-6">
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Enter JWT token or payload:
            </label>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Enter JWT or JSON payload"
              className="w-full h-32 p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
            />
          </div>
          
          <button 
            onClick={convertJWT}
            className="w-full py-2 px-4 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-md transition-colors duration-200"
          >
            Convert
          </button>
          
          {result && (
            <div className="mt-4">
              <h4 className="text-sm font-medium text-gray-700 mb-2">Result:</h4>
              <pre className="bg-gray-100 p-3 rounded-md overflow-auto text-sm">{result}</pre>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default JWTConverter;