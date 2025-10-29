import { useAuth } from "../context/AuthContext";

export default function Footer() {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) return null;

  return (
    <footer className="bg-white border-t border-gray-100 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          {/* Brand and Copyright */}
          <div className="flex items-center space-x-3">
            <div className="w-6 h-6 bg-gradient-to-r from-blue-500 to-purple-600 rounded flex items-center justify-center">
              <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <div className="text-sm text-gray-600">
              © {new Date().getFullYear()} DashboardApp. All rights reserved.
            </div>
          </div>

          {/* Links */}
          <div className="flex items-center space-x-6 text-sm text-gray-600">
            <a href="#" className="hover:text-blue-600 transition-colors duration-200">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-blue-600 transition-colors duration-200">
              Terms of Service
            </a>
            <a href="#" className="hover:text-blue-600 transition-colors duration-200">
              Support
            </a>
          </div>

          {/* Version Info */}
          <div className="text-xs text-gray-500">
            v1.0.0 • Built with React & Tailwind CSS
          </div>
        </div>
      </div>
    </footer>
  );
}