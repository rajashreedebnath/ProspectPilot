'use client';

import { useState } from 'react';
import { PhoneIcon } from '@heroicons/react/24/outline';

export default function CallCampaign({ onCall }) {
  const [callScript, setCallScript] = useState('');

  const handleCall = () => {
    onCall();
    // Logic to initiate the call would go here
    alert('Calling with script: ' + callScript);
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
      <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">Call Campaign</h2>
      <textarea
        value={callScript}
        onChange={(e) => setCallScript(e.target.value)}
        className="w-full h-32 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-purple-500 focus:border-purple-500 dark:bg-gray-700 dark:text-white"
        placeholder="Enter your call script here..."
      />
      <div className="mt-4">
        <button
          onClick={handleCall}
          className="bg-gradient-to-r from-purple-900 to-blue-800 hover:opacity-90 text-white font-medium py-2 px-4 rounded-lg transition flex items-center"
        >
          <PhoneIcon className="h-5 w-5 mr-2" />
          Make Call
        </button>
      </div>
    </div>
  );
}
