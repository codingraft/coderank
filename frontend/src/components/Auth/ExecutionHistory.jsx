import React, { useEffect, useState } from 'react';
import { getExecutionHistory, getExecutionById } from '../../api/api';

const ExecutionHistory = ({ onSelect }) => {
  const [executions, setExecutions] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const res = await getExecutionHistory();
        setExecutions(res.data.data.executions);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load history');
      }
    };
    fetchHistory();
  }, []);

  const handleSelect = async (id) => {
    try {
      const res = await getExecutionById(id);
      onSelect(res.data.data.execution);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load execution');
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 transition-colors">
      <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">Execution History</h2>
      {error && <p className="text-red-600 dark:text-red-400">{error}</p>}
      <ul className="space-y-2 max-h-96 overflow-y-auto">
        {executions.map(exec => (
          <li 
            key={exec._id} 
            className="p-3 border border-gray-300 dark:border-gray-600 rounded hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer transition-colors"
            onClick={() => handleSelect(exec._id)}
          >
            <div className="text-gray-900 dark:text-gray-100">
              <b>ID:</b> {exec._id} <br />
              <b>Language:</b> {exec.language} <br />
              <b>Status:</b> <span className={`font-semibold ${
                exec.status === 'success' ? 'text-green-600 dark:text-green-400' : 
                'text-red-600 dark:text-red-400'
              }`}>{exec.status}</span> <br />
              <b>Executed At:</b> {new Date(exec.createdAt).toLocaleString()}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ExecutionHistory;
