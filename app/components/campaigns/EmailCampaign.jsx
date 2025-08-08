'use client';

import { useState } from 'react';
import { EnvelopeIcon } from '@heroicons/react/24/outline';

export default function EmailCampaign({ leadCount, onSend }) {
  const [emailContent, setEmailContent] = useState('');

  const handleSendEmail = () => {
    onSend();
    // Logic to send the email would go here
    alert('Email sent with content: ' + emailContent);
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
      <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">Email Campaign</h2>
      <p className="text-gray-600 dark:text-gray-300 mb-2">Total Leads: {leadCount}</p>
      <textarea
        value={emailContent}
        onChange={(e) => setEmailContent(e.target.value)}
        className="w-full h-32 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-purple-500 focus:border-purple-500 dark:bg-gray-700 dark:text-white"
        placeholder="Enter your email content here..."
      />
      <div className="mt-4">
        <button
          onClick={handleSendEmail}
          className="bg-gradient-to-r from-purple-900 to-blue-800 hover:opacity-90 text-white font-medium py-2 px-4 rounded-lg transition flex items-center"
        >
          <EnvelopeIcon className="h-5 w-5 mr-2" />
          Send Email
        </button>
      </div>
    </div>
  );
}
