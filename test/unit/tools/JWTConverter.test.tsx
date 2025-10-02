import React from 'react';
import { render, screen, fireEvent, waitFor } from '@test/setup/test-utils';
import JWTConverter from '@/components/tools/JWTConverter';

describe('JWTConverter Component', () => {
  const mockOnClose = jest.fn();

  beforeEach(() => {
    mockOnClose.mockClear();
  });

  it('renders the converter modal', () => {
    render(<JWTConverter onClose={mockOnClose} />);
    
    expect(screen.getByText('JWT Converter')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Enter JWT or JSON payload')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /convert/i })).toBeInTheDocument();
  });

  it('closes modal when close button is clicked', () => {
    render(<JWTConverter onClose={mockOnClose} />);
    
    const closeButton = screen.getByRole('button', { name: '' });
    closeButton.click();
    
    expect(mockOnClose).toHaveBeenCalledTimes(1);
  });

  it('converts JWT token to JSON', async () => {
    const mockJWT = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c';
    
    render(<JWTConverter onClose={mockOnClose} />);
    
    const textarea = screen.getByPlaceholderText('Enter JWT or JSON payload');
    const convertButton = screen.getByRole('button', { name: /convert/i });
    
    fireEvent.change(textarea, { target: { value: mockJWT } });
    convertButton.click();
    
    await waitFor(() => {
      expect(screen.getByText(/sub/)).toBeInTheDocument();
      expect(screen.getByText(/name/)).toBeInTheDocument();
    });
  });

  it('converts JSON to JWT token', async () => {
    const mockJSON = '{"sub":"1234567890","name":"John Doe","iat":1516239022}';
    
    render(<JWTConverter onClose={mockOnClose} />);
    
    const textarea = screen.getByPlaceholderText('Enter JWT or JSON payload');
    const convertButton = screen.getByRole('button', { name: /convert/i });
    
    fireEvent.change(textarea, { target: { value: mockJSON } });
    convertButton.click();
    
    await waitFor(() => {
      const result = screen.getByRole('textbox', { hidden: true });
      expect(result).toHaveTextContent(/eyJ/);
    });
  });

  it('shows error for invalid JWT format', async () => {
    const invalidJWT = 'invalid.jwt.token.format';
    
    render(<JWTConverter onClose={mockOnClose} />);
    
    const textarea = screen.getByPlaceholderText('Enter JWT or JSON payload');
    const convertButton = screen.getByRole('button', { name: /convert/i });
    
    fireEvent.change(textarea, { target: { value: invalidJWT } });
    convertButton.click();
    
    await waitFor(() => {
      expect(screen.getByText(/Error:/)).toBeInTheDocument();
    });
  });

  it('shows error for invalid JSON format', async () => {
    const invalidJSON = '{"invalid": json}';
    
    render(<JWTConverter onClose={mockOnClose} />);
    
    const textarea = screen.getByPlaceholderText('Enter JWT or JSON payload');
    const convertButton = screen.getByRole('button', { name: /convert/i });
    
    fireEvent.change(textarea, { target: { value: invalidJSON } });
    convertButton.click();
    
    await waitFor(() => {
      expect(screen.getByText(/Error:/)).toBeInTheDocument();
    });
  });

  it('handles empty input gracefully', async () => {
    render(<JWTConverter onClose={mockOnClose} />);
    
    const convertButton = screen.getByRole('button', { name: /convert/i });
    convertButton.click();
    
    await waitFor(() => {
      expect(screen.getByText(/Error:/)).toBeInTheDocument();
    });
  });

  it('formats JSON output properly', async () => {
    const mockJSON = '{"test":"value","number":123}';
    
    render(<JWTConverter onClose={mockOnClose} />);
    
    const textarea = screen.getByPlaceholderText('Enter JWT or JSON payload');
    const convertButton = screen.getByRole('button', { name: /convert/i });
    
    fireEvent.change(textarea, { target: { value: mockJSON } });
    convertButton.click();
    
    await waitFor(() => {
      const result = screen.getByRole('textbox', { hidden: true });
      expect(result.textContent).toMatch(/eyJ/);
    });
  });
});

