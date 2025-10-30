import { useEffect } from "react";

export default function ThemeToggle({ darkMode, setDarkMode }) {
 
  useEffect(() => {
    const root = window.document.documentElement;
    if (darkMode) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [darkMode]);

  return (
    <label className="flex items-center gap-2 cursor-pointer select-none">
    
      <span
        className={`text-sm font-medium transition-colors ${
          darkMode ? "text-gray-100" : "text-gray-800"
        }`}
      >
        Dark / Light
      </span>

      {/* toggle background */}
      <div
        className={`w-10 h-5 rounded-full p-1 transition-colors duration-300 ${
          darkMode ? "bg-blue-600" : "bg-gray-300"
        }`}
        onClick={() => setDarkMode(!darkMode)}
      >
        {/* toggle knob */}
        <div
          className={`bg-white w-4 h-4 rounded-full shadow transform transition-transform duration-300 ${
            darkMode ? "translate-x-5" : "translate-x-0"
          }`}
        />
      </div>
    </label>
  );
}
