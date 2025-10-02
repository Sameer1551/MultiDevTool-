// Generate large dataset for performance testing
const generateLargeDataset = (size = 1000) => {
  const data = [];
  for (let i = 0; i < size; i++) {
    data.push({
      id: i + 1,
      name: `User ${i + 1}`,
      email: `user${i + 1}@example.com`,
      age: Math.floor(Math.random() * 50) + 18,
      active: Math.random() > 0.5,
      score: Math.random() * 100,
      tags: [`tag${Math.floor(Math.random() * 10)}`, `category${Math.floor(Math.random() * 5)}`],
      metadata: {
        created: new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000).toISOString(),
        lastLogin: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
        preferences: {
          theme: Math.random() > 0.5 ? 'dark' : 'light',
          notifications: Math.random() > 0.3
        }
      }
    });
  }
  return data;
};

// Additional edge case test data
const additionalTestCases = [
  {
    name: "Large Dataset (1000 items)",
    description: "Performance test with 1000 items",
    data: generateLargeDataset(1000)
  },
  {
    name: "Very Large Dataset (5000 items)",
    description: "Performance test with 5000 items",
    data: generateLargeDataset(5000)
  },
  {
    name: "Malformed JSON - Missing Quotes",
    description: "Invalid JSON with missing quotes",
    data: "{id: 1, name: John}", // This should fail parsing
    shouldFail: true
  },
  {
    name: "Malformed JSON - Trailing Comma",
    description: "Invalid JSON with trailing comma",
    data: '{"id": 1, "name": "John",}', // This should fail parsing
    shouldFail: true
  },
  {
    name: "Malformed JSON - Unclosed Object",
    description: "Invalid JSON with unclosed object",
    data: '{"id": 1, "name": "John"', // This should fail parsing
    shouldFail: true
  },
  {
    name: "Empty String",
    description: "Empty input string",
    data: "",
    shouldFail: true
  },
  {
    name: "Non-JSON String",
    description: "Plain text that's not JSON",
    data: "This is not JSON data",
    shouldFail: true
  },
  {
    name: "Single Primitive Value",
    description: "Single primitive value (not array or object)",
    data: "42",
    shouldFail: true
  },
  {
    name: "Single String Value",
    description: "Single string value",
    data: '"Hello World"',
    shouldFail: true
  },
  {
    name: "Single Boolean Value",
    description: "Single boolean value",
    data: "true",
    shouldFail: true
  },
  {
    name: "Single Null Value",
    description: "Single null value",
    data: "null",
    shouldFail: true
  },
  {
    name: "Whitespace Only",
    description: "Input with only whitespace",
    data: "   \n\t  ",
    shouldFail: true
  },
  {
    name: "Nested Arrays",
    description: "Deeply nested arrays",
    data: [
      [
        [
          [1, 2, 3],
          [4, 5, 6]
        ],
        [
          [7, 8, 9],
          [10, 11, 12]
        ]
      ]
    ]
  },
  {
    name: "Mixed Array Types",
    description: "Array with mixed primitive and object types",
    data: [
      1,
      "string",
      true,
      null,
      {"object": "value"},
      [1, 2, 3],
      undefined
    ]
  },
  {
    name: "Object with Function-like Values",
    description: "Object with values that look like functions",
    data: [
      {
        "method": "GET",
        "callback": "function() { return true; }",
        "arrow": "() => console.log('test')",
        "async": "async function() { await fetch('/api'); }"
      }
    ]
  },
  {
    name: "Object with Regex-like Values",
    description: "Object with regex pattern strings",
    data: [
      {
        "email_pattern": "/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/",
        "phone_pattern": "/^\\+?[1-9]\\d{1,14}$/",
        "url_pattern": "/^https?:\\/\\//"
      }
    ]
  },
  {
    name: "Object with HTML-like Values",
    description: "Object with HTML-like string values",
    data: [
      {
        "html": "<div class='container'><p>Hello World</p></div>",
        "xml": "<root><item>value</item></root>",
        "markdown": "# Heading\n\nThis is **bold** text.",
        "css": ".class { color: red; font-size: 14px; }"
      }
    ]
  },
  {
    name: "Object with Base64-like Values",
    description: "Object with Base64 encoded strings",
    data: [
      {
        "image": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8/5+hHgAHggJ/PchI7wAAAABJRU5ErkJggg==",
        "text": "SGVsbG8gV29ybGQ=",
        "binary": "AQIDBAUGBwgJCgsMDQ4PEA=="
      }
    ]
  },
  {
    name: "Object with JSON String Values",
    description: "Object containing JSON strings",
    data: [
      {
        "config": '{"theme": "dark", "notifications": true}',
        "metadata": '{"version": "1.0", "author": "John Doe"}',
        "settings": '{"language": "en", "currency": "USD"}'
      }
    ]
  },
  {
    name: "Object with Special Number Formats",
    description: "Object with various number formats",
    data: [
      {
        "hex": "0xFF",
        "octal": "0o755",
        "binary": "0b1010",
        "scientific": "1.23e-4",
        "negative_scientific": "-1.23e+4",
        "infinity": "Infinity",
        "negative_infinity": "-Infinity"
      }
    ]
  },
  {
    name: "Object with Date Strings",
    description: "Object with various date string formats",
    data: [
      {
        "iso_date": "2024-01-15",
        "iso_datetime": "2024-01-15T10:30:00Z",
        "iso_datetime_local": "2024-01-15T10:30:00+05:30",
        "rfc2822": "Mon, 15 Jan 2024 10:30:00 GMT",
        "unix_timestamp": "1705312200",
        "unix_timestamp_ms": "1705312200000",
        "custom_format": "15/01/2024 10:30 AM"
      }
    ]
  }
];

export { generateLargeDataset, additionalTestCases };
