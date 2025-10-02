import { render, screen, fireEvent, waitFor } from '@test/setup/test-utils';
import App from '@/App';
import { createMockJsonData } from '@test/setup/test-utils';

describe('JSON Processing Workflow', () => {
  it('should complete the full JSON processing workflow', async () => {
    const mockData = createMockJsonData();
    const jsonString = JSON.stringify(mockData, null, 2);
    
    render(<App />);
    
    // 1. Navigate to JSON Editor
    const jsonInput = screen.getByPlaceholderText('Paste your JSON here...');
    expect(jsonInput).toBeInTheDocument();
    
    // 2. Input JSON data
    fireEvent.change(jsonInput, { target: { value: jsonString } });
    
    // 3. Wait for auto-parsing
    await waitFor(() => {
      expect(screen.getByText('View as JSON')).toBeInTheDocument();
    });
    
    // 4. Verify table view is displayed
    expect(screen.getByText('Grid View')).toBeInTheDocument();
    
    // 5. Switch to JSON view
    const viewButton = screen.getByRole('button', { name: /view as json/i });
    fireEvent.click(viewButton);
    
    await waitFor(() => {
      expect(screen.getByText('Table View')).toBeInTheDocument();
    });
    
    // 6. Test search functionality
    const searchInput = screen.getByPlaceholderText('Search in data...');
    fireEvent.change(searchInput, { target: { value: 'John' } });
    
    await waitFor(() => {
      expect(screen.getByText(/1 result/i)).toBeInTheDocument();
    });
    
    // 7. Test CSV export
    const downloadButton = screen.getByRole('button', { name: /download csv/i });
    expect(downloadButton).toBeInTheDocument();
    expect(downloadButton).not.toBeDisabled();
  });
  
  it('should handle invalid JSON gracefully', async () => {
    render(<App />);
    
    const jsonInput = screen.getByPlaceholderText('Paste your JSON here...');
    const invalidJson = '{ "invalid": json }';
    
    fireEvent.change(jsonInput, { target: { value: invalidJson } });
    
    // Try to toggle view with invalid JSON
    const viewButton = screen.getByRole('button', { name: /view as grid/i });
    fireEvent.click(viewButton);
    
    await waitFor(() => {
      expect(screen.getByText(/Invalid JSON format/i)).toBeInTheDocument();
    });
  });
  
  it('should handle empty JSON array', async () => {
    render(<App />);
    
    const jsonInput = screen.getByPlaceholderText('Paste your JSON here...');
    const emptyArray = '[]';
    
    fireEvent.change(jsonInput, { target: { value: emptyArray } });
    
    const viewButton = screen.getByRole('button', { name: /view as grid/i });
    fireEvent.click(viewButton);
    
    await waitFor(() => {
      expect(screen.getByText(/JSON array is empty/i)).toBeInTheDocument();
    });
  });
  
  it('should process nested JSON objects correctly', async () => {
    const nestedData = [
      {
        "user": {
          "profile": {
            "name": "John Doe",
            "contact": {
              "email": "john@example.com",
              "phone": "+1234567890"
            }
          },
          "preferences": {
            "theme": "dark",
            "notifications": true
          }
        }
      }
    ];
    
    render(<App />);
    
    const jsonInput = screen.getByPlaceholderText('Paste your JSON here...');
    fireEvent.change(jsonInput, { target: { value: JSON.stringify(nestedData) } });
    
    await waitFor(() => {
      expect(screen.getByText('View as JSON')).toBeInTheDocument();
    });
    
    // Verify flattened headers are created
    expect(screen.getByText('user.profile.name')).toBeInTheDocument();
    expect(screen.getByText('user.profile.contact.email')).toBeInTheDocument();
    expect(screen.getByText('user.preferences.theme')).toBeInTheDocument();
  });
});

