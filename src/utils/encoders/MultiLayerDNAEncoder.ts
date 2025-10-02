/**
 * Multi-Layer DNA Encoder/Decoder Utility
 * 4-layer DNA encoding: Text → ASCII → Hex → Binary → Advanced DNA Format
 */

export interface MultiLayerDNAResult {
  encoded: string;
  decoded: string;
  steps: string[];
  asciiValues: number[];
  hexString: string;
  binaryString: string;
  dnaSequence: string;
  error?: string;
}

export class MultiLayerDNAEncoder {
  // Advanced DNA mapping with more sophisticated patterns
  private static readonly dnaMapping: { [key: string]: string } = {
    // Standard 2-bit mappings
    '00': 'A', '01': 'T', '10': 'G', '11': 'C',
    
    // Extended 4-bit mappings for more complex patterns
    '0000': 'AA', '0001': 'AT', '0010': 'AG', '0011': 'AC',
    '0100': 'TA', '0101': 'TT', '0110': 'TG', '0111': 'TC',
    '1000': 'GA', '1001': 'GT', '1010': 'GG', '1011': 'GC',
    '1100': 'CA', '1101': 'CT', '1110': 'CG', '1111': 'CC',
    
    // Special control sequences
    '11111111': 'START', // Start codon
    '00000000': 'STOP',  // Stop codon
    '10101010': 'SPACE', // Space representation
    '01010101': 'NEWLINE' // Newline representation
  };

  // Reverse mapping for decoding
  private static readonly reverseDnaMapping: { [key: string]: string } = Object.fromEntries(
    Object.entries(this.dnaMapping).map(([key, value]) => [value, key])
  );

  /**
   * Layer 1: Convert text to ASCII values
   */
  private static textToASCII(text: string): number[] {
    return text.split('').map(char => char.charCodeAt(0));
  }

  /**
   * Layer 1 Reverse: Convert ASCII values to text
   */
  private static asciiToText(asciiValues: number[]): string {
    return asciiValues.map(code => String.fromCharCode(code)).join('');
  }

  /**
   * Layer 2: Convert ASCII values to hexadecimal
   */
  private static asciiToHex(asciiValues: number[]): string {
    return asciiValues.map(code => 
      code.toString(16).padStart(2, '0').toUpperCase()
    ).join('');
  }

  /**
   * Layer 2 Reverse: Convert hexadecimal to ASCII values
   */
  private static hexToASCII(hexString: string): number[] {
    const hexPairs = hexString.match(/.{2}/g) || [];
    return hexPairs.map(pair => parseInt(pair, 16));
  }

  /**
   * Layer 3: Convert hexadecimal to binary
   */
  private static hexToBinary(hexString: string): string {
    return hexString.split('').map(hex => 
      parseInt(hex, 16).toString(2).padStart(4, '0')
    ).join('');
  }

  /**
   * Layer 3 Reverse: Convert binary to hexadecimal
   */
  private static binaryToHex(binaryString: string): string {
    const binaryGroups = binaryString.match(/.{4}/g) || [];
    return binaryGroups.map(group => 
      parseInt(group, 2).toString(16).toUpperCase()
    ).join('');
  }

  /**
   * Layer 4: Convert binary to advanced DNA format
   */
  private static binaryToDNA(binaryString: string): string {
    let dnaSequence = '';
    let i = 0;
    
    while (i < binaryString.length) {
      // Check for special 8-bit sequences first
      if (i + 8 <= binaryString.length) {
        const eightBit = binaryString.substring(i, i + 8);
        if (this.dnaMapping[eightBit]) {
          dnaSequence += this.dnaMapping[eightBit] + ' ';
          i += 8;
          continue;
        }
      }
      
      // Check for 4-bit sequences
      if (i + 4 <= binaryString.length) {
        const fourBit = binaryString.substring(i, i + 4);
        if (this.dnaMapping[fourBit]) {
          dnaSequence += this.dnaMapping[fourBit] + ' ';
          i += 4;
          continue;
        }
      }
      
      // Default to 2-bit sequences
      if (i + 2 <= binaryString.length) {
        const twoBit = binaryString.substring(i, i + 2);
        dnaSequence += this.dnaMapping[twoBit] || 'N' + ' ';
        i += 2;
      } else {
        // Handle remaining single bit
        const singleBit = binaryString.substring(i);
        dnaSequence += (singleBit === '1' ? 'G' : 'A') + ' ';
        i++;
      }
    }
    
    return dnaSequence.trim();
  }

  /**
   * Layer 4 Reverse: Convert DNA format to binary
   */
  private static dnaToBinary(dnaSequence: string): string {
    const dnaBases = dnaSequence.split(' ').filter(base => base.length > 0);
    let binaryString = '';
    
    for (const base of dnaBases) {
      const binary = this.reverseDnaMapping[base];
      if (binary) {
        binaryString += binary;
      } else {
        // Handle unknown bases by mapping to default
        binaryString += '00'; // Default to 'A' mapping
      }
    }
    
    return binaryString;
  }

  /**
   * Encode text using 4-layer DNA encoding
   */
  static encode(text: string): MultiLayerDNAResult {
    try {
      const steps: string[] = [];
      
      // Layer 1: Text to ASCII
      const asciiValues = this.textToASCII(text);
      steps.push(`Layer 1 (ASCII): [${asciiValues.join(', ')}]`);
      
      // Layer 2: ASCII to Hex
      const hexString = this.asciiToHex(asciiValues);
      steps.push(`Layer 2 (Hex): ${hexString}`);
      
      // Layer 3: Hex to Binary
      const binaryString = this.hexToBinary(hexString);
      steps.push(`Layer 3 (Binary): ${binaryString}`);
      
      // Layer 4: Binary to DNA
      const dnaSequence = this.binaryToDNA(binaryString);
      steps.push(`Layer 4 (DNA): ${dnaSequence}`);
      
      return {
        encoded: dnaSequence,
        decoded: text,
        steps,
        asciiValues,
        hexString,
        binaryString,
        dnaSequence
      };
    } catch (error) {
      return {
        encoded: '',
        decoded: '',
        steps: [],
        asciiValues: [],
        hexString: '',
        binaryString: '',
        dnaSequence: '',
        error: `Multi-layer DNA encoding error: ${error instanceof Error ? error.message : 'Unknown error'}`
      };
    }
  }

  /**
   * Decode DNA sequence using 4-layer decoding
   */
  static decode(dnaSequence: string): MultiLayerDNAResult {
    try {
      const steps: string[] = [];
      
      // Validate DNA sequence
      const validBases = /^[ATGC\s]+$/i;
      if (!validBases.test(dnaSequence)) {
        throw new Error('Invalid DNA sequence. Only A, T, G, C bases and spaces are allowed.');
      }
      
      // Layer 4 Reverse: DNA to Binary
      const binaryString = this.dnaToBinary(dnaSequence);
      steps.push(`Reverse Layer 4 (DNA → Binary): ${binaryString}`);
      
      // Layer 3 Reverse: Binary to Hex
      const hexString = this.binaryToHex(binaryString);
      steps.push(`Reverse Layer 3 (Binary → Hex): ${hexString}`);
      
      // Layer 2 Reverse: Hex to ASCII
      const asciiValues = this.hexToASCII(hexString);
      steps.push(`Reverse Layer 2 (Hex → ASCII): [${asciiValues.join(', ')}]`);
      
      // Layer 1 Reverse: ASCII to Text
      const text = this.asciiToText(asciiValues);
      steps.push(`Reverse Layer 1 (ASCII → Text): ${text}`);
      
      return {
        encoded: dnaSequence,
        decoded: text,
        steps,
        asciiValues,
        hexString,
        binaryString,
        dnaSequence
      };
    } catch (error) {
      return {
        encoded: dnaSequence,
        decoded: '',
        steps: [],
        asciiValues: [],
        hexString: '',
        binaryString: '',
        dnaSequence: '',
        error: `Multi-layer DNA decoding error: ${error instanceof Error ? error.message : 'Unknown error'}`
      };
    }
  }

  /**
   * Get layer information for display
   */
  static getLayerInfo(): string[] {
    return [
      'Multi-Layer DNA Encoding Process:',
      '',
      'Layer 1: Text → ASCII Values',
      '  • Convert each character to its ASCII code',
      '  • Example: "Hi" → [72, 105]',
      '',
      'Layer 2: ASCII → Hexadecimal',
      '  • Convert ASCII codes to hex representation',
      '  • Example: [72, 105] → "4869"',
      '',
      'Layer 3: Hex → Binary',
      '  • Convert each hex digit to 4-bit binary',
      '  • Example: "4869" → "0100100001101001"',
      '',
      'Layer 4: Binary → Advanced DNA',
      '  • Map binary patterns to DNA bases',
      '  • Uses 2-bit, 4-bit, and 8-bit patterns',
      '  • Special sequences: START, STOP, SPACE, NEWLINE',
      '  • Example: "0100100001101001" → "AT AA GA GT"'
    ];
  }

  /**
   * Get DNA base statistics
   */
  static getDNAStatistics(dnaSequence: string): { [key: string]: number } {
    const stats: { [key: string]: number } = { A: 0, T: 0, G: 0, C: 0 };
    
    dnaSequence.toUpperCase().split('').forEach(base => {
      if (stats.hasOwnProperty(base)) {
        stats[base]++;
      }
    });
    
    return stats;
  }

  /**
   * Validate DNA sequence format
   */
  static isValidDNASequence(sequence: string): boolean {
    return /^[ATGC\s]+$/i.test(sequence);
  }

  /**
   * Get encoding efficiency (compression ratio)
   */
  static getEncodingEfficiency(originalText: string, dnaSequence: string): number {
    const originalBits = originalText.length * 8;
    const dnaBits = dnaSequence.replace(/\s/g, '').length * 2; // Each DNA base = 2 bits
    return Math.round((1 - dnaBits / originalBits) * 100);
  }
}
