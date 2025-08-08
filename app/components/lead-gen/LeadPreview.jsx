'use client';

export default function LeadPreview({ leads }) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
      <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">Lead Preview</h2>
      <ul className="space-y-4">
        {leads.map((lead) => (
          <li key={lead.id} className="flex items-center space-x-4 p-4 border border-gray-300 dark:border-gray-600 rounded-lg">
            <img src={lead.avatar} alt={lead.name} className="w-12 h-12 rounded-full" />
            <div>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white">{lead.name}</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">{lead.company}</p>
              <p className="text-sm text-gray-600 dark:text-gray-300">{lead.email}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
