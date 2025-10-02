/**
 * Multi-Layer Encoder/Decoder Utility
 * Implements 5-layer encryption: Base64 → ROT13 → Hex → Binary → Custom Cipher
 */

export interface MultiLayerResult {
  encoded: string;
  decoded: string;
  steps: string[];
  error?: string;
}

export class MultiLayerEncoder {
  // Custom substitution cipher mapping
  private static readonly customCipher: { [key: string]: string } = {
    'A': 'Z', 'B': 'Y', 'C': 'X', 'D': 'W', 'E': 'V', 'F': 'U', 'G': 'T',
    'H': 'S', 'I': 'R', 'J': 'Q', 'K': 'P', 'L': 'O', 'M': 'N', 'N': 'M',
    'O': 'L', 'P': 'K', 'Q': 'J', 'R': 'I', 'S': 'H', 'T': 'G', 'U': 'F',
    'V': 'E', 'W': 'D', 'X': 'C', 'Y': 'B', 'Z': 'A',
    'a': 'z', 'b': 'y', 'c': 'x', 'd': 'w', 'e': 'v', 'f': 'u', 'g': 't',
    'h': 's', 'i': 'r', 'j': 'q', 'k': 'p', 'l': 'o', 'm': 'n', 'n': 'm',
    'o': 'l', 'p': 'k', 'q': 'j', 'r': 'i', 's': 'h', 't': 'g', 'u': 'f',
    'v': 'e', 'w': 'd', 'x': 'c', 'y': 'b', 'z': 'a'
  };

  /**
   * Apply custom substitution cipher
   */
  private static applyCustomCipher(text: string): string {
    return text.split('').map(char => this.customCipher[char] || char).join('');
  }

  /**
   * Reverse custom substitution cipher
   */
  private static reverseCustomCipher(text: string): string {
    const reverseMapping = Object.fromEntries(
      Object.entries(this.customCipher).map(([key, value]) => [value, key])
    );
    return text.split('').map(char => reverseMapping[char] || char).join('');
  }

  /**
   * Convert text to binary
   */
  private static textToBinary(text: string): string {
    return text.split('').map(char => 
      char.charCodeAt(0).toString(2).padStart(8, '0')
    ).join(' ');
  }

  /**
   * Convert binary to text
   */
  private static binaryToText(binary: string): string {
    return binary.split(' ').map(bin => 
      String.fromCharCode(parseInt(bin, 2))
    ).join('');
  }

  /**
   * Convert text to hexadecimal
   */
  private static textToHex(text: string): string {
    return text.split('').map(char => 
      char.charCodeAt(0).toString(16).padStart(2, '0')
    ).join('');
  }

  /**
   * Convert hexadecimal to text
   */
  private static hexToText(hex: string): string {
    return hex.match(/.{2}/g)?.map(hexPair => 
      String.fromCharCode(parseInt(hexPair, 16))
    ).join('') || '';
  }

  /**
   * Apply ROT13 cipher
   */
  private static rot13(text: string): string {
    return text.split('').map(char => {
      const code = char.charCodeAt(0);
      if (code >= 65 && code <= 90) {
        return String.fromCharCode(((code - 65 + 13) % 26) + 65);
      } else if (code >= 97 && code <= 122) {
        return String.fromCharCode(((code - 97 + 13) % 26) + 97);
      }
      return char;
    }).join('');
  }

  /**
   * Encode text using 5-layer encryption
   */
  static encode(text: string): MultiLayerResult {
    try {
      const steps: string[] = [];
      let result = text;
      
      // Layer 1: Base64
      result = btoa(result);
      steps.push(`Layer 1 (Base64): ${result}`);
      
      // Layer 2: ROT13
      result = this.rot13(result);
      steps.push(`Layer 2 (ROT13): ${result}`);
      
      // Layer 3: Hex
      result = this.textToHex(result);
      steps.push(`Layer 3 (Hex): ${result}`);
      
      // Layer 4: Binary
      result = this.textToBinary(result);
      steps.push(`Layer 4 (Binary): ${result}`);
      
      // Layer 5: Custom substitution cipher
      result = this.applyCustomCipher(result);
      steps.push(`Layer 5 (Custom Cipher): ${result}`);
      
      return { encoded: result, decoded: text, steps };
    } catch (error) {
      return { 
        encoded: '', 
        decoded: '', 
        steps: [], 
        error: `Multi-layer encoding error: ${error instanceof Error ? error.message : 'Unknown error'}` 
      };
    }
  }

  /**
   * Decode text using 5-layer decryption
   */
  static decode(encodedText: string): MultiLayerResult {
    try {
      const steps: string[] = [];
      let result = encodedText;
      
      // Reverse Layer 5: Custom substitution cipher
      result = this.reverseCustomCipher(result);
      steps.push(`Reverse Layer 5 (Custom Cipher): ${result}`);
      
      // Reverse Layer 4: Binary
      result = this.binaryToText(result);
      steps.push(`Reverse Layer 4 (Binary): ${result}`);
      
      // Reverse Layer 3: Hex
      result = this.hexToText(result);
      steps.push(`Reverse Layer 3 (Hex): ${result}`);
      
      // Reverse Layer 2: ROT13
      result = this.rot13(result);
      steps.push(`Reverse Layer 2 (ROT13): ${result}`);
      
      // Reverse Layer 1: Base64
      result = atob(result);
      steps.push(`Reverse Layer 1 (Base64): ${result}`);
      
      return { encoded: encodedText, decoded: result, steps };
    } catch (error) {
      return { 
        encoded: encodedText, 
        decoded: '', 
        steps: [], 
        error: 'Invalid multi-layer encoded data' 
      };
    }
  }

  /**
   * Get layer information for display
   */
  static getLayerInfo(): string[] {
    return [
      'Layer 1: Base64 encoding',
      'Layer 2: ROT13 cipher',
      'Layer 3: Hexadecimal encoding',
      'Layer 4: Binary encoding',
      'Layer 5: Custom substitution cipher'
    ];
  }
}
