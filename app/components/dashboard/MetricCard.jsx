export default function MetricCard({ title, value, change, icon: Icon, color }) {
  const changePositive = change >= 0;
  
  return (
    <div className={`bg-${color}-50 dark:bg-gray-700 rounded-lg p-4`}>
      <div className="flex justify-between items-start">
        <div>
          <p className={`text-sm font-medium text-${color}-600 dark:text-${color}-400`}>{title}</p>
          <p className="text-2xl font-bold text-gray-800 dark:text-white mt-1">{value}</p>
        </div>
        <div className={`p-3 rounded-lg bg-${color}-100 dark:bg-${color}-900 text-${color}-600 dark:text-${color}-300`}>
          <Icon className="h-5 w-5" />
        </div>
      </div>
      <p className="text-xs text-gray-500 dark:text-gray-400 mt-3">
        <span className={`${changePositive ? 'text-green-500' : 'text-red-500'} font-medium`}>
          {change > 0 ? '+' : ''}{change}%
        </span> from last week
      </p>
    </div>
  );
}
