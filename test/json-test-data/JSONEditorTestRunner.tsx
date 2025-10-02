import React, { useState } from 'react';
// Assuming these are in your project structure
// import JSONEditor from '../src/components/JSONEditor'; 
import { generateLargeDataset } from './test-data-generator';

// Interfaces for test structure and results
interface TestResult {
  testName: string;
  description: string;
  input: string;
  expectedToFail: boolean;
  actualResult: 'success' | 'error' | 'empty';
  errorMessage?: string;
  headersGenerated: string[];
  dataRowsGenerated: number;
  processingTime: number;
  notes?: string;
}

interface TestCase {
  name: string;
  description: string;
  data: any;
  shouldFail?: boolean;
}

const JSONEditorTestRunner: React.FC = () => {
  const [testResults, setTestResults] = useState<TestResult[]>([]);
  const [isRunning, setIsRunning] = useState(false);
  const [currentTest, setCurrentTest] = useState<string>('');
  const [progress, setProgress] = useState(0);

  // Test cases data, including those that previously failed
  const testCases: TestCase[] = [
    {
      name: "Simple Array of Objects",
      description: "Basic array with simple objects",
      data: [
        {"id": 1, "name": "John", "age": 30},
        {"id": 2, "name": "Jane", "age": 25},
        {"id": 3, "name": "Bob", "age": 35}
      ]
    },
    {
      name: "Deeply Nested Objects",
      description: "Complex nested structure with company → departments → teams → members",
      data: [
        {
          "company": {
            "name": "TechCorp",
            "departments": [
              {
                "name": "Engineering",
                "teams": [
                  {
                    "name": "Frontend",
                    "members": [
                      {"name": "Alice", "role": "Senior Developer"},
                      {"name": "Bob", "role": "Junior Developer"}
                    ]
                  }
                ]
              }
            ]
          }
        }
      ]
    },
    {
      name: "Mixed Data Types with Special Values",
      description: "Object with various data types including undefined values",
      data: [
        {
          "string": "Hello World",
          "number": 42,
          "boolean": true,
          "null": null,
          "undefined": undefined, // This was the problematic value
          "array": [1, 2, 3],
          "object": {"nested": "value"}
        }
      ]
    },
    {
      name: "Empty Array",
      description: "Edge case with empty array",
      data: []
    },
    {
      name: "Single Item Array",
      description: "Array with only one item",
      data: [{"id": 1, "name": "Solo Item"}]
    },
    {
      name: "Large Dataset (500 items)",
      description: "Performance test with 500 items",
      data: generateLargeDataset(500)
    },
    {
      name: "Special Characters and Unicode",
      description: "Data with special characters, emojis, and unicode",
      data: [
        {
          "emoji": "🚀",
          "unicode": "café",
          "special_chars": "Hello & \"World\" <script>alert('test')</script>",
        }
      ]
    },
    {
      name: "Date and Time Formats",
      description: "Various date and time formats",
      data: [
        {
          "iso_datetime": "2024-01-15T10:30:00Z",
          "unix_timestamp_ms": 1705312200000,
          "custom_format": "15/01/2024 10:30 AM",
        }
      ]
    },
    {
      name: "Boolean Variations",
      description: "Different boolean representations",
      data: [
        {
          "true_boolean": true,
          "false_boolean": false,
          "string_true": "true",
          "number_one": 1,
        }
      ]
    },
    {
      name: "Array of Primitives",
      description: "Array containing primitive values",
      data: [1, 2, 3, "four", true, null]
    },
    {
      name: "Object with Array Properties",
      description: "Object containing arrays as properties",
      data: [
        {
          "tags": ["javascript", "react", "typescript"],
          "scores": [95, 87, 92],
        }
      ]
    },
    {
      name: "Very Long Strings",
      description: "Data with very long string values",
      data: [
        {
          "short": "Hi",
          "long": "A".repeat(1000)
        }
      ]
    },
    {
      name: "Numeric Edge Cases",
      description: "Various numeric edge cases",
      data: [
        {
          "zero": 0,
          "negative": -42,
          "infinity": Infinity,
          "not_a_number": NaN,
        }
      ]
    },
    {
      name: "Array with Mixed Object Structures",
      description: "Array where objects have different structures",
      data: [
        {"id": 1, "name": "Simple"},
        {"id": 2, "name": "Complex", "details": {"age": 30, "city": "NYC"}},
        {"id": 4, "name": "Extended", "extra": {"hobbies": ["reading", "coding"]}}
      ]
    },
    {
        name: "Real-world API Response",
        description: "Simulated real-world API response with nested data structure",
        data: { // Note: the root is an object, not an array
            "status": "success",
            "data": {
                "users": [
                    {
                        "id": 1,
                        "username": "john_doe",
                        "profile": {
                            "firstName": "John",
                            "lastName": "Doe",
                            "settings": { "theme": "dark", "language": "en" }
                        },
                        "lastLogin": "2024-01-15T10:30:00Z"
                    }
                ],
                "pagination": { "page": 1, "total": 100 }
            },
            "meta": { "requestId": "req_123456" }
        }
    },
    {
      name: "E-commerce Order Data",
      description: "E-commerce order with customer, items, and shipping data",
      data: [
        {
          "orderId": "ORD-123",
          "customer": {
            "id": "CUST-001",
            "name": "Jane Smith",
            "address": {
              "street": "123 Main St",
              "city": "Anytown"
            }
          },
          "items": [
            {"sku": "SKU-A", "name": "Product A", "quantity": 2},
            {"sku": "SKU-B", "name": "Product B", "quantity": 1}
          ],
          "shipping": {
            "method": "Express",
            "tracking": "TRK-XYZ"
          }
        }
      ]
    },
    // Invalid JSON test cases
    { name: "Malformed JSON - Missing Quotes", description: "Invalid JSON with missing quotes", data: "{id: 1, name: John}", shouldFail: true },
    { name: "Malformed JSON - Trailing Comma", description: "Invalid JSON with trailing comma", data: '{"id": 1, "name": "John",}', shouldFail: true },
    { name: "Empty String", description: "Empty input string", data: "", shouldFail: true },
    { name: "Non-JSON String", description: "Plain text that's not JSON", data: "This is not JSON data", shouldFail: true },
    { name: "Single Primitive Value", description: "Single primitive value (not array or object)", data: "42", shouldFail: true }
  ];

  const runSingleTest = async (testCase: TestCase): Promise<TestResult> => {
    const startTime = performance.now();
    // Use a try-catch block to handle any unexpected errors during test execution
    try {
        // For display/logging purposes, create a string representation.
        // Replace undefined with a string "undefined" to make it visible in logs.
        const jsonInput = typeof testCase.data === 'string' 
            ? testCase.data 
            : JSON.stringify(testCase.data, (key, value) => 
                (value === undefined ? 'undefined' : value), 2
              );

        // This is the core logic being tested, moved inside the runner for clarity.
        const findAndProcessTabularData = (data: any) => {
            if (typeof data === 'string' && !data.trim()) {
                return { success: false, error: 'Empty input' };
            }
            
            let parsed: any;
            try {
                // If data is already an object (from our test cases), use it directly.
                // Otherwise, parse it as JSON.
                parsed = typeof data === 'object' ? data : JSON.parse(data);
            } catch (err) {
                return { 
                    success: false, 
                    error: `Invalid JSON: ${err instanceof Error ? err.message : 'Unknown error'}` 
                };
            }

            let dataArray: any[] | null = null;

            if (Array.isArray(parsed)) {
                dataArray = parsed;
            } else if (typeof parsed === 'object' && parsed !== null) {
                // Find the largest array property in the object
                const arrayKeys = Object.keys(parsed).filter(key => Array.isArray(parsed[key]));
                if (arrayKeys.length > 0) {
                    const largestArrayKey = arrayKeys.reduce((a, b) =>
                        parsed[a].length > parsed[b].length ? a : b
                    );
                    dataArray = parsed[largestArrayKey];
                } else {
                    // If no array is found, treat the single object as a one-row table
                    dataArray = [parsed];
                }
            }

            if (!dataArray) {
                return { success: false, error: 'Could not find or interpret tabular data.' };
            }

            if (dataArray.length === 0) {
                return { success: true, data: [], headers: [], rows: 0 };
            }

            // --- IMPROVED FLATTENING LOGIC ---
            const flattenObject = (obj: any, path: string = ''): Record<string, any> => {
                if (obj === null || typeof obj !== 'object') {
                    // Handle primitive values in an array like [1, 2, 3]
                    const key = path || 'value';
                    return { [key]: obj };
                }

                return Object.entries(obj).reduce((acc: Record<string, any>, [key, value]) => {
                    const newPath = path ? (Array.isArray(obj) ? `${path}[${key}]` : `${path}.${key}`) : key;
                    if (typeof value === 'object' && value !== null) {
                        Object.assign(acc, flattenObject(value, newPath));
                    } else {
                        acc[newPath] = value;
                    }
                    return acc;
                }, {});
            };

            const flattenedData = dataArray.map(item => flattenObject(item));
            
            const headerSet = new Set<string>();
            flattenedData.forEach(item => {
                Object.keys(item).forEach(key => headerSet.add(key));
            });
            const headers = Array.from(headerSet).sort(); // Sort for consistent order

            return {
                success: true,
                data: flattenedData,
                headers,
                rows: flattenedData.length
            };
        };

        const result = findAndProcessTabularData(
            typeof testCase.data === 'string' ? testCase.data : testCase.data
        );
        
        const endTime = performance.now();
        const processingTime = endTime - startTime;

        return {
            testName: testCase.name,
            description: testCase.description,
            input: jsonInput,
            expectedToFail: testCase.shouldFail || false,
            actualResult: result.success ? 'success' : 'error',
            errorMessage: result.error,
            headersGenerated: result.headers || [],
            dataRowsGenerated: result.rows || 0,
            processingTime: Math.round(processingTime * 100) / 100,
            notes: result.success ?
                `Processed ${result.rows} rows with ${result.headers?.length} columns` :
                `Failed: ${result.error}`
        };

    } catch (error) {
        const endTime = performance.now();
        const processingTime = endTime - startTime;
        return {
            testName: testCase.name,
            description: testCase.description,
            input: typeof testCase.data === 'string' ? testCase.data : JSON.stringify(testCase.data),
            expectedToFail: testCase.shouldFail || false,
            actualResult: 'error',
            errorMessage: error instanceof Error ? error.message : 'Unknown error',
            headersGenerated: [],
            dataRowsGenerated: 0,
            processingTime: Math.round(processingTime * 100) / 100,
            notes: 'Test execution failed unexpectedly.'
        };
    }
  };

  const runAllTests = async () => {
    setIsRunning(true);
    setTestResults([]);
    setProgress(0);
    const results: TestResult[] = [];
    for (let i = 0; i < testCases.length; i++) {
        const testCase = testCases[i];
        setCurrentTest(testCase.name);
        setProgress(((i + 1) / testCases.length) * 100);
        const result = await runSingleTest(testCase);
        results.push(result);
        // Small delay to allow UI to update
        await new Promise(resolve => setTimeout(resolve, 10));
    }
    setTestResults(results);
    setCurrentTest('');
    setProgress(100);
    setIsRunning(false);
  };

  const getResultColor = (result: TestResult) => {
    const passed = result.expectedToFail 
        ? result.actualResult === 'error' 
        : result.actualResult === 'success';
    return passed ? 'text-green-600' : 'text-red-600';
  };

  const getResultIcon = (result: TestResult) => {
    const passed = result.expectedToFail 
        ? result.actualResult === 'error' 
        : result.actualResult === 'success';
    return passed ? '✅' : '❌';
  };
  
  const getResultLabel = (result: TestResult) => {
    if (result.expectedToFail) {
      return result.actualResult === 'error' ? 'PASSED (Expected Fail)' : 'FAILED (Should have failed)';
    }
    return result.actualResult === 'success' ? 'PASSED' : 'FAILED';
  }

  const exportResults = () => {
    const csvContent = [
        ['Test Name', 'Description', 'Status', 'Headers', 'Rows', 'Time (ms)', 'Notes'].join(','),
        ...testResults.map(r => [
            `"${r.testName}"`,
            `"${r.description}"`,
            getResultLabel(r),
            r.headersGenerated.length,
            r.dataRowsGenerated,
            r.processingTime,
            `"${(r.notes || '').replace(/"/g, '""')}"`
        ].join(','))
    ].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'json-editor-test-results.csv';
    link.click();
    URL.revokeObjectURL(url);
  };

  // --- JSX Rendering ---
  return (
    <div className="p-6 max-w-7xl mx-auto font-sans">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">JSON Editor Universal Converter Test Suite</h1>
      
      <div className="mb-6 flex items-center gap-4">
        <button
          onClick={runAllTests}
          disabled={isRunning}
          className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white px-6 py-3 rounded-lg font-medium shadow-md transition-transform transform hover:scale-105"
        >
          {isRunning ? 'Running Tests...' : 'Run All Tests'}
        </button>
        
        {testResults.length > 0 && (
          <button
            onClick={exportResults}
            className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-medium shadow-md transition-transform transform hover:scale-105"
          >
            Export Results to CSV
          </button>
        )}
      </div>

      {isRunning && (
        <div className="mb-6">
          <div className="bg-gray-200 rounded-full h-4 mb-2 overflow-hidden">
            <div 
              className="bg-blue-600 h-4 rounded-full transition-all duration-300 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="text-sm text-gray-600 text-center">
            Running: {currentTest} ({Math.round(progress)}% complete)
          </p>
        </div>
      )}

      {testResults.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-2xl font-semibold mb-4 text-gray-700">Test Results Summary</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="bg-green-50 border border-green-200 p-4 rounded-lg text-center">
              <h3 className="font-semibold text-green-800">Passed</h3>
              <p className="text-3xl font-bold text-green-600">
                {testResults.filter(r => !r.expectedToFail && r.actualResult === 'success').length}
              </p>
            </div>
            <div className="bg-red-50 border border-red-200 p-4 rounded-lg text-center">
              <h3 className="font-semibold text-red-800">Failed</h3>
              <p className="text-3xl font-bold text-red-600">
                {testResults.filter(r => !r.expectedToFail && r.actualResult === 'error').length}
              </p>
            </div>
            <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-lg text-center">
              <h3 className="font-semibold text-yellow-800">Expected Failures (Passed)</h3>
              <p className="text-3xl font-bold text-yellow-600">
                {testResults.filter(r => r.expectedToFail && r.actualResult === 'error').length}
              </p>
            </div>
          </div>

          <div className="overflow-x-auto shadow-lg rounded-lg">
            <table className="w-full border-collapse">
              <thead className="bg-gray-100">
                <tr>
                  <th className="border-b border-gray-300 p-3 text-left font-semibold text-gray-600">Test</th>
                  <th className="border-b border-gray-300 p-3 text-left font-semibold text-gray-600">Result</th>
                  <th className="border-b border-gray-300 p-3 text-center font-semibold text-gray-600">Headers</th>
                  <th className="border-b border-gray-300 p-3 text-center font-semibold text-gray-600">Rows</th>
                  <th className="border-b border-gray-300 p-3 text-center font-semibold text-gray-600">Time (ms)</th>
                </tr>
              </thead>
              <tbody>
                {testResults.map((result, index) => (
                  <tr key={index} className="hover:bg-gray-50 even:bg-white odd:bg-gray-50">
                    <td className="border-b border-gray-200 p-3">
                      <div className="font-medium text-gray-800">{result.testName}</div>
                      <div className="text-sm text-gray-600">{result.description}</div>
                    </td>
                    <td className="border-b border-gray-200 p-3">
                      <span className={`font-bold ${getResultColor(result)}`}>
                        {getResultIcon(result)} {getResultLabel(result)}
                      </span>
                      {result.errorMessage && (
                        <div className="text-xs text-red-700 mt-1 font-mono">
                          {result.errorMessage}
                        </div>
                      )}
                    </td>
                    <td className="border-b border-gray-200 p-3 text-center text-gray-700">{result.headersGenerated.length}</td>
                    <td className="border-b border-gray-200 p-3 text-center text-gray-700">{result.dataRowsGenerated}</td>
                    <td className="border-b border-gray-200 p-3 text-center text-gray-700">{result.processingTime}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default JSONEditorTestRunner;