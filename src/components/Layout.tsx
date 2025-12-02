import { ReactNode, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

interface LayoutProps {
  children: ReactNode;
  isAuthenticated: boolean;
  onLogout?: () => void;
}

const Layout = ({ children, isAuthenticated, onLogout }: LayoutProps) => {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = isAuthenticated
    ? [
        { path: '/', label: 'Home', icon: '🏠' },
        { path: '/disease-prediction', label: 'Disease Prediction', icon: '🔍' },
        { path: '/bmi-calculator', label: 'BMI Calculator', icon: '📊' },
        { path: '/report-analysis', label: 'Report Analysis', icon: '📄' },
        { path: '/reminders', label: 'Reminders', icon: '⏰' },
      ]
    : [{ path: '/login', label: 'Login', icon: '👤' }];

  return (
    <div className="flex flex-col h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 overflow-hidden">
      {/* Navigation */}
      <nav className="bg-white shadow-md border-b border-gray-200 flex-shrink-0 z-50">
        <div className="w-full px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14 sm:h-16">
            <Link to="/" className="flex items-center space-x-2" onClick={() => setMobileMenuOpen(false)}>
              <span className="text-xl sm:text-2xl">🏥</span>
              <span className="text-lg sm:text-xl font-bold text-brand-700">Health Advisor</span>
            </Link>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-1">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    location.pathname === item.path
                      ? 'bg-brand-100 text-brand-700'
                      : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                  }`}
                >
                  <span className="mr-1">{item.icon}</span>
                  <span className="hidden lg:inline">{item.label}</span>
                  <span className="lg:hidden">{item.label.split(' ')[0]}</span>
                </Link>
              ))}

              {isAuthenticated && onLogout && (
                <button
                  onClick={onLogout}
                  className="ml-2 px-3 py-2 rounded-lg text-sm font-medium text-red-600 border border-red-200 hover:bg-red-50 transition-colors"
                >
                  Logout
                </button>
              )}
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-gray-200 bg-white">
            <div className="px-4 py-2 space-y-1">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block px-4 py-3 rounded-lg text-base font-medium transition-colors ${
                    location.pathname === item.path
                      ? 'bg-brand-100 text-brand-700'
                      : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                  }`}
                >
                  <span className="mr-2">{item.icon}</span>
                  {item.label}
                </Link>
              ))}

              {isAuthenticated && onLogout && (
                <button
                  onClick={() => {
                    onLogout();
                    setMobileMenuOpen(false);
                  }}
                  className="w-full mt-1 px-4 py-3 rounded-lg text-base font-medium text-red-600 border border-red-200 hover:bg-red-50 transition-colors text-left"
                >
                  Logout
                </button>
              )}
            </div>
          </div>
        )}
      </nav>

      {/* Main content - flex-1 to take remaining space, footer inside scrollable area */}
      <main className="flex-1 overflow-y-auto w-full">
        <div className="w-full px-4 sm:px-6 lg:px-8 py-4 sm:py-6 lg:py-8 max-w-7xl mx-auto">
          {children}
        </div>
        
        {/* Footer - now inside scrollable content */}
        <footer className="bg-gray-900 text-gray-300 mt-8 sm:mt-12 lg:mt-16">
          <div className="w-full px-4 sm:px-6 lg:px-8 py-4 sm:py-6 max-w-7xl mx-auto">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <div>
                <h3 className="text-white font-semibold mb-2 text-sm sm:text-base">Health Advisor</h3>
                <p className="text-xs sm:text-sm">
                  AI-powered personal health assistant for proactive wellness management.
                </p>
              </div>
              <div>
                <h3 className="text-white font-semibold mb-2 text-sm sm:text-base">Quick Links</h3>
                {isAuthenticated && (
                  <ul className="space-y-1 text-xs sm:text-sm">
                    {navItems.slice(1).map((item) => (
                      <li key={item.path}>
                        <Link 
                          to={item.path} 
                          className="hover:text-white transition-colors"
                          onClick={() => setMobileMenuOpen(false)}
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              <div>
                <h3 className="text-white font-semibold mb-2 text-sm sm:text-base">About</h3>
                <p className="text-xs sm:text-sm">
                  Integrating AI, ML, and automation to enhance preventive care and support healthier lifestyles.
                </p>
              </div>
            </div>
            <div className="border-t border-gray-800 mt-4 sm:mt-6 pt-4 sm:pt-6 text-center text-xs sm:text-sm">
              <p>&copy; 2025 Health Advisor. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
};

export default Layout;

