import React from 'react';

interface NavigationProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
  pages: Array<{ id: string; title: string; icon: any; component: any }>;
  theme: 'snow' | 'hearts';
  setTheme: (theme: 'snow' | 'hearts') => void;
}

const Navigation: React.FC<NavigationProps> = ({ 
  currentPage, 
  setCurrentPage, 
  pages,
  theme,
  setTheme 
}) => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/10 backdrop-blur-md border-b border-white/20">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-lg">S</span>
            </div>
            <h1 className="text-xl font-bold handwriting text-gray-700">Sara's World</h1>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-2">
            {pages.slice(0, 6).map((page) => {
              const IconComponent = page.icon;
              return (
                <button
                  key={page.id}
                  onClick={() => setCurrentPage(page.id)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-full transition-all duration-300 bubbly ${
                    currentPage === page.id
                      ? 'bg-gradient-to-r from-pink-500 to-purple-500 text-white shadow-lg'
                      : 'text-gray-600 hover:bg-white/30'
                  }`}
                >
                  <IconComponent className="w-4 h-4" />
                  <span className="text-sm">{page.title}</span>
                </button>
              );
            })}
          </div>

          {/* Theme Toggle */}
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setTheme(theme === 'snow' ? 'hearts' : 'snow')}
              className="p-3 bg-white/20 rounded-full hover:bg-white/30 transition-all duration-300"
              title={`Switch to ${theme === 'snow' ? 'Hearts' : 'Snow'} mode`}
            >
              <span className="text-xl">
                {theme === 'snow' ? '❄️' : '💕'}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div className="md:hidden px-4 pb-4">
        <div className="grid grid-cols-3 gap-2">
          {pages.slice(0, 6).map((page) => {
            const IconComponent = page.icon;
            return (
              <button
                key={page.id}
                onClick={() => setCurrentPage(page.id)}
                className={`flex flex-col items-center space-y-1 px-3 py-2 rounded-lg transition-all duration-300 bubbly ${
                  currentPage === page.id
                    ? 'bg-gradient-to-r from-pink-500 to-purple-500 text-white shadow-lg'
                    : 'text-gray-600 hover:bg-white/30'
                }`}
              >
                <IconComponent className="w-4 h-4" />
                <span className="text-xs">{page.title}</span>
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
};

export default Navigation;