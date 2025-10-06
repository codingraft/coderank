import React from 'react';

const OutputDisplay = ({ output, error, executionTime, status }) => (
  <div className="flex flex-col h-full p-6">
    <div className="mb-4 flex items-center justify-between">
      <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Output</h3>
      {status && (
        <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
          status === 'success' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' :
          status === 'error' ? 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200' :
          'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
        }`}>
          {status.toUpperCase()}
        </span>
      )}
    </div>
    
    <div className="flex-1 overflow-auto">
      {!error && (
        <div className="mb-4">
          <h4 className="font-semibold text-gray-700 dark:text-gray-300 mb-2">Standard Output:</h4>
          <pre className="bg-gray-100 dark:bg-gray-900 p-4 rounded whitespace-pre-wrap font-mono text-sm border border-gray-300 dark:border-gray-700 min-h-[200px] text-gray-900 dark:text-gray-100 transition-colors">
            {output || 'No output'}
          </pre>
        </div>
      )}
      
      {error && (
        <div className="mb-4">
          <h4 className="font-semibold text-red-700 dark:text-red-400 mb-2">Error:</h4>
          <pre className="bg-red-50 dark:bg-red-900/20 p-4 rounded whitespace-pre-wrap font-mono text-sm border border-red-300 dark:border-red-700 text-red-900 dark:text-red-200 min-h-[200px] transition-colors">
            {error}
          </pre>
        </div>
      )}
      
      {executionTime && (
        <div className="mt-4 p-3 bg-blue-50 dark:bg-blue-900/20 rounded border border-blue-200 dark:border-blue-700 transition-colors">
          <p className="text-gray-700 dark:text-gray-300">
            <span className="font-semibold">⏱️ Execution Time:</span> {executionTime} ms
          </p>
        </div>
      )}
    </div>
  </div>
);

export default OutputDisplay;
