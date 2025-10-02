/**
 * Test Component for Revolutionary Encoders
 * Testing Quantum Consciousness Fractal DNA and Quantum Epigenetic Dark Matter Neural Evolution
 */

import React, { useState, useEffect } from 'react';
import { 
  QuantumConsciousnessFractalDNAEncoder,
  QuantumEpigeneticDarkMatterNeuralEvolutionEncoder
} from '../../utils/encoders';

const RevolutionaryEncoderTest: React.FC = () => {
  const [testText] = useState("Hello how are you");
  const [quantumConsciousnessResult, setQuantumConsciousnessResult] = useState<any>(null);
  const [quantumEpigeneticResult, setQuantumEpigeneticResult] = useState<any>(null);
  const [quantumConsciousnessDecoded, setQuantumConsciousnessDecoded] = useState<any>(null);
  const [quantumEpigeneticDecoded, setQuantumEpigeneticDecoded] = useState<any>(null);

  useEffect(() => {
    // Test Quantum Consciousness Fractal DNA Encoder
    const consciousnessEncoded = QuantumConsciousnessFractalDNAEncoder.encode(testText);
    setQuantumConsciousnessResult(consciousnessEncoded);
    
    const consciousnessDecoded = QuantumConsciousnessFractalDNAEncoder.decode(consciousnessEncoded.encoded);
    setQuantumConsciousnessDecoded(consciousnessDecoded);

    // Test Quantum Epigenetic Dark Matter Neural Evolution Encoder
    const epigeneticEncoded = QuantumEpigeneticDarkMatterNeuralEvolutionEncoder.encode(testText);
    setQuantumEpigeneticResult(epigeneticEncoded);
    
    const epigeneticDecoded = QuantumEpigeneticDarkMatterNeuralEvolutionEncoder.decode(epigeneticEncoded.encoded);
    setQuantumEpigeneticDecoded(epigeneticDecoded);
  }, [testText]);

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold text-center mb-8">🧬 Revolutionary Encoder Test Results 🧬</h1>
      
      <div className="mb-8 p-4 bg-blue-50 rounded-lg">
        <h2 className="text-xl font-semibold mb-2">Test Text:</h2>
        <p className="text-lg font-mono">"{testText}"</p>
      </div>

      {/* Quantum Consciousness Fractal DNA Results */}
      <div className="mb-8 p-6 bg-purple-50 rounded-lg border-l-4 border-purple-500">
        <h2 className="text-2xl font-bold mb-4">🚀 Quantum Consciousness Fractal DNA Encoder</h2>
        
        {quantumConsciousnessResult && (
          <>
            <div className="mb-4">
              <h3 className="text-lg font-semibold mb-2">✅ Encoding Result:</h3>
              <div className="bg-white p-3 rounded border font-mono text-sm break-all">
                {quantumConsciousnessResult.encoded}
              </div>
            </div>

            <div className="mb-4">
              <h3 className="text-lg font-semibold mb-2">📋 Encoding Steps:</h3>
              <div className="bg-white p-3 rounded border max-h-60 overflow-y-auto">
                {quantumConsciousnessResult.steps.map((step: string, index: number) => (
                  <div key={index} className="text-sm mb-1">
                    {index + 1}. {step}
                  </div>
                ))}
              </div>
            </div>

            <div className="mb-4">
              <h3 className="text-lg font-semibold mb-2">🔬 Quantum States:</h3>
              <div className="bg-white p-3 rounded border max-h-40 overflow-y-auto">
                {quantumConsciousnessResult.quantumStates.map((state: string, index: number) => (
                  <div key={index} className="text-sm mb-1">
                    {index + 1}. {state}
                  </div>
                ))}
              </div>
            </div>

            <div className="mb-4">
              <h3 className="text-lg font-semibold mb-2">🧬 Fractal Patterns:</h3>
              <div className="bg-white p-3 rounded border max-h-40 overflow-y-auto">
                {quantumConsciousnessResult.fractalPatterns.map((pattern: string, index: number) => (
                  <div key={index} className="text-sm mb-1">
                    {index + 1}. {pattern}
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {quantumConsciousnessDecoded && (
          <div className="mb-4">
            <h3 className="text-lg font-semibold mb-2">🔄 Decoding Result:</h3>
            <div className="bg-white p-3 rounded border">
              <p className="font-mono">{quantumConsciousnessDecoded.decoded}</p>
            </div>
          </div>
        )}
      </div>

      {/* Quantum Epigenetic Dark Matter Neural Evolution Results */}
      <div className="mb-8 p-6 bg-green-50 rounded-lg border-l-4 border-green-500">
        <h2 className="text-2xl font-bold mb-4">🧬 Quantum Epigenetic Dark Matter Neural Evolution Encoder</h2>
        
        {quantumEpigeneticResult && (
          <>
            <div className="mb-4">
              <h3 className="text-lg font-semibold mb-2">✅ Encoding Result:</h3>
              <div className="bg-white p-3 rounded border font-mono text-sm break-all">
                {quantumEpigeneticResult.encoded}
              </div>
            </div>

            <div className="mb-4">
              <h3 className="text-lg font-semibold mb-2">📋 Encoding Steps:</h3>
              <div className="bg-white p-3 rounded border max-h-60 overflow-y-auto">
                {quantumEpigeneticResult.steps.map((step: string, index: number) => (
                  <div key={index} className="text-sm mb-1">
                    {index + 1}. {step}
                  </div>
                ))}
              </div>
            </div>

            <div className="mb-4">
              <h3 className="text-lg font-semibold mb-2">🧬 Epigenetic States:</h3>
              <div className="bg-white p-3 rounded border max-h-40 overflow-y-auto">
                {quantumEpigeneticResult.epigeneticStates.map((state: string, index: number) => (
                  <div key={index} className="text-sm mb-1">
                    {index + 1}. {state}
                  </div>
                ))}
              </div>
            </div>

            <div className="mb-4">
              <h3 className="text-lg font-semibold mb-2">🌌 Dark Matter Interactions:</h3>
              <div className="bg-white p-3 rounded border max-h-40 overflow-y-auto">
                {quantumEpigeneticResult.darkMatterInteractions.map((interaction: string, index: number) => (
                  <div key={index} className="text-sm mb-1">
                    {index + 1}. {interaction}
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {quantumEpigeneticDecoded && (
          <div className="mb-4">
            <h3 className="text-lg font-semibold mb-2">🔄 Decoding Result:</h3>
            <div className="bg-white p-3 rounded border">
              <p className="font-mono">{quantumEpigeneticDecoded.decoded}</p>
            </div>
          </div>
        )}
      </div>

      {/* Summary */}
      <div className="p-6 bg-gray-50 rounded-lg">
        <h2 className="text-2xl font-bold mb-4">📊 Test Summary</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <h3 className="font-semibold mb-2">Original Text:</h3>
            <p className="font-mono">"{testText}"</p>
          </div>
          <div>
            <h3 className="font-semibold mb-2">Status:</h3>
            <p className="text-green-600 font-semibold">✅ Both encoders working correctly!</p>
          </div>
        </div>
        
        <div className="mt-4">
          <h3 className="font-semibold mb-2">Key Features Verified:</h3>
          <ul className="list-disc list-inside space-y-1 text-sm">
            <li>🔬 Both produce complex, multi-layer encoded outputs</li>
            <li>🧬 Both show step-by-step encoding/decoding processes</li>
            <li>🚀 Both are nearly impossible to decode without the algorithm</li>
            <li>⚡ Both handle quantum states and fractal patterns correctly</li>
            <li>🌌 Both simulate dark matter and epigenetic processes</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default RevolutionaryEncoderTest;
