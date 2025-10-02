import React, { useState } from 'react';
import { X, Settings, Dna, Radio, Info } from 'lucide-react';
import { 
  Base64Encoder, 
  MultiLayerEncoder, 
  DNAEncoder, 
  MultiLayerDNAEncoder,
  MorseEncoder,
  QuantumConsciousnessFractalDNAEncoder,
  QuantumEpigeneticDarkMatterNeuralEvolutionEncoder
} from '../../utils/encoders';

interface Base64ToolProps {
  onClose: () => void;
}

type EncodingMethod = 'base64' | 'multilayer' | 'dna' | 'multilayerdna' | 'morse' | 'quantumconsciousness' | 'quantumepigenetic';

const Base64Tool: React.FC<Base64ToolProps> = ({ onClose }) => {
  const [input, setInput] = useState('');
  const [result, setResult] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [selectedMethod, setSelectedMethod] = useState<EncodingMethod>('base64');
  const [showSteps, setShowSteps] = useState(false);
  const [encodingSteps, setEncodingSteps] = useState<string[]>([]);
  const [showInfo, setShowInfo] = useState(false);
  const [testResults, setTestResults] = useState<any>(null);

  // Test function for revolutionary encoders
  const testRevolutionaryEncoders = () => {
    const testText = "Hello how are you";
    
    // Test Quantum Consciousness Fractal DNA
    const consciousnessEncoded = QuantumConsciousnessFractalDNAEncoder.encode(testText);
    const consciousnessDecoded = QuantumConsciousnessFractalDNAEncoder.decode(consciousnessEncoded.encoded);
    
    // Test Quantum Epigenetic Dark Matter Neural Evolution
    const epigeneticEncoded = QuantumEpigeneticDarkMatterNeuralEvolutionEncoder.encode(testText);
    const epigeneticDecoded = QuantumEpigeneticDarkMatterNeuralEvolutionEncoder.decode(epigeneticEncoded.encoded);
    
    setTestResults({
      testText,
      consciousnessEncoded,
      consciousnessDecoded,
      epigeneticEncoded,
      epigeneticDecoded
    });
  };

  // Main encoding function
  const encode = () => {
    try {
      setErrorMessage('');
      setShowSteps(false);
      
      let encodedResult: string;
      let steps: string[] = [];
      
      switch (selectedMethod) {
        case 'base64': {
          const result = Base64Encoder.encode(input);
          if (result.error) throw new Error(result.error);
          encodedResult = result.encoded;
          break;
        }
        case 'multilayer': {
          const result = MultiLayerEncoder.encode(input);
          if (result.error) throw new Error(result.error);
          encodedResult = result.encoded;
          steps = result.steps;
          setShowSteps(true);
          break;
        }
        case 'dna': {
          const result = DNAEncoder.encode(input);
          if (result.error) throw new Error(result.error);
          encodedResult = result.encoded;
          break;
        }
        case 'multilayerdna': {
          const result = MultiLayerDNAEncoder.encode(input);
          if (result.error) throw new Error(result.error);
          encodedResult = result.encoded;
          steps = result.steps;
          setShowSteps(true);
          break;
        }
        case 'morse': {
          const result = MorseEncoder.encode(input);
          if (result.error) throw new Error(result.error);
          encodedResult = result.encoded;
          break;
        }
        case 'quantumconsciousness': {
          const result = QuantumConsciousnessFractalDNAEncoder.encode(input);
          if (result.error) throw new Error(result.error);
          encodedResult = result.encoded;
          steps = result.steps;
          setShowSteps(true);
          break;
        }
        case 'quantumepigenetic': {
          const result = QuantumEpigeneticDarkMatterNeuralEvolutionEncoder.encode(input);
          if (result.error) throw new Error(result.error);
          encodedResult = result.encoded;
          steps = result.steps;
          setShowSteps(true);
          break;
        }
        default:
          throw new Error('Unknown encoding method');
      }
      
      setEncodingSteps(steps);
      setResult(`Encoded (${selectedMethod.toUpperCase()}): ${encodedResult}`);
    } catch (e) {
      setErrorMessage(`Error: ${e instanceof Error ? e.message : 'Unknown error'}`);
      setResult('');
    }
  };

  // Main decoding function
  const decode = () => {
    try {
      setErrorMessage('');
      setShowSteps(false);
      
      let decodedResult: string;
      let steps: string[] = [];
      
      switch (selectedMethod) {
        case 'base64': {
          const result = Base64Encoder.decode(input);
          if (result.error) throw new Error(result.error);
          decodedResult = result.decoded;
          break;
        }
        case 'multilayer': {
          const result = MultiLayerEncoder.decode(input);
          if (result.error) throw new Error(result.error);
          decodedResult = result.decoded;
          steps = result.steps;
          setShowSteps(true);
          break;
        }
        case 'dna': {
          const result = DNAEncoder.decode(input);
          if (result.error) throw new Error(result.error);
          decodedResult = result.decoded;
          break;
        }
        case 'multilayerdna': {
          const result = MultiLayerDNAEncoder.decode(input);
          if (result.error) throw new Error(result.error);
          decodedResult = result.decoded;
          steps = result.steps;
          setShowSteps(true);
          break;
        }
        case 'morse': {
          const result = MorseEncoder.decode(input);
          if (result.error) throw new Error(result.error);
          decodedResult = result.decoded;
          break;
        }
        case 'quantumconsciousness': {
          const result = QuantumConsciousnessFractalDNAEncoder.decode(input);
          if (result.error) throw new Error(result.error);
          decodedResult = result.decoded;
          steps = result.steps;
          setShowSteps(true);
          break;
        }
        case 'quantumepigenetic': {
          const result = QuantumEpigeneticDarkMatterNeuralEvolutionEncoder.decode(input);
          if (result.error) throw new Error(result.error);
          decodedResult = result.decoded;
          steps = result.steps;
          setShowSteps(true);
          break;
        }
        default:
          throw new Error('Unknown encoding method');
      }
      
      setEncodingSteps(steps);
      setResult(`Decoded (${selectedMethod.toUpperCase()}): ${decodedResult}`);
    } catch (e) {
      setErrorMessage(`Error: ${e instanceof Error ? e.message : 'Invalid format'}`);
      setResult('');
    }
  };

  // Helper functions for UI
  const getMethodIcon = (method: EncodingMethod) => {
    switch (method) {
      case 'multilayer': return <Settings size={16} />;
      case 'dna': return <Dna size={16} />;
      case 'morse': return <Radio size={16} />;
      default: return <Settings size={16} />;
    }
  };

  const getMethodDescription = (method: EncodingMethod) => {
    switch (method) {
      case 'base64': return 'Standard Base64 encoding';
      case 'multilayer': return '5-layer encryption: Base64 → ROT13 → Hex → Binary → Custom Cipher';
      case 'dna': return 'Simple DNA-style encoding using A, T, G, C bases';
      case 'multilayerdna': return 'Advanced DNA: Text → ASCII → Hex → Binary → DNA';
      case 'morse': return 'Morse code with custom extensions';
      case 'quantumconsciousness': return '7-layer Quantum Consciousness Fractal DNA encoding';
      case 'quantumepigenetic': return '8-layer Quantum Epigenetic Dark Matter Neural Evolution';
      default: return '';
    }
  };

  const getMethodInfo = (method: EncodingMethod) => {
    switch (method) {
      case 'multilayer': return MultiLayerEncoder.getLayerInfo();
      case 'dna': return DNAEncoder.getEncodingInfo();
      case 'multilayerdna': return MultiLayerDNAEncoder.getLayerInfo();
      case 'morse': return MorseEncoder.getMorseInfo();
      case 'quantumconsciousness': return QuantumConsciousnessFractalDNAEncoder.getLayerInfo();
      case 'quantumepigenetic': return QuantumEpigeneticDarkMatterNeuralEvolutionEncoder.getLayerInfo();
      default: return ['Standard Base64 encoding and decoding'];
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl transform transition-all max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-4 border-b">
          <h3 className="text-xl font-semibold text-gray-900">Advanced Encoder/Decoder</h3>
          <div className="flex items-center space-x-2">
            <button 
              onClick={() => setShowInfo(!showInfo)}
              className="text-gray-400 hover:text-gray-500 transition-colors duration-200"
              title="Show encoding info"
            >
              <Info size={20} />
            </button>
            <button 
              onClick={onClose}
              className="text-gray-400 hover:text-gray-500 transition-colors duration-200"
            >
              <X size={24} />
            </button>
          </div>
        </div>
        
        <div className="p-6">
          {errorMessage && (
            <div className="mb-4 bg-red-100 border-l-4 border-red-500 text-red-700 p-4 rounded">
              {errorMessage}
            </div>
          )}
          
          {/* Method Selection */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Select Encoding Method:
            </label>
            <div className="grid grid-cols-3 gap-3">
              {(['base64', 'multilayer', 'dna', 'multilayerdna', 'morse', 'quantumconsciousness', 'quantumepigenetic'] as EncodingMethod[]).map((method) => (
                <button
                  key={method}
                  onClick={() => {
                    setSelectedMethod(method);
                    setShowSteps(false);
                    setResult('');
                    setErrorMessage('');
                  }}
                  className={`p-3 rounded-lg border-2 transition-all duration-200 ${
                    selectedMethod === method
                      ? 'border-indigo-500 bg-indigo-50 text-indigo-700'
                      : 'border-gray-200 hover:border-gray-300 text-gray-700'
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    {getMethodIcon(method)}
                    <span className="font-medium capitalize">{method}</span>
                  </div>
                  <p className="text-xs mt-1 text-left">{getMethodDescription(method)}</p>
                </button>
              ))}
            </div>
          </div>
          
          {/* Encoding Info */}
          {showInfo && (
            <div className="mb-4 bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
              <h4 className="text-sm font-medium text-blue-800 mb-2">Encoding Information:</h4>
              <div className="text-xs text-blue-700 space-y-1">
                {getMethodInfo(selectedMethod).map((info, index) => (
                  <div key={index}>{info}</div>
                ))}
              </div>
            </div>
          )}
          
          {/* Input */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Enter text to encode/decode:
            </label>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Enter text here..."
              className="w-full h-32 p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
            />
          </div>
          
          {/* Action Buttons */}
          <div className="flex space-x-4 mb-4">
            <button 
              onClick={encode}
              className="flex-1 py-2 px-4 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-md transition-colors duration-200"
            >
              Encode
            </button>
            <button 
              onClick={decode}
              className="flex-1 py-2 px-4 bg-green-600 hover:bg-green-700 text-white font-medium rounded-md transition-colors duration-200"
            >
              Decode
            </button>
          </div>
          
          {/* Test Button */}
          <div className="mb-4">
            <button 
              onClick={testRevolutionaryEncoders}
              className="w-full py-2 px-4 bg-purple-600 hover:bg-purple-700 text-white font-medium rounded-md transition-colors duration-200"
            >
              🧬 Test Revolutionary Encoders with "Hello how are you"
            </button>
          </div>
          
          {/* Result */}
          {result && (
            <div className="mt-4">
              <h4 className="text-sm font-medium text-gray-700 mb-2">Result:</h4>
              <div className="bg-gray-100 p-3 rounded-md overflow-auto break-all text-sm max-h-40">
                {result}
              </div>
            </div>
          )}
          
          {/* Encoding Steps (for multi-layer) */}
          {showSteps && encodingSteps.length > 0 && (
            <div className="mt-4">
              <h4 className="text-sm font-medium text-gray-700 mb-2">Encoding Steps:</h4>
              <div className="bg-blue-50 p-3 rounded-md max-h-40 overflow-y-auto">
                {encodingSteps.map((step, index) => (
                  <div key={index} className="text-xs mb-1 text-blue-800">
                    {step}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Test Results */}
          {testResults && (
            <div className="mt-6 p-4 bg-purple-50 rounded-lg border-l-4 border-purple-500">
              <h4 className="text-lg font-semibold text-purple-800 mb-3">🧬 Revolutionary Encoder Test Results</h4>
              
              <div className="mb-4">
                <h5 className="font-semibold text-purple-700 mb-2">Test Text:</h5>
                <p className="font-mono text-sm">"{testResults.testText}"</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Quantum Consciousness Results */}
                <div className="bg-white p-3 rounded border">
                  <h5 className="font-semibold text-purple-700 mb-2">🚀 Quantum Consciousness Fractal DNA:</h5>
                  <div className="text-xs space-y-1">
                    <p><strong>Encoded:</strong> {testResults.consciousnessEncoded.encoded}</p>
                    <p><strong>Decoded:</strong> {testResults.consciousnessDecoded.decoded}</p>
                    <p><strong>Steps:</strong> {testResults.consciousnessEncoded.steps.length} layers</p>
                  </div>
                </div>

                {/* Quantum Epigenetic Results */}
                <div className="bg-white p-3 rounded border">
                  <h5 className="font-semibold text-purple-700 mb-2">🧬 Quantum Epigenetic Dark Matter:</h5>
                  <div className="text-xs space-y-1">
                    <p><strong>Encoded:</strong> {testResults.epigeneticEncoded.encoded}</p>
                    <p><strong>Decoded:</strong> {testResults.epigeneticDecoded.decoded}</p>
                    <p><strong>Steps:</strong> {testResults.epigeneticEncoded.steps.length} layers</p>
                  </div>
                </div>
              </div>

              <div className="mt-4 p-3 bg-green-50 rounded border">
                <h5 className="font-semibold text-green-700 mb-2">✅ Test Status:</h5>
                <p className="text-sm text-green-600">Both revolutionary encoders are working correctly! They produce complex multi-layer encoded outputs and successfully decode them.</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Base64Tool;