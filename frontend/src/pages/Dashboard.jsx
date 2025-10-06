import React, { useState, useEffect } from "react";
import CodeEditor from "../components/CodeEditor";
import OutputDisplay from "../components/OutputDisplay";
import { executeCode } from "../api/api";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { ThemeContext } from "../context/ThemeContext";
import { useNavigate, useLocation } from "react-router-dom";

const Dashboard = () => {
  const [result, setResult] = useState(null);
  const [initialCode, setInitialCode] = useState("");
  const [initialInput, setInitialInput] = useState("");
  const [initialLanguage, setInitialLanguage] = useState("python");

  const { user, logout } = useContext(AuthContext);
  const { theme, toggleTheme } = useContext(ThemeContext);
  const navigate = useNavigate();
  const location = useLocation();

  // Load execution from navigation state (when coming from Profile page)
  useEffect(() => {
    if (location.state?.execution) {
      const execution = location.state.execution;
      setInitialCode(execution.code);
      setInitialInput(execution.input || "");
      setInitialLanguage(execution.language);
      setResult({
        output: execution.output,
        error: execution.error,
        executionTime: execution.executionTime,
        status: execution.status,
      });
    }
  }, [location.state]);

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/login", { replace: true });
    } catch (error) {
      console.error("Failed to logout:", error);
    }
  };

  const runCode = async ({ language, code, input }) => {
    try {
      const res = await executeCode({ language, code, input });
      setResult(res.data.data);
    } catch (err) {
      setResult({ error: err.response?.data?.message || "Execution failed" });
    }
  };

  return (
    <div className="flex flex-col h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      {/* Header */}
      <div className="flex justify-between items-center px-8 py-4 bg-white dark:bg-gray-800 shadow-md transition-colors">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Coderank</h1>
        <div className="flex items-center gap-4">
          {/* Theme Toggle Button */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
            title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          >
            {theme === 'light' ? (
              // Moon icon for dark mode
              <svg className="w-6 h-6 text-gray-800" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
              </svg>
            ) : (
              // Sun icon for light mode
              <svg className="w-6 h-6 text-yellow-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            )}
          </button>
          <button
            onClick={() => navigate('/profile')}
            className="bg-gray-600 dark:bg-gray-700 text-white px-4 py-2 rounded hover:bg-gray-700 dark:hover:bg-gray-600 transition"
          >
            Profile
          </button>
          <span className="text-gray-700 dark:text-gray-300">
            Welcome, {user?.username || "User"}
          </span>
          <button
            onClick={handleLogout}
            className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition"
          >
            Logout
          </button>
        </div>
      </div>

      {/* Main Content - Split View */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left Side - Code Editor */}
        <div className="w-1/2 flex flex-col border-r border-gray-300 dark:border-gray-700">
          <CodeEditor
            onSubmit={runCode}
            initialCode={initialCode}
            initialInput={initialInput}
            initialLanguage={initialLanguage}
          />
        </div>

        {/* Right Side - Output Display */}
        <div className="w-1/2 flex flex-col bg-gray-50 dark:bg-gray-800 overflow-auto transition-colors">
          {result ? (
            <OutputDisplay {...result} />
          ) : (
            <div className="flex items-center justify-center h-full">
              <div className="text-center text-gray-500 dark:text-gray-400">
                <svg
                  className="mx-auto h-12 w-12 text-gray-400 dark:text-gray-500"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
                <h3 className="mt-2 text-sm font-medium text-gray-900 dark:text-white">No output yet</h3>
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                  Run your code to see the output here
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
