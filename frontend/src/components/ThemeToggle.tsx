import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

const ThemeToggle: React.FC = () => {
    const { theme, toggleTheme } = useTheme();

    return (
        <button
            onClick={toggleTheme}
            className={`
                relative flex items-center w-14 h-7 p-1 rounded-full transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-primary-500
                ${theme === 'dark' ? 'bg-slate-700' : 'bg-primary-100'}
            `}
            aria-label="Toggle theme"
        >
            {/* Sliding bubble */}
            <div
                className={`
                    absolute flex items-center justify-center w-5 h-5 rounded-full bg-white shadow-md transform transition-transform duration-300
                    ${theme === 'dark' ? 'translate-x-7' : 'translate-x-0'}
                `}
            >
                {theme === 'dark' ? (
                    <Moon className="w-3 h-3 text-slate-700" fill="currentColor" />
                ) : (
                    <Sun className="w-3 h-3 text-primary-600" fill="currentColor" />
                )}
            </div>

            {/* Static icons (decorative) */}
            <div className="flex justify-between items-center w-full px-1">
                <Sun className={`w-3 h-3 ${theme === 'dark' ? 'text-slate-400 opacity-50' : 'text-primary-600 opacity-0'}`} />
                <Moon className={`w-3 h-3 ${theme === 'dark' ? 'text-slate-200 opacity-0' : 'text-primary-400 opacity-50'}`} />
            </div>
        </button>
    );
};

export default ThemeToggle;
