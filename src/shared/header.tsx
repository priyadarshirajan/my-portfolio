import React from 'react';

interface NavigationProps {
  onSectionClick: (section: string) => void;
  name?: string;
  sections?: string[];
}

const Header: React.FC<NavigationProps> = ({ 
  onSectionClick, 
  name = "",
  sections = []
}) => {
  return (
    <nav className="fixed top-0 w-full bg-gray-900/95 backdrop-blur-sm z-50 border-b border-gray-800">
      <div className="max-w-6xl mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          <h1 className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            {name}
          </h1>
          <div className="hidden md:flex space-x-8">
            {sections.map((section: string) => (
              <button
                key={section}
                onClick={() => onSectionClick(section)}
                className="capitalize hover:text-blue-400 transition-colors duration-300"
              >
                {section}
              </button>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Header;