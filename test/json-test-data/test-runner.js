#!/usr/bin/env node

/**
 * JSON Editor Test Script
 * 
 * This script tests the JSONEditor component with various JSON data types
 * to ensure it works as a universal JSON to Grid/Excel converter.
 */

import fs from 'fs';
import path from 'path';

// Test data
const testCases = [
  {
    name: "Simple Array",
    data: [
      {"id": 1, "name": "John", "age": 30},
      {"id": 2, "name": "Jane", "age": 25}
    ],
    expectedHeaders: ["id", "name", "age"],
    expectedRows: 2
  },
  {
    name: "Nested Objects",
    data: [
      {
        "user": {
          "personal": {"name": "Alice", "email": "alice@example.com"},
          "preferences": {"theme": "dark"}
        }
      }
    ],
    expectedHeaders: ["user.personal.name", "user.personal.email", "user.preferences.theme"],
    expectedRows: 1
  },
  {
    name: "Mixed Data Types",
    data: [
      {
        "string": "Hello",
        "number": 42,
        "boolean": true,
        "null": null,
        "array": [1, 2, 3],
        "object": {"nested": "value"}
      }
    ],
    expectedHeaders: ["string", "number", "boolean", "null", "array", "object.nested"],
    expectedRows: 1
  },
  {
    name: "Empty Array",
    data: [],
    expectedHeaders: [],
    expectedRows: 0
  },
  {
    name: "Single Item",
    data: [{"id": 1, "name": "Solo"}],
    expectedHeaders: ["id", "name"],
    expectedRows: 1
  },
  {
    name: "Large Dataset",
    data: Array.from({length: 100}, (_, i) => ({
      id: i + 1,
      name: `User ${i + 1}`,
      email: `user${i + 1}@example.com`,
      active: i % 2 === 0
    })),
    expectedHeaders: ["id", "name", "email", "active"],
    expectedRows: 100
  }
];

// Mock JSONEditor logic for testing
class JSONEditorTester {
  flattenObject(obj, prefix = '') {
    if (obj === null || typeof obj !== 'object') {
      return { [prefix || 'value']: obj };
    }
    return Object.keys(obj).reduce((acc, k) => {
      const pre = prefix.length ? `${prefix}.` : '';
      if (typeof obj[k] === 'object' && obj[k] !== null && !Array.isArray(obj[k])) {
        Object.assign(acc, this.flattenObject(obj[k], pre + k));
      } else {
        acc[pre + k] = obj[k];
      }
      return acc;
    }, {});
  }

  extractHeaders(data) {
    const allKeys = new Set();
    data.forEach(item => {
      const flatItem = this.flattenObject(item);
      Object.keys(flatItem).forEach(key => allKeys.add(key));
    });
    return Array.from(allKeys);
  }

  convertObjectToKeyValuePairs(obj) {
    const result = [];
    Object.keys(obj).forEach(key => {
      result.push({
        Key: key,
        Value: Array.isArray(obj[key]) ? obj[key].join(', ') : obj[key]
      });
    });
    return result;
  }

  processJsonData(input) {
    try {
      const parsed = JSON.parse(input);
      let dataArray = null;

      if (Array.isArray(parsed)) {
        dataArray = parsed;
      } else if (typeof parsed === 'object' && parsed !== null) {
        if (parsed._batch && Array.isArray(parsed._batch)) {
          dataArray = parsed._batch;
        } else {
          const arrayKeys = Object.keys(parsed).filter(key => Array.isArray(parsed[key]));
          if (arrayKeys.length > 0) {
            const largestArrayKey = arrayKeys.reduce((a, b) =>
              parsed[a].length > parsed[b].length ? a : b
            );
            dataArray = parsed[largestArrayKey];
          }
        }
      }

      if (dataArray === null && typeof parsed === 'object' && parsed !== null) {
        const convertedData = this.convertObjectToKeyValuePairs(parsed);
        if (convertedData.length > 0) {
          dataArray = convertedData;
        } else {
          dataArray = [parsed];
        }
      }

      if (dataArray && dataArray.length > 0) {
        const headers = this.extractHeaders(dataArray);
        return {
          success: true,
          headers,
          rows: dataArray.length
        };
      } else {
        return {
          success: false,
          headers: [],
          rows: 0,
          error: 'No array of data could be found in the JSON.'
        };
      }
    } catch (err) {
      return {
        success: false,
        headers: [],
        rows: 0,
        error: `Invalid JSON: ${err instanceof Error ? err.message : 'Unknown error'}`
      };
    }
  }
}

// Run tests
function runTests() {
  const tester = new JSONEditorTester();
  const results = [];
  let passed = 0;
  let failed = 0;

  console.log('🧪 Running JSON Editor Tests...\n');

  testCases.forEach((testCase, index) => {
    const input = JSON.stringify(testCase.data);
    const result = tester.processJsonData(input);
    
    const testResult = {
      testName: testCase.name,
      input: input.substring(0, 100) + (input.length > 100 ? '...' : ''),
      expectedHeaders: testCase.expectedHeaders.length,
      actualHeaders: result.headers.length,
      expectedRows: testCase.expectedRows,
      actualRows: result.rows,
      success: result.success,
      error: result.error,
      headersMatch: result.headers.length === testCase.expectedHeaders.length,
      rowsMatch: result.rows === testCase.expectedRows,
      passed: result.success && 
              result.headers.length === testCase.expectedHeaders.length && 
              result.rows === testCase.expectedRows
    };

    results.push(testResult);

    if (testResult.passed) {
      console.log(`✅ ${testCase.name}: PASSED`);
      passed++;
    } else {
      console.log(`❌ ${testCase.name}: FAILED`);
      console.log(`   Expected: ${testCase.expectedHeaders.length} headers, ${testCase.expectedRows} rows`);
      console.log(`   Actual: ${result.headers.length} headers, ${result.rows} rows`);
      if (result.error) {
        console.log(`   Error: ${result.error}`);
      }
      failed++;
    }
  });

  console.log(`\n📊 Test Results:`);
  console.log(`   Total Tests: ${testCases.length}`);
  console.log(`   Passed: ${passed}`);
  console.log(`   Failed: ${failed}`);
  console.log(`   Success Rate: ${((passed / testCases.length) * 100).toFixed(1)}%`);

  // Test invalid JSON cases
  console.log(`\n🔍 Testing Invalid JSON Handling...`);
  const invalidCases = [
    '{"id": 1, "name": John}',  // Missing quotes
    '{"id": 1, "name": "John",}',  // Trailing comma
    '{"id": 1, "name": "John"',  // Unclosed object
    'This is not JSON',  // Plain text
    '',  // Empty string
    '42',  // Single primitive
    'true'  // Single boolean
  ];

  invalidCases.forEach((invalidJson, index) => {
    const result = tester.processJsonData(invalidJson);
    if (!result.success) {
      console.log(`✅ Invalid JSON ${index + 1}: Correctly rejected`);
    } else {
      console.log(`❌ Invalid JSON ${index + 1}: Should have been rejected`);
    }
  });

  // Performance test
  console.log(`\n⚡ Performance Test...`);
  const largeData = Array.from({length: 1000}, (_, i) => ({
    id: i + 1,
    name: `User ${i + 1}`,
    email: `user${i + 1}@example.com`,
    metadata: {
      created: new Date().toISOString(),
      active: i % 2 === 0,
      score: Math.random() * 100
    }
  }));

  const startTime = performance.now();
  const perfResult = tester.processJsonData(JSON.stringify(largeData));
  const endTime = performance.now();
  const processingTime = endTime - startTime;

  console.log(`   Large Dataset (1000 items):`);
  console.log(`   Processing Time: ${processingTime.toFixed(2)}ms`);
  console.log(`   Headers Generated: ${perfResult.headers.length}`);
  console.log(`   Rows Processed: ${perfResult.rows}`);
  console.log(`   Performance: ${(perfResult.rows / processingTime * 1000).toFixed(0)} rows/second`);

  // Save results to file
  const report = {
    summary: {
      totalTests: testCases.length,
      passed,
      failed,
      successRate: (passed / testCases.length) * 100
    },
    testResults: results,
    performanceTest: {
      processingTime,
      headersGenerated: perfResult.headers.length,
      rowsProcessed: perfResult.rows,
      rowsPerSecond: perfResult.rows / processingTime * 1000
    },
    timestamp: new Date().toISOString()
  };

  fs.writeFileSync(
    'test-results.json',
    JSON.stringify(report, null, 2)
  );

  console.log(`\n📄 Detailed results saved to test-results.json`);
  
  return report;
}

// Run the tests
runTests();
