/**
 * Base64 Encoder/Decoder Utility
 * Standard Base64 encoding and decoding functions
 */

export interface Base64Result {
  encoded: string;
  decoded: string;
  error?: string;
}

export class Base64Encoder {
  /**
   * Encode text to Base64
   */
  static encode(text: string): Base64Result {
    try {
      const encoded = btoa(text);
      return { encoded, decoded: text };
    } catch (error) {
      return { 
        encoded: '', 
        decoded: '', 
        error: `Base64 encoding error: ${error instanceof Error ? error.message : 'Unknown error'}` 
      };
    }
  }

  /**
   * Decode Base64 to text
   */
  static decode(encodedText: string): Base64Result {
    try {
      const decoded = atob(encodedText);
      return { encoded: encodedText, decoded };
    } catch (error) {
      return { 
        encoded: encodedText, 
        decoded: '', 
        error: 'Invalid Base64 format' 
      };
    }
  }

  /**
   * Check if string is valid Base64
   */
  static isValidBase64(str: string): boolean {
    try {
      return btoa(atob(str)) === str;
    } catch (err) {
      return false;
    }
  }
}
