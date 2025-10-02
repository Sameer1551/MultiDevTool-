/**
 * DNA-Style Encoder/Decoder Utility
 * Converts text to DNA-like sequences using A, T, G, C bases
 */

export interface DNAResult {
  encoded: string;
  decoded: string;
  binary: string;
  error?: string;
}

export class DNAEncoder {
  // DNA mapping: binary pairs to DNA bases
  private static readonly dnaMapping: { [key: string]: string } = {
    '00': 'A', '01': 'T', '10': 'G', '11': 'C'
  };

  // Reverse DNA mapping: DNA bases to binary pairs
  private static readonly reverseDnaMapping: { [key: string]: string } = {
    'A': '00', 'T': '01', 'G': '10', 'C': '11'
  };

  /**
   * Convert text to binary string
   */
  private static textToBinary(text: string): string {
    return text.split('').map(char => 
      char.charCodeAt(0).toString(2).padStart(8, '0')
    ).join('');
  }

  /**
   * Convert binary string to text
   */
  private static binaryToText(binary: string): string {
    return binary.match(/.{8}/g)?.map(byte => 
      String.fromCharCode(parseInt(byte, 2))
    ).join('') || '';
  }

  /**
   * Encode text to DNA sequence
   */
  static encode(text: string): DNAResult {
    try {
      // Convert text to binary
      const binary = this.textToBinary(text);
      
      // Convert binary pairs to DNA bases
      const dnaSequence = binary.match(/.{2}/g)?.map(pair => 
        this.dnaMapping[pair] || 'N' // 'N' for invalid pairs
      ).join('') || '';
      
      return { 
        encoded: dnaSequence, 
        decoded: text, 
        binary: binary 
      };
    } catch (error) {
      return { 
        encoded: '', 
        decoded: '', 
        binary: '', 
        error: `DNA encoding error: ${error instanceof Error ? error.message : 'Unknown error'}` 
      };
    }
  }

  /**
   * Decode DNA sequence to text
   */
  static decode(dnaSequence: string): DNAResult {
    try {
      // Validate DNA sequence (only A, T, G, C allowed)
      const validBases = /^[ATGC]*$/i;
      if (!validBases.test(dnaSequence)) {
        throw new Error('Invalid DNA sequence. Only A, T, G, C bases are allowed.');
      }

      // Convert DNA bases to binary pairs
      const binary = dnaSequence.toUpperCase().split('').map(base => 
        this.reverseDnaMapping[base] || '00' // Default to '00' for invalid bases
      ).join('');
      
      // Convert binary to text
      const text = this.binaryToText(binary);
      
      return { 
        encoded: dnaSequence, 
        decoded: text, 
        binary: binary 
      };
    } catch (error) {
      return { 
        encoded: dnaSequence, 
        decoded: '', 
        binary: '', 
        error: `DNA decoding error: ${error instanceof Error ? error.message : 'Unknown error'}` 
      };
    }
  }

  /**
   * Get DNA encoding information
   */
  static getEncodingInfo(): string[] {
    return [
      'DNA Encoding Process:',
      '1. Convert text to binary (8 bits per character)',
      '2. Group binary into pairs',
      '3. Map pairs to DNA bases:',
      '   • 00 → A (Adenine)',
      '   • 01 → T (Thymine)', 
      '   • 10 → G (Guanine)',
      '   • 11 → C (Cytosine)',
      '4. Result: DNA-like sequence (e.g., "ATGCGATCG")'
    ];
  }

  /**
   * Validate DNA sequence
   */
  static isValidDNASequence(sequence: string): boolean {
    return /^[ATGC]*$/i.test(sequence);
  }

  /**
   * Get DNA base statistics
   */
  static getBaseStatistics(dnaSequence: string): { [key: string]: number } {
    const stats: { [key: string]: number } = { A: 0, T: 0, G: 0, C: 0 };
    
    dnaSequence.toUpperCase().split('').forEach(base => {
      if (stats.hasOwnProperty(base)) {
        stats[base]++;
      }
    });
    
    return stats;
  }
}
