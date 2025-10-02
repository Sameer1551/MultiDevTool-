import React from 'react';
import { X } from 'lucide-react';

interface PrivacyPolicyProps {
  onClose: () => void;
}

const PrivacyPolicy: React.FC<PrivacyPolicyProps> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-3xl max-h-[90vh] overflow-auto transform transition-all">
        <div className="flex items-center justify-between p-4 border-b sticky top-0 bg-white">
          <h3 className="text-xl font-semibold text-gray-900">Privacy Policy</h3>
          <button 
            onClick={onClose}
            className="text-gray-400 hover:text-gray-500 transition-colors duration-200"
          >
            <X size={24} />
          </button>
        </div>
        
        <div className="p-6">
          <p className="text-gray-600 mb-6">
            We prioritize the security and privacy of our users. This application ensures data protection and transparency. Below are the key aspects of our privacy policy:
          </p>
          
          <h3 className="text-xl font-semibold text-gray-800 mb-3">Data Privacy</h3>
          <ul className="list-disc list-inside space-y-2 mb-6 text-gray-600">
            <li><strong>No Data Storage:</strong> This application does not store any user data permanently.</li>
            <li><strong>Local Processing:</strong> All JSON formatting, query execution, and conversions are processed locally on your device.</li>
            <li><strong>No Third-Party Access:</strong> No data is shared with third-party services or stored in external databases.</li>
          </ul>
          
          <h3 className="text-xl font-semibold text-gray-800 mb-3">Security & Protection</h3>
          <ul className="list-disc list-inside space-y-2 mb-6 text-gray-600">
            <li><strong>Secure Processing:</strong> MongoDB and MySQL query execution is sandboxed to prevent security risks.</li>
            <li><strong>No Network Requests:</strong> The application does not make API calls or send data to servers.</li>
            <li><strong>Automatic Data Reset:</strong> All data is erased once the session ends.</li>
          </ul>
          
          <h3 className="text-xl font-semibold text-gray-800 mb-3">Terms of Use</h3>
          <ul className="list-disc list-inside space-y-2 mb-6 text-gray-600">
            <li>This tool is designed for <strong>developers and database administrators</strong>.</li>
            <li>Users must ensure their input data is <strong>safe and free from sensitive information</strong>.</li>
            <li>The application is provided <strong>as-is</strong>, without warranties regarding performance or accuracy.</li>
          </ul>
          
          <h3 className="text-xl font-semibold text-gray-800 mb-3">Contact</h3>
          <p className="text-gray-600 mb-6">
            If you have any concerns regarding privacy, please reach out to our support team.
          </p>
          
          <div className="mt-6 text-center text-gray-500 text-sm">
            Last updated: June 2025
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;