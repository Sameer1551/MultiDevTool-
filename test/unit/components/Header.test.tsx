import React from 'react';
import { render, screen, waitFor } from '@test/setup/test-utils';
import Header from '@/components/Header';

// Mock the clock functionality
jest.mock('@/components/Header', () => {
  const originalModule = jest.requireActual('@/components/Header');
  return {
    ...originalModule,
    // We'll test the component without the real clock logic
  };
});

describe('Header Component', () => {
  beforeEach(() => {
    // Mock the current time
    jest.useFakeTimers();
    jest.setSystemTime(new Date('2025-01-10T12:00:00Z'));
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('renders the main title', () => {
    render(<Header />);
    expect(screen.getByText('Multi Use DEV Tools')).toBeInTheDocument();
  });

  it('renders the menu button', () => {
    render(<Header />);
    expect(screen.getByRole('button', { name: /menu/i })).toBeInTheDocument();
  });

  it('shows time displays on larger screens', () => {
    render(<Header />);
    // The time elements should be present but might be hidden on small screens
    expect(screen.getByText(/IST:/)).toBeInTheDocument();
    expect(screen.getByText(/GMT:/)).toBeInTheDocument();
  });

  it('opens menu when menu button is clicked', async () => {
    render(<Header />);
    const menuButton = screen.getByRole('button', { name: /menu/i });
    
    menuButton.click();
    
    await waitFor(() => {
      expect(screen.getByText('JWT Converter')).toBeInTheDocument();
      expect(screen.getByText('Base64 Encode/Decode')).toBeInTheDocument();
      expect(screen.getByText('Time Converter')).toBeInTheDocument();
    });
  });

  it('closes menu when tool is selected', async () => {
    render(<Header />);
    const menuButton = screen.getByRole('button', { name: /menu/i });
    
    menuButton.click();
    
    await waitFor(() => {
      expect(screen.getByText('JWT Converter')).toBeInTheDocument();
    });
    
    const jwtButton = screen.getByText('JWT Converter');
    jwtButton.click();
    
    await waitFor(() => {
      expect(screen.queryByText('JWT Converter')).not.toBeInTheDocument();
    });
  });

  it('dispatches custom event when tool is clicked', async () => {
    const mockDispatchEvent = jest.spyOn(window, 'dispatchEvent');
    
    render(<Header />);
    const menuButton = screen.getByRole('button', { name: /menu/i });
    
    menuButton.click();
    
    await waitFor(() => {
      expect(screen.getByText('JWT Converter')).toBeInTheDocument();
    });
    
    const jwtButton = screen.getByText('JWT Converter');
    jwtButton.click();
    
    expect(mockDispatchEvent).toHaveBeenCalledWith(
      expect.objectContaining({
        type: 'open-tool',
        detail: 'jwt'
      })
    );
    
    mockDispatchEvent.mockRestore();
  });

  it('has proper styling classes', () => {
    render(<Header />);
    const header = screen.getByRole('banner');
    expect(header).toHaveClass('bg-gradient-to-r', 'from-slate-700', 'to-purple-800');
  });
});

