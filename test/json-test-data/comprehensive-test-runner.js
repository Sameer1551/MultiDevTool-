#!/usr/bin/env node

/**
 * Enhanced JSON Editor Test Script
 * 
 * This script tests the JSONEditor component with comprehensive JSON data types
 * to ensure it works as a universal JSON to Grid/Excel converter.
 */

import fs from 'fs';

// Enhanced test data covering more scenarios
const comprehensiveTestCases = [
  {
    name: "Simple Array of Objects",
    data: [
      {"id": 1, "name": "John", "age": 30},
      {"id": 2, "name": "Jane", "age": 25},
      {"id": 3, "name": "Bob", "age": 35}
    ],
    expectedHeaders: ["id", "name", "age"],
    expectedRows: 3
  },
  {
    name: "Deeply Nested Objects",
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
                    {"name": "Alice", "role": "Senior Developer", "skills": ["React", "TypeScript"]},
                    {"name": "Bob", "role": "Junior Developer", "skills": ["JavaScript", "CSS"]}
                  ]
                }
              ]
            }
          ]
        }
      }
    ],
    expectedHeaders: ["company.name", "company.departments.name", "company.departments.teams.name", "company.departments.teams.members.name", "company.departments.teams.members.role", "company.departments.teams.members.skills"],
    expectedRows: 1
  },
  {
    name: "Mixed Data Types with Special Values",
    data: [
      {
        "string": "Hello World",
        "number": 42,
        "float": 3.14159,
        "boolean": true,
        "null": null,
        "undefined": undefined,
        "date": "2024-01-15T10:30:00Z",
        "timestamp": 1705312200000,
        "array": [1, 2, 3],
        "object": {"nested": "value"},
        "special_chars": "Hello & \"World\" <script>alert('test')</script>",
        "emoji": "🚀",
        "unicode": "café",
        "newlines": "Line 1\nLine 2\r\nLine 3",
        "tabs": "Column1\tColumn2\tColumn3"
      }
    ],
    expectedHeaders: ["string", "number", "float", "boolean", "null", "undefined", "date", "timestamp", "array", "object.nested", "special_chars", "emoji", "unicode", "newlines", "tabs"],
    expectedRows: 1
  },
  {
    name: "Empty Array",
    data: [],
    expectedHeaders: [],
    expectedRows: 0,
    shouldSucceed: true
  },
  {
    name: "Single Item Array",
    data: [{"id": 1, "name": "Solo Item"}],
    expectedHeaders: ["id", "name"],
    expectedRows: 1
  },
  {
    name: "Array of Primitives",
    data: [1, 2, 3, "four", true, null],
    expectedHeaders: ["value"],
    expectedRows: 6
  },
  {
    name: "Object with Array Properties",
    data: [
      {
        "tags": ["javascript", "react", "typescript"],
        "scores": [95, 87, 92, 78],
        "flags": [true, false, true, true],
        "mixed": [1, "two", true, null, {"nested": "object"}]
      }
    ],
    expectedHeaders: ["tags", "scores", "flags", "mixed"],
    expectedRows: 1
  },
  {
    name: "Date and Time Formats",
    data: [
      {
        "iso_date": "2024-01-15",
        "iso_datetime": "2024-01-15T10:30:00Z",
        "iso_datetime_local": "2024-01-15T10:30:00+05:30",
        "unix_timestamp": 1705312200,
        "unix_timestamp_ms": 1705312200000,
        "custom_format": "15/01/2024 10:30 AM",
        "relative_date": "2 days ago"
      }
    ],
    expectedHeaders: ["iso_date", "iso_datetime", "iso_datetime_local", "unix_timestamp", "unix_timestamp_ms", "custom_format", "relative_date"],
    expectedRows: 1
  },
  {
    name: "Boolean Variations",
    data: [
      {
        "true_boolean": true,
        "false_boolean": false,
        "string_true": "true",
        "string_false": "false",
        "number_one": 1,
        "number_zero": 0,
        "yes_string": "yes",
        "no_string": "no"
      }
    ],
    expectedHeaders: ["true_boolean", "false_boolean", "string_true", "string_false", "number_one", "number_zero", "yes_string", "no_string"],
    expectedRows: 1
  },
  {
    name: "Numeric Edge Cases",
    data: [
      {
        "zero": 0,
        "negative": -42,
        "decimal": 3.14159,
        "scientific": 1.23e-4,
        "infinity": Infinity,
        "negative_infinity": -Infinity,
        "not_a_number": NaN,
        "max_safe_integer": 9007199254740991,
        "min_safe_integer": -9007199254740991
      }
    ],
    expectedHeaders: ["zero", "negative", "decimal", "scientific", "infinity", "negative_infinity", "not_a_number", "max_safe_integer", "min_safe_integer"],
    expectedRows: 1
  },
  {
    name: "Very Long Strings",
    data: [
      {
        "short": "Hi",
        "medium": "This is a medium length string that should be handled properly",
        "long": "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
        "very_long": "A".repeat(1000)
      }
    ],
    expectedHeaders: ["short", "medium", "long", "very_long"],
    expectedRows: 1
  },
  {
    name: "Mixed Object Structures",
    data: [
      {"id": 1, "name": "Simple"},
      {"id": 2, "name": "Complex", "details": {"age": 30, "city": "NYC"}},
      {"id": 3, "name": "Minimal"},
      {"id": 4, "name": "Extended", "extra": {"hobbies": ["reading", "coding"], "active": true}}
    ],
    expectedHeaders: ["id", "name", "details.age", "details.city", "extra.hobbies", "extra.active"],
    expectedRows: 4
  },
  {
    name: "Real-world API Response",
    data: [
      {
        "status": "success",
        "data": {
          "users": [
            {
              "id": 1,
              "username": "john_doe",
              "email": "john@example.com",
              "profile": {
                "firstName": "John",
                "lastName": "Doe",
                "avatar": "https://example.com/avatar1.jpg",
                "settings": {
                  "theme": "dark",
                  "notifications": true,
                  "language": "en"
                }
              },
              "createdAt": "2024-01-01T00:00:00Z",
              "lastLogin": "2024-01-15T10:30:00Z"
            }
          ],
          "pagination": {
            "page": 1,
            "limit": 10,
            "total": 100,
            "hasNext": true
          }
        },
        "meta": {
          "requestId": "req_123456",
          "timestamp": 1705312200000,
          "version": "1.0"
        }
      }
    ],
    expectedHeaders: ["status", "data.users.id", "data.users.username", "data.users.email", "data.users.profile.firstName", "data.users.profile.lastName", "data.users.profile.avatar", "data.users.profile.settings.theme", "data.users.profile.settings.notifications", "data.users.profile.settings.language", "data.users.createdAt", "data.users.lastLogin", "data.pagination.page", "data.pagination.limit", "data.pagination.total", "data.pagination.hasNext", "meta.requestId", "meta.timestamp", "meta.version"],
    expectedRows: 1
  },
  {
    name: "E-commerce Order Data",
    data: [
      {
        "order_id": "ORD-001",
        "customer": {
          "id": 123,
          "name": "John Smith",
          "email": "john@example.com",
          "address": {
            "street": "123 Main St",
            "city": "New York",
            "state": "NY",
            "zip": "10001"
          }
        },
        "items": [
          {
            "product_id": "PROD-001",
            "name": "Laptop",
            "price": 999.99,
            "quantity": 1,
            "category": "Electronics"
          },
          {
            "product_id": "PROD-002",
            "name": "Mouse",
            "price": 29.99,
            "quantity": 2,
            "category": "Accessories"
          }
        ],
        "total": 1059.97,
        "status": "shipped",
        "order_date": "2024-01-15T10:30:00Z",
        "shipping_date": "2024-01-16T09:00:00Z"
      }
    ],
    expectedHeaders: ["order_id", "customer.id", "customer.name", "customer.email", "customer.address.street", "customer.address.city", "customer.address.state", "customer.address.zip", "items.product_id", "items.name", "items.price", "items.quantity", "items.category", "total", "status", "order_date", "shipping_date"],
    expectedRows: 1
  },
  {
    name: "Large Dataset (500 items)",
    data: Array.from({length: 500}, (_, i) => ({
      id: i + 1,
      name: `User ${i + 1}`,
      email: `user${i + 1}@example.com`,
      active: i % 2 === 0,
      score: Math.random() * 100,
      metadata: {
        created: new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000).toISOString(),
        lastLogin: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
        preferences: {
          theme: Math.random() > 0.5 ? 'dark' : 'light',
          notifications: Math.random() > 0.3
        }
      }
    })),
    expectedHeaders: ["id", "name", "email", "active", "score", "metadata.created", "metadata.lastLogin", "metadata.preferences.theme", "metadata.preferences.notifications"],
    expectedRows: 500
  }
];

// Invalid JSON test cases
const invalidJsonCases = [
  '{"id": 1, "name": John}',  // Missing quotes
  '{"id": 1, "name": "John",}',  // Trailing comma
  '{"id": 1, "name": "John"',  // Unclosed object
  '{"id": 1, "name": "John"}',  // This is actually valid
  'This is not JSON',  // Plain text
  '',  // Empty string
  '42',  // Single primitive
  'true',  // Single boolean
  'null',  // Single null
  '{"id": 01, "name": "John"}',  // Invalid number format
  '{"id": 1, "id": 2, "name": "John"}',  // Duplicate keys
  '{"text": "Invalid \escape"}',  // Invalid escape
  "{'id': 1, 'name': 'John'}",  // Single quotes
  '{id: 1, name: John, active: true}',  // No quotes
  '{"id": 1, "name": "John", , "active": true}'  // Comma before value
];

// Enhanced JSONEditor tester
class EnhancedJSONEditorTester {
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

      if (dataArray && dataArray.length >= 0) {  // Allow empty arrays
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

// Run comprehensive tests
function runComprehensiveTests() {
  const tester = new EnhancedJSONEditorTester();
  const results = [];
  let passed = 0;
  let failed = 0;

  console.log('🧪 Running Comprehensive JSON Editor Tests...\n');

  comprehensiveTestCases.forEach((testCase, index) => {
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
  console.log(`   Total Tests: ${comprehensiveTestCases.length}`);
  console.log(`   Passed: ${passed}`);
  console.log(`   Failed: ${failed}`);
  console.log(`   Success Rate: ${((passed / comprehensiveTestCases.length) * 100).toFixed(1)}%`);

  // Test invalid JSON cases
  console.log(`\n🔍 Testing Invalid JSON Handling...`);
  let invalidPassed = 0;
  let invalidFailed = 0;

  invalidJsonCases.forEach((invalidJson, index) => {
    const result = tester.processJsonData(invalidJson);
    const shouldFail = !['{"id": 1, "name": "John"}'].includes(invalidJson); // Some are actually valid
    
    if (shouldFail && !result.success) {
      console.log(`✅ Invalid JSON ${index + 1}: Correctly rejected`);
      invalidPassed++;
    } else if (!shouldFail && result.success) {
      console.log(`✅ Invalid JSON ${index + 1}: Correctly accepted`);
      invalidPassed++;
    } else {
      console.log(`❌ Invalid JSON ${index + 1}: ${shouldFail ? 'Should have been rejected' : 'Should have been accepted'}`);
      invalidFailed++;
    }
  });

  console.log(`\n   Invalid JSON Tests: ${invalidPassed} passed, ${invalidFailed} failed`);

  // Performance test with very large dataset
  console.log(`\n⚡ Performance Test...`);
  const largeData = Array.from({length: 2000}, (_, i) => ({
    id: i + 1,
    name: `User ${i + 1}`,
    email: `user${i + 1}@example.com`,
    metadata: {
      created: new Date().toISOString(),
      active: i % 2 === 0,
      score: Math.random() * 100,
      tags: [`tag${i % 10}`, `category${i % 5}`],
      preferences: {
        theme: Math.random() > 0.5 ? 'dark' : 'light',
        notifications: Math.random() > 0.3,
        language: ['en', 'es', 'fr'][i % 3]
      }
    }
  }));

  const startTime = performance.now();
  const perfResult = tester.processJsonData(JSON.stringify(largeData));
  const endTime = performance.now();
  const processingTime = endTime - startTime;

  console.log(`   Very Large Dataset (2000 items):`);
  console.log(`   Processing Time: ${processingTime.toFixed(2)}ms`);
  console.log(`   Headers Generated: ${perfResult.headers.length}`);
  console.log(`   Rows Processed: ${perfResult.rows}`);
  console.log(`   Performance: ${(perfResult.rows / processingTime * 1000).toFixed(0)} rows/second`);

  // Save comprehensive results
  const report = {
    summary: {
      totalTests: comprehensiveTestCases.length,
      passed,
      failed,
      successRate: (passed / comprehensiveTestCases.length) * 100,
      invalidJsonTests: {
        total: invalidJsonCases.length,
        passed: invalidPassed,
        failed: invalidFailed
      }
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
    'comprehensive-test-results.json',
    JSON.stringify(report, null, 2)
  );

  console.log(`\n📄 Comprehensive results saved to comprehensive-test-results.json`);
  
  return report;
}

// Run the comprehensive tests
runComprehensiveTests();
