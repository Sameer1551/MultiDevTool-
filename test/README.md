# 🧪 Test Directory Structure

This directory contains all test files for the Multi Use DEV Tools project.

## 📁 Directory Structure

```
test/
├── README.md                 # This file
├── unit/                     # Unit tests
│   ├── components/           # Component tests
│   ├── utils/               # Utility function tests
│   └── tools/               # Tool-specific tests
├── integration/             # Integration tests
│   ├── api/                 # API integration tests
│   ├── database/            # Database query tests
│   └── workflows/           # End-to-end workflow tests
├── fixtures/                # Test data and fixtures
│   ├── json/                # JSON test data
│   ├── mock-responses/      # Mock API responses
│   └── sample-files/        # Sample files for testing
├── setup/                   # Test setup and configuration
│   ├── jest.config.js       # Jest configuration
│   ├── test-utils.tsx       # Testing utilities
│   └── mocks/               # Global mocks
└── e2e/                     # End-to-end tests (Cypress)
    ├── specs/               # Test specifications
    ├── support/             # Custom commands and support files
    └── fixtures/            # E2E test data
```

## 🚀 Getting Started

### Running Tests

```bash
# Run all tests
npm test

# Run unit tests only
npm run test:unit

# Run integration tests
npm run test:integration

# Run e2e tests
npm run test:e2e

# Run tests with coverage
npm run test:coverage

# Run tests in watch mode
npm run test:watch
```

### Writing Tests

1. **Unit Tests**: Test individual components and functions
2. **Integration Tests**: Test component interactions and API calls
3. **E2E Tests**: Test complete user workflows

### Test Naming Convention

- Unit tests: `*.test.ts` or `*.test.tsx`
- Integration tests: `*.integration.test.ts`
- E2E tests: `*.e2e.ts`

### Test Structure

```typescript
describe('Component Name', () => {
  beforeEach(() => {
    // Setup
  });

  afterEach(() => {
    // Cleanup
  });

  it('should do something specific', () => {
    // Test implementation
  });
});
```

## 📋 Testing Guidelines

1. **Test Coverage**: Aim for 80%+ code coverage
2. **Test Isolation**: Each test should be independent
3. **Descriptive Names**: Test names should clearly describe what they test
4. **Mock External Dependencies**: Use mocks for API calls and external services
5. **Test Both Happy Path and Edge Cases**: Include error scenarios

## 🔧 Tools Used

- **Jest**: JavaScript testing framework
- **React Testing Library**: React component testing
- **Cypress**: End-to-end testing
- **MSW**: API mocking
- **Testing Library User Event**: User interaction simulation

## 📊 Coverage Reports

Coverage reports are generated in the `coverage/` directory after running tests with coverage enabled.

