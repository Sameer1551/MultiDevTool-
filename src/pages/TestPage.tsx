import React from 'react';
import JSONEditorTestRunner from './test/json-test-data/JSONEditorTestRunner';

const TestPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <JSONEditorTestRunner />
    </div>
  );
};

export default TestPage;
