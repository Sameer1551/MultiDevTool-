import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';

interface TimeConverterProps {
  onClose: () => void;
}

const TimeConverter: React.FC<TimeConverterProps> = ({ onClose }) => {
  const [seconds, setSeconds] = useState<string>('');
  const [minutes, setMinutes] = useState<string>('');
  const [hours, setHours] = useState<string>('');
  const [activeField, setActiveField] = useState<string>('');

  // When a field changes, update the other fields
  const convertTime = (type: string, value: string) => {
    if (value === '') {
      setSeconds('');
      setMinutes('');
      setHours('');
      return;
    }

    const numValue = parseFloat(value);
    if (isNaN(numValue)) return;

    setActiveField(type);

    if (type === 'seconds') {
      setSeconds(value);
      setMinutes((numValue / 60).toFixed(6));
      setHours((numValue / 3600).toFixed(6));
    } else if (type === 'minutes') {
      setSeconds((numValue * 60).toFixed(2));
      setMinutes(value);
      setHours((numValue / 60).toFixed(6));
    } else if (type === 'hours') {
      setSeconds((numValue * 3600).toFixed(2));
      setMinutes((numValue * 60).toFixed(2));
      setHours(value);
    }
  };

  // Format displayed values
  useEffect(() => {
    if (activeField !== 'seconds' && seconds !== '') {
      const numValue = parseFloat(seconds);
      if (!isNaN(numValue)) {
        setSeconds(numValue.toFixed(2));
      }
    }
    
    if (activeField !== 'minutes' && minutes !== '') {
      const numValue = parseFloat(minutes);
      if (!isNaN(numValue)) {
        setMinutes(numValue.toFixed(2));
      }
    }
    
    if (activeField !== 'hours' && hours !== '') {
      const numValue = parseFloat(hours);
      if (!isNaN(numValue)) {
        setHours(numValue.toFixed(2));
      }
    }
  }, [activeField, seconds, minutes, hours]);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-lg transform transition-all">
        <div className="flex items-center justify-between p-4 border-b">
          <h3 className="text-xl font-semibold text-gray-900">Time Converter</h3>
          <button 
            onClick={onClose}
            className="text-gray-400 hover:text-gray-500 transition-colors duration-200"
          >
            <X size={24} />
          </button>
        </div>
        
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Seconds:
              </label>
              <input
                type="number"
                value={seconds}
                onChange={(e) => convertTime('seconds', e.target.value)}
                placeholder="Enter seconds"
                className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Minutes:
              </label>
              <input
                type="number"
                value={minutes}
                onChange={(e) => convertTime('minutes', e.target.value)}
                placeholder="Enter minutes"
                className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Hours:
              </label>
              <input
                type="number"
                value={hours}
                onChange={(e) => convertTime('hours', e.target.value)}
                placeholder="Enter hours"
                className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
              />
            </div>
          </div>
          
          <div className="mt-4 bg-blue-50 p-3 rounded-md border border-blue-100">
            <div className="text-sm text-blue-800">
              <p className="font-medium">Time conversion formula:</p>
              <ul className="list-disc list-inside mt-2">
                <li>1 minute = 60 seconds</li>
                <li>1 hour = 60 minutes = 3,600 seconds</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TimeConverter;