import React, { useState } from "react";
import { ReactFlowProvider } from "reactflow";
import TreeVisualizer from "./components/TreeVisualizer";
import ThemeToggle from "./components/ThemeToggle";

export default function App() {
  const [jsonInput, setJsonInput] = useState(`{
  "user": {
    "id": 1,
    "name": "Bhumika",
    "address": {
      "city": "MP",
      "country": "India"
    },
    "items": [
      { "name": "item1" },
      { "name": "item2" }
    ]
  }
}`);
  const [jsonData, setJsonData] = useState(null);
  const [error, setError] = useState("");
  const [darkMode, setDarkMode] = useState(false);

  const handleVisualize = () => {
    try {
      const parsed = JSON.parse(jsonInput);
      setJsonData(parsed);
      setError("");
    } catch {
      setError("Invalid JSON format!");
    }
  };

  return (
    <div
      className={`min-h-screen p-6 transition-colors duration-300 ${
        darkMode ? "bg-gray-900 text-gray-100" : "bg-gray-100 text-gray-900"
      }`}
    >
      <div
        className={`max-w-6xl mx-auto shadow-xl rounded-2xl p-6 transition-all ${
          darkMode ? "bg-gray-800" : "bg-white"
        }`}
      >
        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <h1
            className={`text-2xl font-bold transition-colors ${
              darkMode ? "text-gray-100" : "text-gray-900"
            }`}
          >
            JSON Tree Visualizer
          </h1>
          <ThemeToggle darkMode={darkMode} setDarkMode={setDarkMode} />
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* JSON Input */}
          <div>
            <textarea
              value={jsonInput}
              onChange={(e) => setJsonInput(e.target.value)}
              className={`w-full h-72 border rounded-lg p-3 font-mono text-sm focus:ring-2 focus:ring-blue-400 transition-colors ${
                darkMode
                  ? "bg-gray-700 border-gray-600 text-gray-100 placeholder-gray-400"
                  : "bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-500"
              }`}
              placeholder="Paste or type JSON data here..."
            />
            {error && (
              <p className="text-red-500 text-sm mt-1 transition-colors">
                {error}
              </p>
            )}
            <button
              onClick={handleVisualize}
              className="mt-3 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-md text-sm font-medium transition-all"
            >
              Generate Tree
            </button>
          </div>

          {/* JSON Tree Visualizer */}
          <div
            className={`border rounded-lg overflow-hidden transition-colors ${
              darkMode ? "bg-gray-700 border-gray-600" : "bg-gray-50 border-gray-300"
            }`}
          >
            <ReactFlowProvider>
              <TreeVisualizer jsonData={jsonData} darkMode={darkMode} />
            </ReactFlowProvider>
          </div>
        </div>
      </div>
    </div>
  );
}
