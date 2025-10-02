# Advanced Encoding Utilities

This directory contains modular encoding/decoding utilities for the Base64Tool component.

## Available Encoders

### 1. Base64Encoder (`Base64Encoder.ts`)
- **Purpose**: Standard Base64 encoding and decoding
- **Methods**: `encode()`, `decode()`, `isValidBase64()`
- **Usage**: Basic text encoding for web applications

### 2. MultiLayerEncoder (`MultiLayerEncoder.ts`)
- **Purpose**: 5-layer encryption system
- **Layers**: 
  1. Base64 encoding
  2. ROT13 cipher
  3. Hexadecimal encoding
  4. Binary encoding
  5. Custom substitution cipher (A↔Z, B↔Y, etc.)
- **Methods**: `encode()`, `decode()`, `getLayerInfo()`
- **Features**: Shows step-by-step encoding process

### 3. DNAEncoder (`DNAEncoder.ts`)
- **Purpose**: DNA-style encoding using genetic bases
- **Process**: Text → Binary → DNA bases (A, T, G, C)
- **Mapping**: 
  - `00` → A (Adenine)
  - `01` → T (Thymine)
  - `10` → G (Guanine)
  - `11` → C (Cytosine)
- **Methods**: `encode()`, `decode()`, `getEncodingInfo()`, `isValidDNASequence()`, `getBaseStatistics()`

### 4. MultiLayerDNAEncoder (`MultiLayerDNAEncoder.ts`)
- **Purpose**: Advanced 4-layer DNA encoding system
- **Layers**:
  1. **Text → ASCII**: Convert each character to ASCII code
  2. **ASCII → Hex**: Convert ASCII codes to hexadecimal
  3. **Hex → Binary**: Convert hex digits to binary
  4. **Binary → DNA**: Map binary patterns to DNA bases
- **Features**:
  - Uses 2-bit, 4-bit, and 8-bit DNA patterns
  - Special sequences: START, STOP, SPACE, NEWLINE
  - Advanced DNA mapping with sophisticated patterns
- **Methods**: `encode()`, `decode()`, `getLayerInfo()`, `getDNAStatistics()`, `isValidDNASequence()`, `getEncodingEfficiency()`

### 6. QuantumConsciousnessFractalDNAEncoder (`QuantumConsciousnessFractalDNAEncoder.ts`)
- **Purpose**: Revolutionary 7-layer quantum consciousness encoding
- **Layers**:
  1. **Text → Quantum Consciousness**: Simulate quantum consciousness using Schrödinger's cat paradox
  2. **Consciousness → Fractal DNA**: Create fractal patterns mimicking DNA double helix
  3. **Fractal DNA → Neural Weights**: Convert to artificial neural network weights
  4. **Neural → Chaos Theory**: Apply Lorenz attractor patterns
  5. **Chaos → Quantum Field**: Simulate quantum field theory fluctuations
  6. **Quantum Field → String Vibrations**: Encode as vibrations in 11D space
  7. **String → Transcendent Reality**: Encode data beyond our reality
- **Features**: Quantum entanglement, fractal recursion, chaos dependencies, transcendent validation
- **Methods**: `encode()`, `decode()`, `getLayerInfo()`

### 7. QuantumEpigeneticDarkMatterNeuralEvolutionEncoder (`QuantumEpigeneticDarkMatterNeuralEvolutionEncoder.ts`)
- **Purpose**: Revolutionary 8-layer quantum epigenetic encoding
- **Layers**:
  1. **Text → Quantum Epigenetic**: Simulate quantum effects on DNA methylation
  2. **Epigenetic → Dark Matter**: Encode as dark matter particle interactions
  3. **Dark Matter → Quantum Biology**: Convert to quantum biological processes
  4. **Quantum Biology → Fractal Evolution**: Create evolving fractal patterns
  5. **Fractal Evolution → String Theory**: Encode as Calabi-Yau manifold vibrations
  6. **String Theory → Consciousness Field**: Encode as consciousness field interactions
  7. **Consciousness → Transcendent Reality**: Map to dimensions beyond reality
  8. **Transcendent → Self-Modifying**: Algorithm modifies itself based on input
- **Features**: Self-modifying algorithm, quantum epigenetics, dark matter physics, neural evolution
- **Methods**: `encode()`, `decode()`, `getLayerInfo()`

## Usage Example

```typescript
import { 
  Base64Encoder, 
  MultiLayerEncoder, 
  DNAEncoder, 
  MultiLayerDNAEncoder, 
  MorseEncoder,
  QuantumConsciousnessFractalDNAEncoder,
  QuantumEpigeneticDarkMatterNeuralEvolutionEncoder
} from './encoders';

// Base64 encoding
const base64Result = Base64Encoder.encode("Hello World");
console.log(base64Result.encoded); // "SGVsbG8gV29ybGQ="

// Multi-layer encoding
const multiResult = MultiLayerEncoder.encode("Hello");
console.log(multiResult.encoded); // Complex multi-layer encoded string
console.log(multiResult.steps); // Array of encoding steps

// Simple DNA encoding
const dnaResult = DNAEncoder.encode("Hi");
console.log(dnaResult.encoded); // "TATG"

// Advanced Multi-Layer DNA encoding
const multiDnaResult = MultiLayerDNAEncoder.encode("Hi");
console.log(multiDnaResult.encoded); // "AT AA GA GT"
console.log(multiDnaResult.steps); // Shows all 4 layers

// Morse encoding
const morseResult = MorseEncoder.encode("Hello!");
console.log(morseResult.encoded); // ".... . .-.. .-.. --- -.-.--"

// Revolutionary Quantum Consciousness Fractal DNA encoding
const quantumConsciousnessResult = QuantumConsciousnessFractalDNAEncoder.encode("Hi");
console.log(quantumConsciousnessResult.encoded); // "∞0.0000 Ω0.0000 Ψ0.0000 Φ0.0000"
console.log(quantumConsciousnessResult.steps); // Shows all 7 layers
console.log(quantumConsciousnessResult.quantumStates); // Quantum consciousness states

// Revolutionary Quantum Epigenetic Dark Matter Neural Evolution encoding
const quantumEpigeneticResult = QuantumEpigeneticDarkMatterNeuralEvolutionEncoder.encode("Hi");
console.log(quantumEpigeneticResult.encoded); // Self-modifying algorithm output
console.log(quantumEpigeneticResult.steps); // Shows all 8 layers
console.log(quantumEpigeneticResult.epigeneticStates); // Epigenetic modification states
```

## File Structure

```
src/utils/encoders/
├── index.ts                                                    # Main export file
├── Base64Encoder.ts                                           # Standard Base64 encoding
├── MultiLayerEncoder.ts                                       # 5-layer encryption
├── DNAEncoder.ts                                             # Simple DNA-style encoding
├── MultiLayerDNAEncoder.ts                                   # Advanced 4-layer DNA encoding
├── MorseEncoder.ts                                           # Morse code with extensions
├── QuantumConsciousnessFractalDNAEncoder.ts                  # Revolutionary 7-layer quantum consciousness
└── QuantumEpigeneticDarkMatterNeuralEvolutionEncoder.ts     # Revolutionary 8-layer quantum epigenetic
```

## Error Handling

All encoders return result objects with:
- `encoded`: The encoded string
- `decoded`: The decoded string  
- `error`: Error message if encoding/decoding fails
- Additional properties specific to each encoder

## Integration

The encoders are integrated into the `Base64Tool` component with:
- Method selection UI
- Step-by-step process display
- Information panels
- Error handling and validation
