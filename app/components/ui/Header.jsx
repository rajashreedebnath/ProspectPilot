import { MoonIcon, SunIcon } from '@heroicons/react/24/outline';
import { useDarkMode } from '../../hooks/useDarkMode';

export default function Header() {
  const [darkMode, toggleDarkMode] = useDarkMode();

  return (
    <nav className="bg-gradient-to-r from-purple-900 to-blue-800 text-white shadow-lg">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <img 
            src="https://placehold.co/40x40" 
            alt="ProspectPilot logo - purple rocket icon with gradient background" 
            className="rounded-full"
          />
          <span className="text-xl font-bold">ProspectPilot</span>
        </div>
        <div className="flex items-center space-x-4">
          <button 
            onClick={toggleDarkMode}
            className="p-2 rounded-full hover:bg-purple-800 transition"
          >
            {darkMode ? (
              <SunIcon className="h-5 w-5" />
            ) : (
              <MoonIcon className="h-5 w-5" />
            )}
          </button>
          <div className="relative">
            <button className="flex items-center space-x-2 focus:outline-none">
              <span className="hidden md:inline">Welcome, User</span>
              <div className="w-8 h-8 rounded-full bg-white text-purple-800 flex items-center justify-center font-bold">U</div>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
