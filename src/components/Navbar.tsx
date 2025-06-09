import React from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ClipboardList, Plus } from 'lucide-react';

const Navbar: React.FC = () => {
  const location = useLocation();
  
  return (
    <header className="bg-white border-b border-gray-200">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center space-x-2 text-blue-600">
            <ClipboardList size={24} />
            <span className="font-semibold text-xl">FormCraft</span>
          </Link>
          
          <nav className="flex space-x-1 sm:space-x-4">
            <NavLink 
              to="/forms" 
              className={({ isActive }) => 
                `px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  isActive 
                    ? 'bg-blue-100 text-blue-700' 
                    : 'text-gray-700 hover:bg-gray-100'
                }`
              }
            >
              My Forms
            </NavLink>
            
            <Link
              to="/builder"
              className="flex items-center space-x-1 px-3 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 transition-colors"
            >
              <Plus size={16} />
              <span>New Form</span>
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Navbar;