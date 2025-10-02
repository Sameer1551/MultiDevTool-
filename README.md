# Multi Use DEV Tools

A comprehensive web application designed for developers, data analysts, and IT professionals. This tool provides multiple utilities within a single interface, making tasks such as JSON formatting, timestamp conversions, encoding/decoding, and database operations much more efficient.

## ✨ Key Features

### 🔧 Core JSON Tools
- **JSON Editor** with syntax highlighting and validation
- **Table to JSON & JSON to Table** conversion
- **CSV Export** functionality
- **Advanced Search & Navigation** with highlighting
- **Multi-tab workspace** system
- **Resizable panels** for better workflow

### 🗄️ Database Tools
- **MongoDB Query Executor** (find, update, remove, distinct)
- **MySQL Query Executor** (SELECT, UPDATE, DELETE)
- **Query result visualization** with formatted output
- **CRUD operations** support

### 🔄 Conversion Tools
- **JWT Token Converter** (encode/decode with validation)
- **Base64 Encoder & Decoder**
- **Time/Date Converter** with multiple formats
- **Unix Timestamp Converter**
- **MongoDB ObjectID** timestamp extraction
- **Universal Converter** for various data formats

### 🤖 AI-Powered Features
- **Code Generator** with multi-language support (PHP, Python, Java, C++)
- **Model class generation** from JSON data
- **Smart suggestions** and auto-completion

### 🎨 UI/UX Features
- **Responsive design** with Tailwind CSS
- **Real-time clock** display (IST/GMT)
- **Gradient themes** and modern styling
- **Modal-based tool system**
- **Drag and drop** resizing capabilities

## Prerequisites

- Node.js (v18 or higher)
- npm (v9 or higher)

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd <project-directory>
```

2. Install dependencies:
```bash
npm install
```

This will install the following required dependencies:

- React 18.3.1
- React DOM 18.3.1
- Lucide React (for icons)
- TypeScript
- Vite
- Tailwind CSS
- ESLint

## Development

To start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## Building for Production

To create a production build:

```bash
npm run build
```

To preview the production build:

```bash
npm run preview
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Create production build
- `npm run lint` - Run ESLint
- `npm run preview` - Preview production build

## 🧪 Testing

The project includes a comprehensive testing suite with multiple testing strategies:

### Test Types
- **Unit Tests**: Individual component and function testing
- **Integration Tests**: Component interaction and API testing
- **End-to-End Tests**: Complete user workflow testing with Cypress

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
```

### Test Coverage
- Comprehensive test cases for JSON processing
- Component testing with React Testing Library
- Database query testing
- User workflow validation

## 📁 Project Structure

```
├── src/
│   ├── components/
│   │   ├── Header.tsx              # Main navigation header
│   │   ├── TabSystem.tsx           # Multi-tab workspace management
│   │   ├── JSONEditor.tsx          # Core JSON editing functionality
│   │   ├── SearchTool.tsx          # Advanced search capabilities
│   │   ├── InfoCards.tsx           # Information display cards
│   │   └── tools/                  # Individual tool components
│   │       ├── JWTConverter.tsx    # JWT token processing
│   │       ├── Base64Tool.tsx      # Base64 encoding/decoding
│   │       ├── TimeConverter.tsx   # Time format conversions
│   │       ├── QueryTool.tsx       # Database query execution
│   │       ├── CodeGenerator.tsx   # AI-powered code generation
│   │       ├── AboutTool.tsx       # Application information
│   │       ├── PrivacyPolicy.tsx   # Privacy policy display
│   │       └── UniversalConverter.tsx # Multi-format converter
│   ├── pages/
│   │   └── TestPage.tsx            # Testing page component
│   ├── App.tsx                     # Main application component
│   ├── main.tsx                    # Application entry point
│   └── index.css                   # Global styles
├── test/                           # Comprehensive testing suite
│   ├── unit/                       # Unit tests for components
│   ├── integration/                # Integration tests
│   ├── e2e/                        # End-to-end tests (Cypress)
│   ├── fixtures/                   # Test data and mock files
│   ├── json-test-data/             # JSON-specific test cases
│   └── setup/                      # Test configuration
├── public/                         # Static assets
├── index.html                      # HTML entry point
├── package.json                    # Dependencies and scripts
├── tsconfig.json                   # TypeScript configuration
├── vite.config.ts                  # Vite build configuration
├── tailwind.config.js              # Tailwind CSS configuration
└── README.md                       # Project documentation
```

## 🚀 Features in Detail

### JSON Processing & Management
- **Advanced JSON Editor**: Syntax highlighting, validation, and error detection
- **Table Conversion**: Seamless conversion between JSON and tabular formats
- **CSV Export**: Export processed data in CSV format
- **Search & Navigation**: Advanced search with highlighting and navigation
- **Multi-tab Workspace**: Work with multiple JSON files simultaneously
- **Resizable Panels**: Customizable layout for optimal workflow

### Database Operations
- **MongoDB Integration**: Execute find, update, remove, and distinct operations
- **MySQL Support**: Run SELECT, UPDATE, DELETE queries
- **Query Visualization**: Formatted result display with syntax highlighting
- **CRUD Operations**: Complete Create, Read, Update, Delete functionality
- **Query History**: Track and reuse previous queries

### Data Conversion & Encoding
- **JWT Token Processing**: Encode, decode, and validate JWT tokens
- **Base64 Operations**: Encode and decode Base64 data
- **Time Format Conversion**: Convert between various time formats
- **Unix Timestamp**: Convert Unix timestamps to readable dates
- **MongoDB ObjectID**: Extract timestamps from MongoDB ObjectIDs
- **Universal Converter**: Multi-format data conversion tool

### AI-Powered Code Generation
- **Multi-language Support**: Generate code in PHP, Python, Java, C++
- **Model Generation**: Create model classes from JSON data structures
- **Smart Suggestions**: AI-powered code recommendations
- **Template System**: Pre-built templates for common patterns

### User Interface & Experience
- **Responsive Design**: Optimized for desktop, tablet, and mobile
- **Real-time Clock**: Display current time in IST and GMT
- **Modern UI**: Gradient themes and contemporary design
- **Modal System**: Clean, focused tool interfaces
- **Drag & Drop**: Intuitive resizing and layout management

## 🌐 Browser Support

The application is tested and supported on:
- **Chrome** (latest)
- **Firefox** (latest)
- **Safari** (latest)
- **Edge** (latest)

## 🛠️ Technology Stack

- **Frontend**: React 18.3.1 with TypeScript
- **Build Tool**: Vite 5.4.2
- **Styling**: Tailwind CSS 3.4.1
- **Icons**: Lucide React
- **Testing**: Jest, React Testing Library, Cypress
- **Linting**: ESLint with TypeScript support

## 🚀 Roadmap & Future Features

### High Priority (Coming Soon)
- **JSON Schema Validator**: Validate JSON against schemas
- **REST API Client**: Built-in HTTP client for API testing
- **Data Visualization**: Chart generation from JSON data
- **Dark/Light Theme**: Complete theme system

### Medium Priority
- **Text Diff Tool**: Side-by-side text comparison
- **Regex Testing**: Interactive regex builder
- **Hash Generator**: MD5, SHA1, SHA256, SHA512
- **YAML Converter**: JSON ↔ YAML conversion

### Advanced Features
- **Database Connection Manager**: Connect to real databases
- **Mock Server**: Create mock APIs from schemas
- **Real-time Collaboration**: WebSocket-based editing
- **Plugin System**: Custom tool development

## 📄 License

© 2025 Ashutosh & Rahul - All Rights Reserved.  
**Current Version**: 3.5.4 Beta  
**Project Status**: Active Development