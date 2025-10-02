import React, { useState } from 'react';
import { X, Database } from 'lucide-react';

interface QueryToolProps {
  onClose: () => void;
  jsonData: any[];
}

const QueryTool: React.FC<QueryToolProps> = ({ onClose, jsonData }) => {
  const [query, setQuery] = useState('');
  const [queryType, setQueryType] = useState<'mongo' | 'mysql' | ''>('');
  const [results, setResults] = useState<any>(null);
  const [error, setError] = useState('');

  const runMongoQuery = () => {
    setQueryType('mongo');
    setError('');
    
    if (!query.trim()) {
      setError('Please enter a MongoDB query');
      return;
    }
    
    if (!jsonData || !jsonData.length) {
      setError('No JSON data available to query');
      return;
    }
    
    try {
      let result = null;
      
      // Basic MongoDB query execution (simulating .find())
      if (query.toLowerCase().includes("find(")) {
        const match = query.match(/find\((.*)\)/);
        if (match) {
          try {
            const filter = JSON.parse(match[1]);
            result = jsonData.filter(item =>
              Object.keys(filter).every(key => item[key] == filter[key])
            );
          } catch (e) {
            throw new Error('Invalid find() filter: ' + (e instanceof Error ? e.message : 'Parse error'));
          }
        } else {
          throw new Error('Invalid find() syntax');
        }
      }
      // Handle update queries
      else if (query.startsWith("update(") || query.startsWith("updateMany(")) {
        const matchUpdate = query.match(/update(?:Many)?\((.*?),\s*(.*?)\)/);
        if (matchUpdate) {
          try {
            const filter = JSON.parse(matchUpdate[1]);
            const update = JSON.parse(matchUpdate[2]);
            
            if (!update.$set) {
              throw new Error("Invalid update query. Use {$set: {...}} format.");
            }
            
            const oldData = [];
            const updatedData = [];
            
            const modifiedData = jsonData.map(item => {
              if (Object.keys(filter).every(key => item[key] == filter[key])) {
                oldData.push({ ...item });
                const updatedItem = { ...item, ...update.$set };
                updatedData.push(updatedItem);
                return updatedItem;
              }
              return item;
            });
            
            result = {
              old_data: oldData,
              updated_data: updatedData,
            };
          } catch (e) {
            throw new Error('Invalid update parameters: ' + (e instanceof Error ? e.message : 'Parse error'));
          }
        } else {
          throw new Error('Invalid update() syntax');
        }
      }
      // Handle remove queries
      else if (query.includes(".remove(") || query.includes("removeMany(")) {
        const matchRemove = query.match(/(?:db\.\w+\.)?remove(?:Many)?\((\{.*?\})\)/);
        if (matchRemove) {
          try {
            const filter = JSON.parse(matchRemove[1]);
            
            const removedData = jsonData.filter(item =>
              Object.keys(filter).every(key => item[key] == filter[key])
            );
            
            const remainingData = jsonData.filter(item =>
              !Object.keys(filter).every(key => item[key] == filter[key])
            );
            
            result = {
              removed_data: removedData,
              remaining_data: remainingData
            };
            
            if (!result || result.removed_data.length === 0) {
              throw new Error("No matching records found for removal.");
            }
          } catch (e) {
            throw new Error('Invalid remove parameters: ' + (e instanceof Error ? e.message : 'Parse error'));
          }
        } else {
          throw new Error('Invalid remove() syntax');
        }
      }
      // Handle distinct queries
      else if (query.startsWith("distinct(")) {
        const matchDistinct = query.match(/distinct\(["'](\w+)["']\)/);
        if (matchDistinct) {
          const field = matchDistinct[1];
          result = [...new Set(jsonData.map(item => item[field]))];
        } else {
          throw new Error('Invalid distinct() syntax');
        }
      }
      
      if (!result) {
        throw new Error("Unsupported query or invalid syntax.");
      }
      
      setResults(result);
    } catch (e) {
      setError(`Error processing MongoDB query: ${e instanceof Error ? e.message : 'Unknown error'}`);
      setResults(null);
    }
  };

  const runMySQLQuery = () => {
    setQueryType('mysql');
    setError('');
    
    if (!query.trim()) {
      setError('Please enter a MySQL query');
      return;
    }
    
    if (!jsonData || !jsonData.length) {
      setError('No JSON data available to query');
      return;
    }
    
    try {
      let result = null;
      const lowerQuery = query.toLowerCase();
      
      // SELECT query
      if (lowerQuery.startsWith('select')) {
        const selectMatch = lowerQuery.match(/select\s+\*\s+from\s+\w+(?:\s+where\s+(\w+)\s*=\s*['"]?([^'"]+)['"]?)?/i);
        
        if (selectMatch) {
          if (selectMatch[1] && selectMatch[2]) {
            // WHERE clause
            const column = selectMatch[1].toLowerCase();
            const value = selectMatch[2];
            result = jsonData.filter(row => String(row[column]).toLowerCase() === String(value).toLowerCase());
          } else {
            // SELECT all
            result = [...jsonData];
          }
        } else {
          // Check for aggregate functions
          const aggregateMatch = lowerQuery.match(/select\s+(sum|count|avg)\((\w+)\)\s+from/i);
          if (aggregateMatch) {
            const operation = aggregateMatch[1].toLowerCase();
            const field = aggregateMatch[2].toLowerCase();
            
            const values = jsonData.map(row => parseFloat(row[field]) || 0);
            
            switch (operation) {
              case "sum":
                result = { result: values.reduce((acc, val) => acc + val, 0) };
                break;
              case "count":
                result = { result: values.length };
                break;
              case "avg":
                result = { result: values.reduce((acc, val) => acc + val, 0) / values.length };
                break;
            }
          } else {
            // Check for DISTINCT
            const distinctMatch = lowerQuery.match(/select\s+distinct\((\w+)\)\s+from/i);
            if (distinctMatch) {
              const field = distinctMatch[1].toLowerCase();
              result = [...new Set(jsonData.map(row => row[field]))];
            } else {
              throw new Error('Unsupported SELECT query format');
            }
          }
        }
      }
      // UPDATE query
      else if (lowerQuery.startsWith('update')) {
        const updateMatch = lowerQuery.match(/update\s+\w+\s+set\s+(\w+)\s*=\s*['"]?([^'"]+)['"]?\s+where\s+(\w+)\s*=\s*['"]?([^'"]+)['"]?/i);
        
        if (updateMatch) {
          const updateField = updateMatch[1].toLowerCase();
          const newValue = updateMatch[2];
          const conditionField = updateMatch[3].toLowerCase();
          const conditionValue = updateMatch[4];
          
          const updatedRows = jsonData.filter(row => 
            String(row[conditionField]).toLowerCase() === String(conditionValue).toLowerCase()
          );
          
          const updatedData = updatedRows.map(row => ({
            ...row,
            [updateField]: newValue
          }));
          
          result = {
            old_data: updatedRows,
            updated_data: updatedData
          };
        } else {
          throw new Error('Invalid UPDATE query format');
        }
      }
      // DELETE query
      else if (lowerQuery.startsWith('delete')) {
        const deleteMatch = lowerQuery.match(/delete\s+from\s+\w+\s+where\s+(\w+)\s*=\s*['"]?([^'"]+)['"]?/i);
        
        if (deleteMatch) {
          const conditionField = deleteMatch[1].toLowerCase();
          const conditionValue = deleteMatch[2];
          
          const removedRows = jsonData.filter(row => 
            String(row[conditionField]).toLowerCase() === String(conditionValue).toLowerCase()
          );
          
          result = { removed_data: removedRows };
        } else {
          throw new Error('Invalid DELETE query format');
        }
      }
      else {
        throw new Error('Unsupported query type. Use SELECT, UPDATE, or DELETE.');
      }
      
      if (!result || (Array.isArray(result) && result.length === 0)) {
        throw new Error('No matching records found.');
      }
      
      setResults(result);
    } catch (e) {
      setError(`Error processing MySQL query: ${e instanceof Error ? e.message : 'Unknown error'}`);
      setResults(null);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-6xl transform transition-all">
        <div className="flex items-center justify-between p-4 border-b">
          <h3 className="text-xl font-semibold text-gray-900">Database Query Tool</h3>
          <button 
            onClick={onClose}
            className="text-gray-400 hover:text-gray-500 transition-colors duration-200"
          >
            <X size={24} />
          </button>
        </div>
        
        <div className="p-6">
          {error && (
            <div className="mb-4 bg-red-100 border-l-4 border-red-500 text-red-700 p-4 rounded">
              {error}
            </div>
          )}
          
          <div className="flex items-center gap-4 mb-4">
            <textarea
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Enter MongoDB or MySQL query..."
              className="flex-grow p-2 border border-gray-300 rounded-md h-16 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
            />
            
            <div className="flex flex-col sm:flex-row gap-2">
              <button 
                onClick={runMongoQuery}
                className="py-2 px-4 bg-green-600 hover:bg-green-700 text-white font-medium rounded-md transition-colors duration-200 whitespace-nowrap flex items-center justify-center"
              >
                <Database size={16} className="mr-1" />
                Run MongoDB
              </button>
              
              <button 
                onClick={runMySQLQuery}
                className="py-2 px-4 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-md transition-colors duration-200 whitespace-nowrap flex items-center justify-center"
              >
                <Database size={16} className="mr-1" />
                Run MySQL
              </button>
            </div>
          </div>
          
          <div className="bg-gray-50 p-4 rounded-md border border-gray-200 mt-2">
            <h4 className="text-md font-medium text-gray-700 mb-2">
              {queryType === 'mongo' 
                ? 'MongoDB Query Examples:' 
                : queryType === 'mysql'
                ? 'MySQL Query Examples:'
                : 'Query Examples:'}
            </h4>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h5 className="text-sm font-medium text-gray-600 mb-1">MongoDB:</h5>
                <ul className="text-xs text-gray-600 space-y-1">
                  <li className="font-mono bg-gray-100 p-1 rounded">find({'{\"field\":\"value\"}'});</li>
                  <li className="font-mono bg-gray-100 p-1 rounded">update({'{\"field\":\"value\"}'}, {'{\"$set\":{\"field\":\"new_value\"}}'});</li>
                  <li className="font-mono bg-gray-100 p-1 rounded">remove({'{\"field\":\"value\"}'});</li>
                  <li className="font-mono bg-gray-100 p-1 rounded">distinct("field");</li>
                </ul>
              </div>
              
              <div>
                <h5 className="text-sm font-medium text-gray-600 mb-1">MySQL:</h5>
                <ul className="text-xs text-gray-600 space-y-1">
                  <li className="font-mono bg-gray-100 p-1 rounded">SELECT * FROM table WHERE field = 'value'</li>
                  <li className="font-mono bg-gray-100 p-1 rounded">UPDATE table SET field = 'new_value' WHERE id = 10</li>
                  <li className="font-mono bg-gray-100 p-1 rounded">DELETE FROM table WHERE field = 'value'</li>
                  <li className="font-mono bg-gray-100 p-1 rounded">SELECT DISTINCT(field) FROM table</li>
                </ul>
              </div>
            </div>
          </div>
          
          {results && (
            <div className="mt-4">
              <h4 className="text-md font-medium text-gray-700 mb-2">Query Results:</h4>
              
              <div className="max-h-[400px] overflow-auto bg-gray-50 border border-gray-200 rounded-md">
                {/* Different rendering based on result type */}
                {Array.isArray(results) ? (
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-100 sticky top-0">
                      <tr>
                        {results.length > 0 && Object.keys(results[0]).map((key, index) => (
                          <th key={index} className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            {key}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {results.map((item, rowIndex) => (
                        <tr key={rowIndex} className={rowIndex % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                          {Object.values(item).map((value: any, cellIndex) => (
                            <td key={cellIndex} className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                              {typeof value === 'object' ? JSON.stringify(value) : String(value)}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                ) : (
                  <pre className="p-4 text-sm overflow-auto">{JSON.stringify(results, null, 2)}</pre>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default QueryTool;