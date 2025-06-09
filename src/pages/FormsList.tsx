import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  PencilIcon, 
  PlayIcon, 
  TrashIcon, 
  SearchIcon, 
  PlusIcon, 
  ClockIcon, 
  BarChart2,
  ClipboardList
} from 'lucide-react';
import { useForms } from '../contexts/FormsContext';
import { formatDate } from '../utils/dateUtils';

const FormsList: React.FC = () => {
  const { forms, deleteForm } = useForms();
  const [search, setSearch] = useState('');
  
  const filteredForms = forms.filter(form => 
    form.title.toLowerCase().includes(search.toLowerCase())
  );

  const handleDelete = (id: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (window.confirm('Are you sure you want to delete this form?')) {
      deleteForm(id);
    }
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-4 sm:mb-0">My Forms</h1>
        
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <SearchIcon size={18} className="text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Search forms..."
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-md w-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          
          <Link
            to="/builder"
            className="flex items-center justify-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-md font-medium hover:bg-blue-700 transition-colors"
          >
            <PlusIcon size={18} />
            <span>Create New Form</span>
          </Link>
        </div>
      </div>
      
      {forms.length === 0 ? (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-12 text-center">
          <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <ClipboardList size={28} className="text-blue-600" />
          </div>
          <h2 className="text-xl font-semibold text-gray-800 mb-2">No forms yet</h2>
          <p className="text-gray-600 mb-6">Create your first form to get started</p>
          <Link
            to="/builder"
            className="inline-flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-md font-medium hover:bg-blue-700 transition-colors"
          >
            <PlusIcon size={18} />
            <span>Create New Form</span>
          </Link>
        </div>
      ) : filteredForms.length === 0 ? (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 text-center">
          <p className="text-gray-600">No forms match your search</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredForms.map((form) => (
            <div
              key={form.id}
              className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow"
            >
              <div className="p-5">
                <h3 className="text-lg font-semibold text-gray-800 mb-2 truncate">
                  {form.title}
                </h3>
                <div className="flex items-center text-gray-500 text-sm mb-4">
                  <ClockIcon size={14} className="mr-1" />
                  <span>Updated {formatDate(form.updatedAt)}</span>
                </div>
                <div className="flex items-center text-gray-500 text-sm">
                  <BarChart2 size={14} className="mr-1" />
                  <span>{form.responses} {form.responses === 1 ? 'response' : 'responses'}</span>
                </div>
              </div>
              
              <div className="flex border-t border-gray-200 divide-x divide-gray-200">
                <Link
                  to={`/builder/${form.id}`}
                  className="flex-1 flex items-center justify-center py-3 text-sm font-medium text-blue-600 hover:bg-blue-50 transition-colors"
                >
                  <PencilIcon size={16} className="mr-1.5" />
                  Edit
                </Link>
                <Link
                  to={`/render/${form.id}`}
                  className="flex-1 flex items-center justify-center py-3 text-sm font-medium text-green-600 hover:bg-green-50 transition-colors"
                >
                  <PlayIcon size={16} className="mr-1.5" />
                  Preview
                </Link>
                <button
                  onClick={(e) => handleDelete(form.id, e)}
                  className="flex-1 flex items-center justify-center py-3 text-sm font-medium text-red-600 hover:bg-red-50 transition-colors"
                >
                  <TrashIcon size={16} className="mr-1.5" />
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default FormsList;