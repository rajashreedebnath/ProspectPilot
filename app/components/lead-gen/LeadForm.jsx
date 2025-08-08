'use client';

import { useState } from 'react';
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline';

export default function LeadForm({ onGenerate }) {
  const [formData, setFormData] = useState({
    businessName: '',
    industry: '',
    businessDesc: '',
    keywords: '',
    location: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onGenerate(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="businessName" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Business Name
          </label>
          <input
            type="text"
            id="businessName"
            name="businessName"
            value={formData.businessName}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-purple-500 focus:border-purple-500 dark:bg-gray-700 dark:text-white"
            placeholder="ACME Corp"
            required
          />
        </div>
        
        {/* Add other form fields similarly */}
      </div>
      
      <div className="pt-2">
        <button
          type="submit"
          className="bg-gradient-to-r from-purple-900 to-blue-800 hover:opacity-90 text-white font-medium py-2 px-6 rounded-lg transition flex items-center justify-center"
        >
          <MagnifyingGlassIcon className="h-5 w-5 mr-2" />
          Generate Leads
        </button>
      </div>
    </form>
  );
}
