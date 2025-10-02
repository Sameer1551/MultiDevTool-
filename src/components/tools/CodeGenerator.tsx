import React, { useState } from 'react';
import { X, Copy, Check } from 'lucide-react';

interface CodeGeneratorProps {
  onClose: () => void;
  jsonData: any[];
}

const CodeGenerator: React.FC<CodeGeneratorProps> = ({ onClose, jsonData }) => {
  const [selectedLanguages, setSelectedLanguages] = useState<string[]>([]);
  const [generatedCode, setGeneratedCode] = useState<string>('');
  const [copied, setCopied] = useState(false);

  const toggleLanguage = (language: string) => {
    if (selectedLanguages.includes(language)) {
      setSelectedLanguages(selectedLanguages.filter(lang => lang !== language));
    } else {
      setSelectedLanguages([...selectedLanguages, language]);
    }
  };

  const generateCode = () => {
    if (selectedLanguages.length === 0) {
      alert('Please select at least one language');
      return;
    }

    if (!jsonData || jsonData.length === 0) {
      alert('No JSON data available to generate code');
      return;
    }

    let code = '';
    const sampleData = jsonData[0]; // Use the first item as a sample

    selectedLanguages.forEach(lang => {
      code += `\n// Code for ${lang.toUpperCase()}\n`;
      code += generateCodeStructure(sampleData, lang);
      code += '\n\n';
    });

    setGeneratedCode(code);
  };

  const generateCodeStructure = (data: any, language: string): string => {
    switch (language) {
      case 'php':
        return `<?php
class DataModel {
${Object.keys(data).map(key => `    private $${key};`).join('\n')}

    public function __construct(${Object.keys(data).map(key => `$${key} = null`).join(', ')}) {
${Object.keys(data).map(key => `        $this->${key} = $${key};`).join('\n')}
    }

    // ... getters and setters (same as before) ...
${Object.keys(data).map(key => {
  let capitalizedKey = key.charAt(0).toUpperCase() + key.slice(1);
  return `    public function set${capitalizedKey}($value) { $this->${key} = $value; return $this; }`;
}).join('\n')}
}

// Example usage
$data = ${JSON.stringify(data, null, 4).replace(/"([^"]+)":/g, "'$1' =>")};

$model = new DataModel();
${Object.keys(data).map(key => {
  let capitalizedKey = key.charAt(0).toUpperCase() + key.slice(1);
  return `$model->set${capitalizedKey}($data['${key}']);`;
}).join('\n')}
?>`;

      case 'python':
        return `# Python data model
from dataclasses import dataclass
from typing import Optional, List, Dict, Any

@dataclass
class DataModel:
${Object.keys(data).map(key => {
  let type = 'Any';
  const value = data[key];
  
  if (typeof value === 'string') {
    type = 'str';
  } else if (typeof value === 'number') {
    // Check if it's likely a timestamp (large number) or regular number
    if (value > 1000000000 && value < 2000000000000) {
      type = 'int'; // Timestamp
    } else {
      type = 'float';
    }
  } else if (typeof value === 'boolean') {
    type = 'bool';
  } else if (Array.isArray(value)) {
    // Check array contents for more specific typing
    if (value.length > 0 && typeof value[0] === 'string') {
      type = 'List[str]';
    } else {
      type = 'List[Any]';
    }
  } else if (typeof value === 'object' && value !== null) {
    // Check if it's a simple object with string values
    const objValues = Object.values(value);
    if (objValues.every(v => typeof v === 'string')) {
      type = 'Dict[str, str]';
    } else {
      type = 'Dict[str, Any]';
    }
  }
  
  // Add comments for special cases
  let comment = '';
  if (key.toLowerCase().includes('date') || key.toLowerCase().includes('time') || key.toLowerCase().includes('timestamp')) {
    comment = '  # Timestamp';
  } else if (Array.isArray(value)) {
    comment = '  # Array';
  } else if (typeof value === 'object' && value !== null) {
    comment = '  # Object';
  }
  
  return `    ${key}: Optional[${type}] = None${comment}`;
}).join('\n')}

    @classmethod
    def from_dict(cls, data: Dict[str, Any]) -> 'DataModel':
        return cls(
${Object.keys(data).map(key => `            ${key}=data.get('${key}')`).join(',\n')}
        )
    
    def to_dict(self) -> Dict[str, Any]:
        return {
${Object.keys(data).map(key => `            '${key}': self.${key}`).join(',\n')}
        }

# Example usage
sample_data = ${JSON.stringify(data, null, 4).replace(/"([^"]+)":/g, "'$1':").replace(/true/g, 'True').replace(/false/g, 'False')}
model = DataModel.from_dict(sample_data)

# Access properties
${Object.keys(data).slice(0, 3).map(key => `print(f"${key}: {model.${key}}")`).join('\n')}`;

      case 'java':
        return `import java.util.Map;
import java.util.HashMap;
import java.util.List;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

@JsonIgnoreProperties(ignoreUnknown = true)
public class DataModel {
    
    // JSON property annotations for mapping JSON fields to Java fields
${Object.keys(data).map(key => {
  let type = 'Object';
  let fieldName = key;
  
  // Handle special field names like _id
  if (key === '_id') {
    fieldName = 'id';
  }
  
  const value = data[key];
  
  if (typeof value === 'string') {
    type = 'String';
  } else if (typeof value === 'number') {
    // Check if it's likely a timestamp (large number)
    if (value > 1000000000 && value < 2000000000000) {
      type = 'Long'; // Timestamp
    } else {
      type = 'Double';
    }
  } else if (typeof value === 'boolean') {
    type = 'Boolean';
  } else if (Array.isArray(value)) {
    if (value.length > 0 && typeof value[0] === 'string') {
      type = 'List<String>';
    } else {
      type = 'List<Object>';
    }
  } else if (typeof value === 'object' && value !== null) {
    type = 'Map<String, Object>';
  }
  
  let comment = '';
  if (key.toLowerCase().includes('date') || key.toLowerCase().includes('time') || key.toLowerCase().includes('timestamp')) {
    comment = '  // Changed to Long for UNIX timestamp';
  } else if (Array.isArray(value)) {
    comment = '  // Changed to List for list of items';
  } else if (typeof value === 'object' && value !== null) {
    comment = '  // Changed to Map for structured data';
  }
  
  return `    @JsonProperty("${key}")
    private ${type} ${fieldName};${comment}`;
}).join('\n\n')}

    // Default constructor
    public DataModel() {}

    // Getters and setters for each field
${Object.keys(data).map(key => {
  let capitalizedKey = key.charAt(0).toUpperCase() + key.slice(1);
  let fieldName = key;
  
  // Handle special field names like _id
  if (key === '_id') {
    fieldName = 'id';
    capitalizedKey = 'Id';
  }
  
  let type = 'Object';
  const value = data[key];
  
  if (typeof value === 'string') {
    type = 'String';
  } else if (typeof value === 'number') {
    if (value > 1000000000 && value < 2000000000000) {
      type = 'Long';
    } else {
      type = 'Double';
    }
  } else if (typeof value === 'boolean') {
    type = 'Boolean';
  } else if (Array.isArray(value)) {
    if (value.length > 0 && typeof value[0] === 'string') {
      type = 'List<String>';
    } else {
      type = 'List<Object>';
    }
  } else if (typeof value === 'object' && value !== null) {
    type = 'Map<String, Object>';
  }
  
  return `    public ${type} get${capitalizedKey}() {
        return ${fieldName};
    }

    public void set${capitalizedKey}(${type} ${fieldName}) {
        this.${fieldName} = ${fieldName};
    }`;
}).join('\n\n')}

    // Method to convert DataModel object to Map (useful for serialization or dynamic mapping)
    public Map<String, Object> toMap() {
        Map<String, Object> map = new HashMap<>();
${Object.keys(data).map(key => {
  let fieldName = key === '_id' ? 'id' : key;
  return `        map.put("${key}", ${fieldName});`;
}).join('\n')}
        return map;
    }

    // Static method to convert Map to DataModel (useful for deserialization or dynamic mapping)
    public static DataModel fromMap(Map<String, Object> map) {
        DataModel model = new DataModel();
${Object.keys(data).map(key => {
  let capitalizedKey = key.charAt(0).toUpperCase() + key.slice(1);
  let fieldName = key === '_id' ? 'id' : key;
  let type = 'Object';
  const value = data[key];
  
  if (typeof value === 'string') {
    type = 'String';
  } else if (typeof value === 'number') {
    if (value > 1000000000 && value < 2000000000000) {
      type = 'Long';
    } else {
      type = 'Double';
    }
  } else if (typeof value === 'boolean') {
    type = 'Boolean';
  } else if (Array.isArray(value)) {
    if (value.length > 0 && typeof value[0] === 'string') {
      type = 'List<String>';
    } else {
      type = 'List<Object>';
    }
  } else if (typeof value === 'object' && value !== null) {
    type = 'Map<String, Object>';
  }
  
  if (key === '_id') {
    capitalizedKey = 'Id';
  }
  
  return `        model.set${capitalizedKey}((${type}) map.get("${key}"));`;
}).join('\n')}
        return model;
    }
}`;

      case 'cpp':
        return `#include <string>
#include <map>
#include <vector>
#include <iostream>
#include <sstream>

class DataModel {
private:
${Object.keys(data).map(key => {
  const value = data[key];
  let type = 'std::string';
  let defaultValue = '';
  
  if (typeof value === 'string') {
    type = 'std::string';
  } else if (typeof value === 'number') {
    type = 'double';
    defaultValue = '{}';
  } else if (typeof value === 'boolean') {
    type = 'bool';
    defaultValue = '{}';
  } else if (Array.isArray(value)) {
    if (value.length > 0 && typeof value[0] === 'string') {
      type = 'std::vector<std::string>';
    } else {
      type = 'std::vector<std::string>'; // Default to string vector
    }
  } else if (typeof value === 'object' && value !== null) {
    // Check if all values are strings for simple map
    const objValues = Object.values(value);
    if (objValues.every(v => typeof v === 'string')) {
      type = 'std::map<std::string, std::string>';
    } else {
      type = 'std::map<std::string, std::string>'; // Default to string map
    }
  }
  
  return `    ${type} ${key}${defaultValue};`;
}).join('\n')}

public:
    // Default constructor
    DataModel() = default;

    // Parameterized constructor
    DataModel(
${Object.keys(data).map((key, index, arr) => {
  const value = data[key];
  let type = 'const std::string&';
  
  if (typeof value === 'string') {
    type = 'const std::string&';
  } else if (typeof value === 'number') {
    type = 'double';
  } else if (typeof value === 'boolean') {
    type = 'bool';
  } else if (Array.isArray(value)) {
    if (value.length > 0 && typeof value[0] === 'string') {
      type = 'const std::vector<std::string>&';
    } else {
      type = 'const std::vector<std::string>&';
    }
  } else if (typeof value === 'object' && value !== null) {
    type = 'const std::map<std::string, std::string>&';
  }
  
  return `        ${type} ${key}${index < arr.length - 1 ? ',' : ''}`;
}).join('\n')}
    ) :
${Object.keys(data).map((key, index, arr) => {
  return `        ${key}(${key})${index < arr.length - 1 ? ',' : ''}`;
}).join('\n')}
    {}

    // Getters and setters
${Object.keys(data).map(key => {
  const value = data[key];
  let type = 'std::string';
  let setterType = 'const std::string&';
  
  if (typeof value === 'string') {
    type = 'std::string';
    setterType = 'const std::string&';
  } else if (typeof value === 'number') {
    type = 'double';
    setterType = 'double';
  } else if (typeof value === 'boolean') {
    type = 'bool';
    setterType = 'bool';
  } else if (Array.isArray(value)) {
    if (value.length > 0 && typeof value[0] === 'string') {
      type = 'std::vector<std::string>';
      setterType = 'const std::vector<std::string>&';
    } else {
      type = 'std::vector<std::string>';
      setterType = 'const std::vector<std::string>&';
    }
  } else if (typeof value === 'object' && value !== null) {
    type = 'std::map<std::string, std::string>';
    setterType = 'const std::map<std::string, std::string>&';
  }
  
  const getterName = key === '_id' ? 'get_id' : 'get' + key.charAt(0).toUpperCase() + key.slice(1);
  const setterName = key === '_id' ? 'set_id' : 'set' + key.charAt(0).toUpperCase() + key.slice(1);
  
  return `    ${type} ${getterName}() const { return ${key}; }
    void ${setterName}(${setterType} value) { ${key} = value; }`;
}).join('\n\n')}

    // Convert to string representation
    std::string toString() const {
        std::ostringstream oss;
        oss << "DataModel {\\n";
${Object.keys(data).map(key => {
  const value = data[key];
  
  if (typeof value === 'string') {
    return `        oss << "  ${key}: " << ${key} << "\\n";`;
  } else if (typeof value === 'number') {
    return `        oss << "  ${key}: " << ${key} << "\\n";`;
  } else if (typeof value === 'boolean') {
    return `        oss << "  ${key}: " << (${key} ? "true" : "false") << "\\n";`;
  } else if (Array.isArray(value)) {
    return `        oss << "  ${key}: [";
        for (size_t i = 0; i < ${key}.size(); ++i) {
            oss << ${key}[i];
            if (i < ${key}.size() - 1) oss << ", ";
        }
        oss << "]\\n";`;
  } else if (typeof value === 'object' && value !== null) {
    return `        oss << "  ${key}: {\\n";
        for (const auto& [k, v] : ${key})
            oss << "    " << k << ": " << v << "\\n";
        oss << "  }\\n";`;
  }
}).join('\n')}
        oss << "}";
        return oss.str();
    }
};`;

      default:
        return `// Language '${language}' not supported`;
    }
  };

  const copyCode = () => {
    navigator.clipboard.writeText(generatedCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl transform transition-all">
        <div className="flex items-center justify-between p-4 border-b">
          <h3 className="text-xl font-semibold text-gray-900">AI Code Generator</h3>
          <button 
            onClick={onClose}
            className="text-gray-400 hover:text-gray-500 transition-colors duration-200"
          >
            <X size={24} />
          </button>
        </div>
        
        <div className="p-6">
          {!generatedCode ? (
            <>
              <p className="text-gray-600 mb-4">
                Select languages to generate model classes based on your JSON data:
              </p>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <label className="flex items-center space-x-2 p-3 rounded-md border border-gray-300 hover:bg-gray-50 cursor-pointer">
                  <input 
                    type="checkbox" 
                    checked={selectedLanguages.includes('php')}
                    onChange={() => toggleLanguage('php')}
                    className="h-4 w-4 text-indigo-600 focus:ring-indigo-500"
                  />
                  <span>PHP</span>
                </label>
                
                <label className="flex items-center space-x-2 p-3 rounded-md border border-gray-300 hover:bg-gray-50 cursor-pointer">
                  <input 
                    type="checkbox" 
                    checked={selectedLanguages.includes('python')}
                    onChange={() => toggleLanguage('python')}
                    className="h-4 w-4 text-indigo-600 focus:ring-indigo-500"
                  />
                  <span>Python</span>
                </label>
                
                <label className="flex items-center space-x-2 p-3 rounded-md border border-gray-300 hover:bg-gray-50 cursor-pointer">
                  <input 
                    type="checkbox" 
                    checked={selectedLanguages.includes('java')}
                    onChange={() => toggleLanguage('java')}
                    className="h-4 w-4 text-indigo-600 focus:ring-indigo-500"
                  />
                  <span>Java</span>
                </label>
                
                <label className="flex items-center space-x-2 p-3 rounded-md border border-gray-300 hover:bg-gray-50 cursor-pointer">
                  <input 
                    type="checkbox" 
                    checked={selectedLanguages.includes('cpp')}
                    onChange={() => toggleLanguage('cpp')}
                    className="h-4 w-4 text-indigo-600 focus:ring-indigo-500"
                  />
                  <span>C++</span>
                </label>
              </div>
              
              <button 
                onClick={generateCode}
                disabled={selectedLanguages.length === 0}
                className={`w-full py-2 px-4 font-medium rounded-md transition-colors duration-200 
                  ${selectedLanguages.length > 0 
                    ? 'bg-indigo-600 hover:bg-indigo-700 text-white' 
                    : 'bg-gray-200 text-gray-500 cursor-not-allowed'}`}
              >
                Generate Code
              </button>
            </>
          ) : (
            <>
              <div className="flex items-center justify-between mb-2">
                <h4 className="text-lg font-medium text-gray-700">Generated Code:</h4>
                <button 
                  onClick={copyCode}
                  className="flex items-center text-gray-600 hover:text-gray-900 transition-colors duration-200"
                >
                  {copied ? <Check size={20} className="text-green-600" /> : <Copy size={20} />}
                  <span className="ml-1">{copied ? 'Copied!' : 'Copy Code'}</span>
                </button>
              </div>
              
              <div className="bg-gray-800 rounded-md text-white p-4 max-h-[500px] overflow-auto">
                <pre className="font-mono text-sm">{generatedCode}</pre>
              </div>
              
              <button 
                onClick={() => setGeneratedCode('')}
                className="mt-4 w-full py-2 px-4 bg-gray-200 text-gray-700 font-medium rounded-md hover:bg-gray-300 transition-colors duration-200"
              >
                Generate Different Code
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default CodeGenerator;