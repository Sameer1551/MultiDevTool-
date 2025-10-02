import React, { useState, useEffect, useRef } from 'react';
import { Download, Table, Code } from 'lucide-react';

interface JSONEditorProps {
  tabId: number;
  onDataChange?: (data: any, jsonInput?: string) => void;
  refreshTrigger?: { tabId: number; timestamp: number } | null;
  initialData?: any[];
  initialJsonInput?: string;
}

const JSONEditor: React.FC<JSONEditorProps> = ({
  tabId,
  onDataChange,
  refreshTrigger,
  initialData,
  initialJsonInput,
}) => {
  const [jsonInput, setJsonInput] = useState(initialJsonInput || '');
  const [jsonData, setJsonData] = useState<any[]>(initialData || []);
  const [isGridView, setIsGridView] = useState(true);
  const [headers, setHeaders] = useState<string[]>([]);
  const [errorMessage, setErrorMessage] = useState('');
  const [leftWidth, setLeftWidth] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  // Clear error message after 5 seconds
  useEffect(() => {
    if (errorMessage) {
      const timer = setTimeout(() => setErrorMessage(''), 5000);
      return () => clearTimeout(timer);
    }
  }, [errorMessage]);

  // Handle refresh trigger to clear the tab's state
  useEffect(() => {
    if (refreshTrigger && refreshTrigger.tabId === tabId) {
      setJsonInput('');
      setJsonData([]);
      setHeaders([]);
      setErrorMessage('');
      if (onDataChange) {
        onDataChange([], '');
      }
    }
  }, [refreshTrigger, tabId, onDataChange]);

  // Sync state with props when switching tabs
  useEffect(() => {
    setJsonInput(initialJsonInput || '');
    const data = initialData || [];
    setJsonData(data);
    if (data.length > 0) {
      updateHeadersAndData(data);
    } else {
      setHeaders([]);
    }
  }, [initialData, initialJsonInput]);

  // ENHANCED: Advanced JSON validation with stricter checks
  const validateJSON = (input: string): { isValid: boolean; error?: string } => {
    if (!input.trim()) {
      return { isValid: true }; // Empty input is valid
    }

    try {
      // Check for common JSON issues before parsing
      const trimmed = input.trim();
      
      // Check for duplicate keys (basic check)
      const duplicateKeyRegex = /"([^"]+)":\s*[^,}]+\s*,\s*"\1":/g;
      if (duplicateKeyRegex.test(trimmed)) {
        return { isValid: false, error: 'Duplicate keys detected in JSON' };
      }

      // Check for invalid escape sequences
      const invalidEscapeRegex = /\\(?!["\\/bfnrt]|u[0-9a-fA-F]{4})/g;
      if (invalidEscapeRegex.test(trimmed)) {
        return { isValid: false, error: 'Invalid escape sequences detected' };
      }

      // Check for trailing commas
      const trailingCommaRegex = /,\s*[}\]]/g;
      if (trailingCommaRegex.test(trimmed)) {
        return { isValid: false, error: 'Trailing commas detected' };
      }

      // Try to parse the JSON
      const parsed = JSON.parse(input);
      return { isValid: true };
    } catch (err) {
      return { 
        isValid: false, 
        error: `Invalid JSON: ${err instanceof Error ? err.message : 'Unknown error'}` 
      };
    }
  };

  // ENHANCED: Universal function to flatten nested objects with improved array handling
  const flattenObject = (obj: any, prefix = '', maxDepth = 10, currentDepth = 0): Record<string, any> => {
    // Prevent infinite recursion
    if (currentDepth >= maxDepth) {
      return { [prefix || 'value']: '[Max Depth Reached]' };
    }

    if (obj === null || typeof obj !== 'object') {
      return { [prefix || 'value']: obj };
    }

    const result: Record<string, any> = {};

    if (Array.isArray(obj)) {
      // Handle arrays more intelligently
      obj.forEach((item, index) => {
        const arrayPrefix = prefix ? `${prefix}[${index}]` : `[${index}]`;
        if (typeof item === 'object' && item !== null) {
          Object.assign(result, flattenObject(item, arrayPrefix, maxDepth, currentDepth + 1));
        } else {
          result[arrayPrefix] = item;
        }
      });
      
      // Also add a summary of the array
      if (obj.length > 0) {
        result[prefix ? `${prefix}.length` : 'length'] = obj.length;
        result[prefix ? `${prefix}.type` : 'type'] = 'array';
      }
    } else {
      // Handle objects
      Object.keys(obj).forEach(key => {
        const newPrefix = prefix ? `${prefix}.${key}` : key;
        const value = obj[key];
        
        if (typeof value === 'object' && value !== null) {
          if (Array.isArray(value)) {
            // Handle arrays within objects
            if (value.length === 0) {
              result[newPrefix] = '[]';
            } else if (value.length === 1) {
              // Single item array - flatten it
              Object.assign(result, flattenObject(value[0], newPrefix, maxDepth, currentDepth + 1));
            } else {
              // Multiple items - create indexed entries
              value.forEach((item, index) => {
                const itemPrefix = `${newPrefix}[${index}]`;
                if (typeof item === 'object' && item !== null) {
                  Object.assign(result, flattenObject(item, itemPrefix, maxDepth, currentDepth + 1));
                } else {
                  result[itemPrefix] = item;
                }
              });
              // Add array metadata
              result[`${newPrefix}.length`] = value.length;
              result[`${newPrefix}.type`] = 'array';
            }
          } else {
            // Nested object
            Object.assign(result, flattenObject(value, newPrefix, maxDepth, currentDepth + 1));
          }
        } else {
          result[newPrefix] = value;
        }
      });
    }

    return result;
  };

  // ENHANCED: Improved data type detection and formatting
  const detectAndFormatValue = (value: any): { formatted: React.ReactNode; type: string } => {
    if (value === null) return { formatted: '', type: 'null' };
    if (value === undefined) return { formatted: '', type: 'undefined' };

    // Detect and format dates
    if (typeof value === 'string') {
      // ISO date detection
      if (/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}/.test(value)) {
        try {
          const date = new Date(value);
          if (!isNaN(date.getTime())) {
            return {
              formatted: (
                <span>
                  {value}
                  <span className="block text-blue-600 text-xs font-medium">
                    ({date.toLocaleString()})
                  </span>
                </span>
              ),
              type: 'date'
            };
          }
        } catch (e) {
          // Not a valid date, continue with string handling
        }
      }
      
      // Unix timestamp detection
      if (/^\d{10}$/.test(value)) {
        const date = new Date(parseInt(value) * 1000);
        if (!isNaN(date.getTime())) {
          return {
            formatted: (
              <span>
                {value}
                <span className="block text-blue-600 text-xs font-medium">
                  ({date.toLocaleString()})
                </span>
              </span>
            ),
            type: 'timestamp'
          };
        }
      }
      
      // MongoDB ObjectID detection
      if (/^[0-9a-fA-F]{24}$/.test(value)) {
        try {
          const date = new Date(parseInt(value.substring(0, 8), 16) * 1000);
          return {
            formatted: (
              <span>
                {value}
                <span className="block text-blue-600 text-xs font-medium">
                  ({date.toLocaleString()})
                </span>
              </span>
            ),
            type: 'objectid'
          };
        } catch (e) {
          // Not a valid ObjectID, continue with string handling
        }
      }
      
      return { formatted: value, type: 'string' };
    }

    // Boolean detection and formatting
    if (typeof value === 'boolean') {
      return {
        formatted: (
          <span className={value ? 'text-green-600 font-bold' : 'text-red-600 font-bold'}>
            {String(value)}
          </span>
        ),
        type: 'boolean'
      };
    }

    // Number detection and formatting
    if (typeof value === 'number') {
      if (isNaN(value)) {
        return { formatted: 'NaN', type: 'nan' };
      }
      if (!isFinite(value)) {
        return { formatted: value > 0 ? '∞' : '-∞', type: 'infinity' };
      }
      return { formatted: value, type: 'number' };
    }

    // Array detection
    if (Array.isArray(value)) {
      return {
        formatted: (
          <pre className="text-xs bg-gray-100 p-1 rounded">
            <code>{JSON.stringify(value, null, 2)}</code>
          </pre>
        ),
        type: 'array'
      };
    }

    // Object detection
    if (typeof value === 'object') {
      return {
        formatted: (
          <pre className="text-xs bg-gray-100 p-1 rounded">
            <code>{JSON.stringify(value, null, 2)}</code>
          </pre>
        ),
        type: 'object'
      };
    }

    return { formatted: String(value), type: 'unknown' };
  };

  // ENHANCED: Universal function to handle all JSON formats (arrays, objects, wrapper objects)
  const updateHeadersAndData = (data: any, input?: string) => {
    let processedData: any[] = [];
    let headers: string[] = [];

    // Handle different JSON structures
    if (Array.isArray(data)) {
      // Direct array - process normally
      if (data.length === 0) {
        setJsonData([]);
        setHeaders([]);
        if (input !== undefined && onDataChange) onDataChange([], input);
        return;
      }

      const allKeys = new Set<string>();
      processedData = data.map(item => {
        const flatItem = flattenObject(item);
        Object.keys(flatItem).forEach(key => allKeys.add(key));
        return flatItem;
      });

      headers = Array.from(allKeys).sort((a, b) => {
        const aDepth = (a.match(/\./g) || []).length;
        const bDepth = (b.match(/\./g) || []).length;
        if (aDepth !== bDepth) return aDepth - bDepth;
        return a.localeCompare(b);
      });
    } else if (typeof data === 'object' && data !== null) {
      // Handle single object or wrapper object
      const result = processObjectToTable(data);
      processedData = result.data;
      headers = result.headers;
    } else {
      // Invalid data type
      setJsonData([]);
      setHeaders([]);
      if (input !== undefined && onDataChange) onDataChange([], input);
      return;
    }

    setHeaders(headers);
    setJsonData(processedData);
    if (input !== undefined && onDataChange) {
      onDataChange(processedData, input);
    }
  };

  // NEW: Process objects into table format based on structure
  const processObjectToTable = (obj: any): { data: any[], headers: string[] } => {
    // Check for common wrapper patterns
    if (obj.system_config) {
      return processSystemConfig(obj.system_config);
    } else if (obj.event_log) {
      return processEventLog(obj.event_log);
    } else if (obj.currency_code || obj.currency_name) {
      return processCurrencyInfo(obj);
    } else if (obj.products) {
      return processProducts(obj.products);
    } else if (obj.inventory) {
      return processInventory(obj.inventory);
    } else if (obj.company_profile) {
      return processCompanyProfile(obj.company_profile);
    } else if (obj.users) {
      return processUsers(obj.users);
    } else {
      // Generic object processing
      return processGenericObject(obj);
    }
  };

  // Process system_config nested structure
  const processSystemConfig = (config: any): { data: any[], headers: string[] } => {
    const data: any[] = [];
    const headers = ['Category', 'Key', 'Value'];

    Object.keys(config).forEach(category => {
      const categoryData = config[category];
      if (typeof categoryData === 'object' && categoryData !== null) {
        Object.keys(categoryData).forEach(key => {
          const value = categoryData[key];
          if (Array.isArray(value)) {
            data.push({
              Category: category,
              Key: key,
              Value: value.join(', ')
            });
          } else if (typeof value === 'object' && value !== null) {
            // Handle nested objects like user_profiles
            Object.keys(value).forEach(subKey => {
              data.push({
                Category: category,
                Key: `${key}.${subKey}`,
                Value: value[subKey]
              });
            });
          } else {
            data.push({
              Category: category,
              Key: key,
              Value: value
            });
          }
        });
      }
    });

    return { data, headers };
  };

  // Process event_log mixed array
  const processEventLog = (eventLog: any[]): { data: any[], headers: string[] } => {
    const data: any[] = [];
    const headers = ['Timestamp', 'Event', 'User ID', 'Endpoint', 'Status'];

    eventLog.forEach(item => {
      if (typeof item === 'string') {
        data.push({
          'Timestamp': 'N/A',
          'Event': item,
          'User ID': 'N/A',
          'Endpoint': 'N/A',
          'Status': 'N/A'
        });
      } else if (typeof item === 'object' && item !== null) {
        data.push({
          'Timestamp': item.timestamp || 'N/A',
          'Event': item.event || 'N/A',
          'User ID': item.user_id || 'N/A',
          'Endpoint': item.endpoint || 'N/A',
          'Status': item.status || 'N/A'
        });
      }
    });

    return { data, headers };
  };

  // Process currency info flat object
  const processCurrencyInfo = (currency: any): { data: any[], headers: string[] } => {
    const data: any[] = [];
    const headers = ['Key', 'Value'];

    Object.keys(currency).forEach(key => {
      data.push({
        Key: key,
        Value: currency[key]
      });
    });

    return { data, headers };
  };

  // Process products array
  const processProducts = (products: any[]): { data: any[], headers: string[] } => {
    const data: any[] = [];
    const headers = ['ID', 'Name', 'Category', 'Price', 'In Stock', 'Ratings'];

    products.forEach(product => {
      data.push({
        ID: product.id,
        Name: product.name,
        Category: product.category,
        Price: product.price,
        'In Stock': product.inStock,
        Ratings: Array.isArray(product.ratings) ? product.ratings.join(', ') : product.ratings
      });
    });

    return { data, headers };
  };

  // Process inventory object with book keys
  const processInventory = (inventory: any): { data: any[], headers: string[] } => {
    const data: any[] = [];
    const headers = ['Book ID', 'Title', 'Author', 'Year', 'Genre', 'Stock'];

    Object.keys(inventory).forEach(bookId => {
      const book = inventory[bookId];
      data.push({
        'Book ID': bookId,
        Title: book.title,
        Author: book.author,
        Year: book.year,
        Genre: book.genre,
        Stock: book.stock
      });
    });

    return { data, headers };
  };

  // Process company profile complex structure
  const processCompanyProfile = (profile: any): { data: any[], headers: string[] } => {
    const data: any[] = [];
    const headers = ['Department', 'Employee ID', 'Name', 'Role', 'Active'];

    if (profile.departments && Array.isArray(profile.departments)) {
      profile.departments.forEach((dept: any) => {
        if (dept.employees && Array.isArray(dept.employees)) {
          dept.employees.forEach((emp: any) => {
            data.push({
              Department: dept.dept_name,
              'Employee ID': emp.employee_id,
              Name: emp.name,
              Role: emp.role,
              Active: emp.active
            });
          });
        }
      });
    }

    return { data, headers };
  };

  // Process users array with nested profile data
  const processUsers = (users: any[]): { data: any[], headers: string[] } => {
    const data: any[] = [];
    const headers = [
      'ID', 
      'Name', 
      'Email', 
      'Profile Age', 
      'Profile Location', 
      'Profile Preferences Theme', 
      'Profile Preferences Notifications', 
      'Profile Preferences Language', 
      'Roles', 
      'Created At', 
      'Is Active'
    ];

    users.forEach(user => {
      data.push({
        ID: user.id,
        Name: user.name,
        Email: user.email,
        'Profile Age': user.profile?.age || '',
        'Profile Location': user.profile?.location || '',
        'Profile Preferences Theme': user.profile?.preferences?.theme || '',
        'Profile Preferences Notifications': user.profile?.preferences?.notifications || '',
        'Profile Preferences Language': user.profile?.preferences?.language || '',
        Roles: Array.isArray(user.roles) ? user.roles.join(', ') : user.roles || '',
        'Created At': user.createdAt || '',
        'Is Active': user.isActive
      });
    });

    return { data, headers };
  };

  // Process generic object
  const processGenericObject = (obj: any): { data: any[], headers: string[] } => {
    const flattened = flattenObject(obj);
    const data: any[] = [];
    const headers = ['Key', 'Value'];

    Object.keys(flattened).forEach(key => {
      data.push({
        Key: key,
        Value: Array.isArray(flattened[key]) ? JSON.stringify(flattened[key]) : flattened[key]
      });
    });

    return { data, headers };
  };

  // ENHANCED: Improved object to key-value pairs conversion
  const convertObjectToKeyValuePairs = (obj: any): any[] => {
    const result: any[] = [];
    
    // Handle different object structures with improved logic
    if (obj.system_config) {
      const config = obj.system_config;
      Object.keys(config).forEach(category => {
        const categoryData = config[category];
        if (typeof categoryData === 'object' && categoryData !== null) {
          Object.keys(categoryData).forEach(key => {
            result.push({
              Category: category,
              Key: key,
              Value: Array.isArray(categoryData[key]) ? categoryData[key].join(', ') : categoryData[key]
            });
          });
        } else {
          result.push({
            Category: category,
            Key: '',
            Value: categoryData
          });
        }
      });
    } else if (obj.inventory) {
      const inventory = obj.inventory;
      Object.keys(inventory).forEach(bookId => {
        const book = inventory[bookId];
        result.push({
          'Book ID': bookId,
          Title: book.title,
          Author: book.author,
          Year: book.year,
          Genre: book.genre,
          Stock: book.stock
        });
      });
    } else if (obj.company_profile) {
      const profile = obj.company_profile;
      if (profile.departments && Array.isArray(profile.departments)) {
        profile.departments.forEach((dept: any) => {
          if (dept.employees && Array.isArray(dept.employees)) {
            dept.employees.forEach((emp: any) => {
              result.push({
                Department: dept.dept_name,
                'Employee ID': emp.employee_id,
                Name: emp.name,
                Role: emp.role,
                Active: emp.active
              });
            });
          }
        });
      }
    } else {
      // Enhanced generic conversion
      const flattened = flattenObject(obj);
      Object.keys(flattened).forEach(key => {
        result.push({
          Key: key,
          Value: Array.isArray(flattened[key]) ? JSON.stringify(flattened[key]) : flattened[key]
        });
      });
    }
    
    return result;
  };

  // ENHANCED: Improved function to find and process tabular data with better array detection
  // ENHANCED: Universal function to process any JSON structure
  const findAndProcessTabularData = (input: string, isManualAction: boolean) => {
    if (!input.trim()) {
      updateHeadersAndData([], input);
      setErrorMessage('');
      return;
    }

    // Validate JSON first
    const validation = validateJSON(input);
    if (!validation.isValid) {
      if (isManualAction) {
        setErrorMessage(validation.error || 'Invalid JSON');
      }
      updateHeadersAndData([], input);
      return;
    }

    try {
      const parsed = JSON.parse(input);
      // Pass the parsed object directly to updateHeadersAndData
      // It will handle arrays, objects, and wrapper objects automatically
      updateHeadersAndData(parsed, input);
      setErrorMessage('');
    } catch (error) {
      if (isManualAction) {
        setErrorMessage('Invalid JSON format');
      }
      updateHeadersAndData([], input);
    }
  };

  const handleJsonChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const inputValue = e.target.value;
    setJsonInput(inputValue);
    findAndProcessTabularData(inputValue, false); // Auto-parse silently
  };

  const handleParseButtonClick = () => {
    findAndProcessTabularData(jsonInput, true); // Parse with error feedback
    setIsGridView(true); // Switch to grid view on successful parse
  };

  // ENHANCED: Improved CSV cell escaping logic
  const escapeCsvCell = (value: any): string => {
    if (value == null) return '';
    const str = String(value);
    // Enhanced escaping for special characters
    if (str.includes(',') || str.includes('"') || str.includes('\n') || str.includes('\r') || str.includes('\t')) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  };

  const downloadCSV = () => {
    if (!jsonData.length) {
      setErrorMessage('No data to export');
      return;
    }
    
    const csvRows = [];
    csvRows.push(['Sr. No', ...headers].map(escapeCsvCell).join(','));

    jsonData.forEach((row, index) => {
      const values = [
        index + 1,
        ...headers.map(header => row[header] || ''),
      ];
      csvRows.push(values.map(escapeCsvCell).join(','));
    });

    const blob = new Blob([csvRows.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `data-export-tab${tabId}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };
  
  // ENHANCED: Improved value formatting with better type detection
  const formatValue = (value: any): React.ReactNode => {
    const { formatted } = detectAndFormatValue(value);
    return formatted;
  };

  // Drag handlers
  const onMouseDown = () => {
    isDragging.current = true;
    document.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseup', onMouseUp);
  };
  const onMouseMove = (e: MouseEvent) => {
    if (!isDragging.current || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    let newWidth = ((e.clientX - rect.left) / rect.width) * 100;
    if (newWidth < 20) newWidth = 20;
    if (newWidth > 80) newWidth = 80;
    setLeftWidth(newWidth);
  };
  const onMouseUp = () => {
    isDragging.current = false;
    document.removeEventListener('mousemove', onMouseMove);
    document.removeEventListener('mouseup', onMouseUp);
  };

  return (
    <div className="flex flex-col h-full">
      {errorMessage && (
        <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-2 mb-2 rounded">
          {errorMessage}
        </div>
      )}

      <div className="mb-3 flex items-center justify-center space-x-2">
        <button
          onClick={handleParseButtonClick}
          className="flex items-center bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-2 rounded"
        >
          <Table size={18} className="mr-1" /> Parse to Grid
        </button>
        <button
          onClick={() => setIsGridView(!isGridView)}
          disabled={!jsonData.length}
          className="flex items-center bg-gray-500 hover:bg-gray-600 text-white px-3 py-2 rounded disabled:opacity-50"
        >
          {isGridView ? <Code size={18} className="mr-1" /> : <Table size={18} className="mr-1" />}
          {isGridView ? 'View as JSON' : 'View as Grid'}
        </button>
        <button
          onClick={downloadCSV}
          disabled={!jsonData.length}
          className="flex items-center bg-green-600 hover:bg-green-700 text-white px-3 py-2 rounded disabled:opacity-50"
        >
          <Download size={18} className="mr-1" /> Download CSV
        </button>
      </div>

      <div ref={containerRef} className="flex h-[600px] select-none border border-slate-200 rounded-md shadow-sm">
        <div className="flex flex-col bg-slate-50 p-2 border-r border-slate-200" style={{ width: `${leftWidth}%` }}>
          <h2 className="bg-slate-200 text-slate-700 font-medium mb-2 p-2 rounded">JSON Input</h2>
          <textarea
            value={jsonInput}
            onChange={handleJsonChange}
            placeholder="Paste your JSON here..."
            className="w-full flex-grow p-3 font-mono text-sm outline-none resize-none bg-white rounded"
          />
        </div>
        
        <div onMouseDown={onMouseDown} className="w-1.5 cursor-col-resize bg-slate-300 hover:bg-slate-400" />
        
        <div className="flex flex-col bg-slate-50 p-2 overflow-hidden" style={{ width: `${100 - leftWidth}%` }}>
          <h2 className="bg-slate-200 text-slate-700 font-medium mb-2 p-2 rounded">
            {isGridView ? 'Grid View' : 'JSON Output View'}
          </h2>
          <div className="w-full overflow-auto flex-grow bg-white rounded">
            {jsonData.length > 0 ? (
              isGridView ? (
                <table className="w-full border-collapse">
                  <thead className="sticky top-0 bg-gray-100 z-10">
                    <tr>
                      <th className="border p-2 bg-slate-200">Sr.</th>
                      {headers.map(header => (
                        <th key={header} className="border p-2 bg-slate-200 whitespace-nowrap">{header}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {jsonData.map((row, rowIndex) => {
                      return (
                        <tr key={rowIndex} className="hover:bg-blue-50">
                          <td className="border p-2 text-center font-medium">{rowIndex + 1}</td>
                          {headers.map(header => (
                            <td key={header} className="border p-2 align-top text-sm">
                              {formatValue(row[header])}
                            </td>
                          ))}
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              ) : (
                <pre className="p-4 text-sm">
                  <code>{JSON.stringify(jsonData, null, 2)}</code>
                </pre>
              )
            ) : (
              <div className="flex items-center justify-center h-full text-slate-500">
                Grid view will appear here after parsing valid JSON.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default JSONEditor;
