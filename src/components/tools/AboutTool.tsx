import React from 'react';
import { X } from 'lucide-react';

interface AboutToolProps {
  onClose: () => void;
}

const AboutTool: React.FC<AboutToolProps> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl max-h-[90vh] overflow-auto transform transition-all">
        <div className="flex items-center justify-between p-4 border-b sticky top-0 bg-white">
          <h3 className="text-xl font-semibold text-gray-900">About This Application</h3>
          <button 
            onClick={onClose}
            className="text-gray-400 hover:text-gray-500 transition-colors duration-200"
          >
            <X size={24} />
          </button>
        </div>
        
        <div className="p-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Multi-Use DEV Tools</h2>
          
          <p className="text-gray-600 mb-6">
            <strong>Multi-Use DEV Tools</strong> is a versatile web application designed for developers, data analysts, and IT professionals. This tool provides multiple utilities within a single interface, making tasks such as JSON formatting, timestamp conversions, and encoding/decoding much more efficient.
          </p>
          
          <h3 className="text-xl font-semibold text-gray-800 mb-3">Key Features:</h3>
          <ul className="list-disc list-inside space-y-2 mb-6 text-gray-600">
            <li><strong>JSON Formatter & Viewer:</strong> Easily format and visualize JSON data in a structured table format.</li>
            <li><strong>Table to JSON & JSON to Table:</strong> Switch between JSON and tabular format easily.</li>
            <li><strong>CSV Export:</strong> Convert formatted JSON data into CSV and download it with a single click.</li>
            <li><strong>Search & Navigation:</strong> Find specific data within JSON and navigate between search results.</li>
            <li><strong>Unix & MongoDB Timestamp Converter:</strong> Convert Unix timestamps and MongoDB ObjectIDs into readable date-time formats, and vice versa.</li>
            <li><strong>MongoDB Query Execution:</strong> Supports various MongoDB operations, including:
              <ul className="list-disc ml-8 mt-1">
                <li><code className="bg-gray-100 px-1 py-0.5 rounded text-purple-700">find()</code> – Search documents within JSON.</li>
                <li><code className="bg-gray-100 px-1 py-0.5 rounded text-purple-700">update()/updateMany()</code> – Modify existing records while keeping old and updated data.</li>
                <li><code className="bg-gray-100 px-1 py-0.5 rounded text-purple-700">remove()/removeMany()</code> – Delete specific records from the dataset.</li>
                <li><code className="bg-gray-100 px-1 py-0.5 rounded text-purple-700">distinct()</code> – Extract unique values from a given field.</li>
                <li><code className="bg-gray-100 px-1 py-0.5 rounded text-purple-700">aggregate()</code> – Perform complex data aggregation queries.</li>
              </ul>
            </li>
            <li><strong>MySQL Query Execution:</strong> Supports SQL-like queries on the tabular data, including:
              <ul className="list-disc ml-8 mt-1">
                <li><code className="bg-gray-100 px-1 py-0.5 rounded text-purple-700">SELECT * FROM table WHERE condition</code> – Fetch data based on conditions.</li>
                <li><code className="bg-gray-100 px-1 py-0.5 rounded text-purple-700">UPDATE table SET column=value WHERE condition</code> – Modify records while showing old and new values.</li>
                <li><code className="bg-gray-100 px-1 py-0.5 rounded text-purple-700">DELETE FROM table WHERE condition</code> – Remove specific records.</li>
                <li><code className="bg-gray-100 px-1 py-0.5 rounded text-purple-700">DISTINCT(column)</code> – Get unique values from a column.</li>
                <li><code className="bg-gray-100 px-1 py-0.5 rounded text-purple-700">SUM, COUNT, AVG</code> – Perform aggregate functions.</li>
              </ul>
            </li>
            <li><strong>JWT Token Converter:</strong> Encode and decode JWT tokens effortlessly.</li>
            <li><strong>Base64 Encoder & Decoder:</strong> Convert text to Base64 format and decode Base64-encoded data.</li>
            <li><strong>Time Converter:</strong> Convert seconds, minutes, and hours dynamically with real-time calculations.</li>
            <li><strong>Tab System:</strong> Open multiple JSON collections in separate tabs for easy comparison and management.</li>
            <li><strong>Responsive UI with Gradient Themes:</strong> A clean and modern interface with gradient backgrounds and card-based UI elements.</li>
          </ul>
          
          <h3 className="text-xl font-semibold text-gray-800 mb-3">Ideal Use Cases:</h3>
          <ul className="list-disc list-inside space-y-2 mb-6 text-gray-600">
            <li><strong>Developers & Engineers:</strong> Debug and format JSON data effortlessly.</li>
            <li><strong>Data Analysts:</strong> Convert timestamps and extract meaningful date-time values.</li>
            <li><strong>Cybersecurity Experts:</strong> Decode JWT tokens and analyze payloads.</li>
            <li><strong>IT & DevOps Teams:</strong> Manage API responses and log data efficiently.</li>
            <li><strong>Students & Learners:</strong> Learn about different data formats and conversions in real-time.</li>
          </ul>
          
          <div className="mt-8 text-center text-gray-500 text-sm">
            © 2025 Ashutosh & Rahul - All Rights Reserved. Version 3.5.4
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutTool;