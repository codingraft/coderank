import React, { useState, useEffect } from 'react';

const CodeEditor = ({ onSubmit, initialCode, initialInput, initialLanguage }) => {
  const [code, setCode] = useState(initialCode || '');
  const [language, setLanguage] = useState(initialLanguage || 'python');
  const [input, setInput] = useState(initialInput || '');

  useEffect(() => {
    setCode(initialCode || '');
  }, [initialCode]);

  useEffect(() => {
    setLanguage(initialLanguage || 'python');
  }, [initialLanguage]);

  useEffect(() => {
    setInput(initialInput || '');
  }, [initialInput]);

  const handleSubmit = e => {
    e.preventDefault();
    onSubmit({ language, code, input });
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col h-full p-6 bg-white dark:bg-gray-800 transition-colors">
      <div className="mb-4">
        <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">Code Editor</h2>
        <div className="flex items-center gap-4 mb-4">
          <label className="font-semibold text-gray-700 dark:text-gray-300">Language:</label>
          <select 
            value={language} 
            onChange={e => setLanguage(e.target.value)} 
            className="p-2 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-white hover:border-blue-500 dark:hover:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
          >
            <option value="python">Python</option>
            <option value="javascript">JavaScript</option>
            <option value="java">Java</option>
            {/* <option value="cpp">C++</option> */}
          </select>
          <button 
            type="submit" 
            className="ml-auto bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700 transition font-semibold"
          >
            ▶ Run Code
          </button>
        </div>
      </div>
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <label className="font-semibold text-gray-700 dark:text-gray-300 mb-2">Code:</label>
        <textarea 
          placeholder="Write your code here..." 
          value={code} 
          onChange={e => setCode(e.target.value)} 
          required 
          className="flex-1 w-full p-3 mb-4 border border-gray-300 dark:border-gray-600 rounded font-mono text-sm resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors"
        />
        
        <label className="font-semibold text-gray-700 dark:text-gray-300 mb-2">Input (optional):</label>
        <textarea 
          rows={4} 
          placeholder="Enter input for your program..." 
          value={input} 
          onChange={e => setInput(e.target.value)} 
          className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded font-mono text-sm resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors"
        />
      </div>
    </form>
  );
};

export default CodeEditor;
