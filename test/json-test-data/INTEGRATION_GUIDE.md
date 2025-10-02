# JSON Editor Test Suite - Integration Guide

## Quick Start

### 1. Run Basic Tests
```bash
cd test/json-test-data
node test-runner.js
```

### 2. Run Comprehensive Tests
```bash
cd test/json-test-data
node comprehensive-test-runner.js
```

### 3. View Results
- Basic results: `test-results.json`
- Comprehensive results: `comprehensive-test-results.json`
- Analysis: `TEST_RESULTS_ANALYSIS.md`

## Test Data Files

### Available Test Data
- `comprehensive-test-cases.json` - Structured test cases
- `comprehensive-test-data.json` - Real-world data examples
- `test-data-generator.js` - Dynamic test data generation

### Using Test Data in Your Application
```javascript
import testData from './test/json-test-data/comprehensive-test-data.json';

// Access specific test datasets
const ecommerceData = testData.testDataSets.ecommerceData;
const apiResponse = testData.testDataSets.apiResponse;
const invalidExamples = testData.invalidJsonExamples;
```

## Integration with React Component

### 1. Add Test Page to Your App
```typescript
// In your main App.tsx or routing
import TestPage from './src/pages/TestPage';

// Add route
<Route path="/test" component={TestPage} />
```

### 2. Use Test Runner Component
```typescript
import JSONEditorTestRunner from './test/json-test-data/JSONEditorTestRunner';

// Use in your component
<JSONEditorTestRunner />
```

## Custom Test Cases

### Adding Your Own Test Cases
```javascript
const customTestCases = [
  {
    name: "My Custom Test",
    description: "Testing specific scenario",
    data: [
      {"id": 1, "customField": "value"},
      {"id": 2, "customField": "another value"}
    ],
    expectedHeaders: ["id", "customField"],
    expectedRows: 2
  }
];

// Add to test runner
comprehensiveTestCases.push(...customTestCases);
```

## Performance Testing

### Benchmark Your Data
```javascript
const startTime = performance.now();
const result = tester.processJsonData(JSON.stringify(yourData));
const endTime = performance.now();
const processingTime = endTime - startTime;

console.log(`Processed ${result.rows} rows in ${processingTime}ms`);
console.log(`Performance: ${(result.rows / processingTime * 1000).toFixed(0)} rows/second`);
```

## Continuous Integration

### Add to CI Pipeline
```yaml
# .github/workflows/test.yml
- name: Run JSON Editor Tests
  run: |
    cd test/json-test-data
    node comprehensive-test-runner.js
    # Check exit code for test failures
```

### Automated Testing
```javascript
// In your test suite
import { runComprehensiveTests } from './test/json-test-data/comprehensive-test-runner.js';

describe('JSON Editor Tests', () => {
  test('should pass all comprehensive tests', () => {
    const results = runComprehensiveTests();
    expect(results.summary.successRate).toBeGreaterThan(70);
  });
});
```

## Troubleshooting

### Common Issues
1. **ES Module Errors**: Ensure your package.json has `"type": "module"`
2. **Path Issues**: Use relative paths from project root
3. **Performance**: Large datasets may take longer to process

### Debug Mode
```javascript
// Enable debug logging
const tester = new EnhancedJSONEditorTester();
tester.debug = true; // Add debug flag to class
```

## Contributing

### Adding New Test Cases
1. Add to `comprehensive-test-cases.json`
2. Update expected results
3. Run tests to verify
4. Update documentation

### Reporting Issues
1. Include test case that fails
2. Provide expected vs actual results
3. Include JSON data causing issues
4. Specify environment details

---

*For more details, see TEST_RESULTS_ANALYSIS.md*
