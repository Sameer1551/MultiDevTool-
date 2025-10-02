/// <reference types="cypress" />

describe('JSON Tools E2E Tests', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('should load the main application', () => {
    cy.contains('Multi Use DEV Tools').should('be.visible');
    cy.get('[placeholder="Paste your JSON here..."]').should('be.visible');
  });

  it('should process JSON data and display in table format', () => {
    const sampleData = [
      {
        "name": "John Doe",
        "age": 30,
        "email": "john@example.com",
        "active": true
      },
      {
        "name": "Jane Smith",
        "age": 25,
        "email": "jane@example.com",
        "active": false
      }
    ];

    // Input JSON data
    cy.get('[placeholder="Paste your JSON here..."]')
      .type(JSON.stringify(sampleData), { parseSpecialCharSequences: false });

    // Wait for auto-parsing
    cy.get('button').contains('View as JSON').should('be.visible');

    // Verify table headers
    cy.contains('name').should('be.visible');
    cy.contains('age').should('be.visible');
    cy.contains('email').should('be.visible');
    cy.contains('active').should('be.visible');

    // Verify data rows
    cy.contains('John Doe').should('be.visible');
    cy.contains('Jane Smith').should('be.visible');
  });

  it('should export data to CSV', () => {
    const sampleData = [
      {
        "name": "Test User",
        "value": 100
      }
    ];

    // Input data
    cy.get('[placeholder="Paste your JSON here..."]')
      .type(JSON.stringify(sampleData), { parseSpecialCharSequences: false });

    // Wait for parsing
    cy.get('button').contains('View as JSON').should('be.visible');

    // Download CSV
    cy.get('button').contains('Download CSV').click();

    // Verify download (this would need to be implemented based on your download mechanism)
    cy.window().its('localStorage').should('not.be.empty');
  });

  it('should search within JSON data', () => {
    const sampleData = [
      { "name": "Alice", "role": "developer" },
      { "name": "Bob", "role": "designer" },
      { "name": "Charlie", "role": "developer" }
    ];

    // Input data
    cy.get('[placeholder="Paste your JSON here..."]')
      .type(JSON.stringify(sampleData), { parseSpecialCharSequences: false });

    // Wait for parsing
    cy.get('button').contains('View as JSON').should('be.visible');

    // Search for "developer"
    cy.get('[placeholder="Search in data..."]').type('developer');

    // Verify search results
    cy.contains('2 results').should('be.visible');
  });

  it('should handle invalid JSON input', () => {
    const invalidJson = '{ "invalid": json }';

    // Input invalid JSON
    cy.get('[placeholder="Paste your JSON here..."]')
      .type(invalidJson, { parseSpecialCharSequences: false });

    // Try to toggle view
    cy.get('button').contains('View as Grid').click();

    // Verify error message
    cy.contains('Invalid JSON format').should('be.visible');
  });

  it('should work with JWT converter tool', () => {
    // Open menu
    cy.get('button').contains('Menu').click();

    // Open JWT converter
    cy.contains('JWT Converter').click();

    // Verify JWT converter modal is open
    cy.contains('JWT Converter').should('be.visible');
    cy.get('[placeholder="Enter JWT or JSON payload"]').should('be.visible');

    // Test JWT conversion
    const testJWT = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c';
    
    cy.get('[placeholder="Enter JWT or JSON payload"]')
      .type(testJWT, { parseSpecialCharSequences: false });

    cy.get('button').contains('Convert').click();

    // Verify conversion result
    cy.contains('sub').should('be.visible');
    cy.contains('name').should('be.visible');

    // Close modal
    cy.get('button').contains('×').click();
    cy.contains('JWT Converter').should('not.exist');
  });

  it('should work with multiple tabs', () => {
    // Add a new tab
    cy.get('button[title="Add new tab"]').click();

    // Verify new tab is created
    cy.contains('Collection 2').should('be.visible');

    // Switch between tabs
    cy.contains('Collection 1').click();
    cy.contains('Collection 2').click();

    // Verify tab switching works
    cy.get('[placeholder="Paste your JSON here..."]').should('be.visible');
  });

  it('should handle resizing of panels', () => {
    // Input some data first
    const sampleData = [{ "test": "data" }];
    cy.get('[placeholder="Paste your JSON here..."]')
      .type(JSON.stringify(sampleData), { parseSpecialCharSequences: false });

    // Wait for parsing
    cy.get('button').contains('View as JSON').should('be.visible');

    // Test panel resizing (this would need to be implemented based on your resizing mechanism)
    cy.get('.cursor-col-resize').should('be.visible');
  });

  it('should display real-time clock', () => {
    // Verify IST time is displayed
    cy.contains(/IST:/).should('be.visible');
    
    // Verify GMT time is displayed
    cy.contains(/GMT:/).should('be.visible');
  });
});

