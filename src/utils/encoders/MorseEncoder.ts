/**
 * Morse Code Encoder/Decoder Utility with Custom Extensions
 * Standard Morse code plus custom extensions for special characters
 */

export interface MorseResult {
  encoded: string;
  decoded: string;
  wordCount: number;
  characterCount: number;
  error?: string;
}

export class MorseEncoder {
  // Extended Morse code mapping including custom extensions
  private static readonly morseCode: { [key: string]: string } = {
    // Letters
    'A': '.-', 'B': '-...', 'C': '-.-.', 'D': '-..', 'E': '.', 'F': '..-.',
    'G': '--.', 'H': '....', 'I': '..', 'J': '.---', 'K': '-.-', 'L': '.-..',
    'M': '--', 'N': '-.', 'O': '---', 'P': '.--.', 'Q': '--.-', 'R': '.-.',
    'S': '...', 'T': '-', 'U': '..-', 'V': '...-', 'W': '.--', 'X': '-..-',
    'Y': '-.--', 'Z': '--..',
    
    // Numbers
    '0': '-----', '1': '.----', '2': '..---', '3': '...--', '4': '....-',
    '5': '.....', '6': '-....', '7': '--...', '8': '---..', '9': '----.',
    
    // Standard punctuation
    '.': '.-.-.-', ',': '--..--', '?': '..--..', "'": '.----.', '!': '-.-.--',
    '/': '-..-.', '(': '-.--.', ')': '-.--.-', '&': '.-...', ':': '---...',
    ';': '-.-.-.', '=': '-...-', '+': '.-.-.', '-': '-....-', '_': '..--.-',
    '"': '.-..-.', '$': '...-..-', '@': '.--.-.',
    
    // Custom extensions
    ' ': '/',           // Space between words
    '\n': '//',         // New line
    '\t': '///',        // Tab
    '[': '-.--.',       // Square brackets
    ']': '-.--.-',
    '{': '-.--.',       // Curly braces
    '}': '-.--.-',
    '#': '....-',       // Hash
    '%': '-..-.',       // Percent
    '^': '..--.',       // Caret
    '~': '.-.-',        // Tilde
    '`': '.----.',      // Backtick
    '|': '-..-.',       // Pipe
    '\\': '-..-.',      // Backslash
    '<': '-.--.',       // Angle brackets
    '>': '-.--.-'
  };

  // Reverse mapping for decoding
  private static readonly reverseMorseCode: { [key: string]: string } = Object.fromEntries(
    Object.entries(this.morseCode).map(([key, value]) => [value, key])
  );

  /**
   * Encode text to Morse code
   */
  static encode(text: string): MorseResult {
    try {
      const encoded = text.toUpperCase().split('').map(char => 
        this.morseCode[char] || char // Keep unknown characters as-is
      ).join(' ');
      
      const wordCount = text.split(/\s+/).filter(word => word.length > 0).length;
      const characterCount = text.length;
      
      return { 
        encoded, 
        decoded: text, 
        wordCount, 
        characterCount 
      };
    } catch (error) {
      return { 
        encoded: '', 
        decoded: '', 
        wordCount: 0, 
        characterCount: 0, 
        error: `Morse encoding error: ${error instanceof Error ? error.message : 'Unknown error'}` 
      };
    }
  }

  /**
   * Decode Morse code to text
   */
  static decode(morseText: string): MorseResult {
    try {
      const decoded = morseText.split(' ').map(code => 
        this.reverseMorseCode[code] || code // Keep unknown codes as-is
      ).join('');
      
      const wordCount = decoded.split(/\s+/).filter(word => word.length > 0).length;
      const characterCount = decoded.length;
      
      return { 
        encoded: morseText, 
        decoded, 
        wordCount, 
        characterCount 
      };
    } catch (error) {
      return { 
        encoded: morseText, 
        decoded: '', 
        wordCount: 0, 
        characterCount: 0, 
        error: `Morse decoding error: ${error instanceof Error ? error.message : 'Unknown error'}` 
      };
    }
  }

  /**
   * Get Morse code information
   */
  static getMorseInfo(): string[] {
    return [
      'Morse Code with Custom Extensions:',
      '',
      'Standard Characters:',
      '• Letters: A-Z',
      '• Numbers: 0-9',
      '• Punctuation: . , ? ! / ( ) & : ; = + - _ " $ @',
      '',
      'Custom Extensions:',
      '• Space: /',
      '• New Line: //',
      '• Tab: ///',
      '• Brackets: [ ] { } < >',
      '• Special: # % ^ ~ ` | \\',
      '',
      'Format: Each character separated by space, words separated by /'
    ];
  }

  /**
   * Get supported characters
   */
  static getSupportedCharacters(): string[] {
    return Object.keys(this.morseCode).filter(char => char.length === 1);
  }

  /**
   * Validate Morse code format
   */
  static isValidMorseCode(morseText: string): boolean {
    const morsePattern = /^[.\-\/\s]*$/;
    return morsePattern.test(morseText);
  }

  /**
   * Get Morse code statistics
   */
  static getMorseStatistics(morseText: string): { dots: number; dashes: number; spaces: number; slashes: number } {
    const stats = { dots: 0, dashes: 0, spaces: 0, slashes: 0 };
    
    morseText.split('').forEach(char => {
      switch (char) {
        case '.':
          stats.dots++;
          break;
        case '-':
          stats.dashes++;
          break;
        case ' ':
          stats.spaces++;
          break;
        case '/':
          stats.slashes++;
          break;
      }
    });
    
    return stats;
  }

  /**
   * Play Morse code (visual representation)
   */
  static getVisualMorse(morseText: string): string {
    return morseText
      .replace(/\./g, '●')  // Dots as filled circles
      .replace(/-/g, '▬')   // Dashes as rectangles
      .replace(/\//g, '⧸')  // Slashes as diagonal lines
      .replace(/ /g, '␣');  // Spaces as visible space symbol
  }
}
