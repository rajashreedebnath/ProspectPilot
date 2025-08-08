import Link from 'next/link';
import { 
  HomeIcon,
  ShareIcon,
  EnvelopeIcon,
  PhoneIcon,
  ChartBarIcon
} from '@heroicons/react/24/outline';

export default function Sidebar() {
  return (
    <aside className="w-full lg:w-64 bg-white dark:bg-gray-800 rounded-lg shadow p-4 self-start sticky top-6">
      <ul className="space-y-2">
        <li>
          <Link href="#" className="flex items-center space-x-3 p-2 rounded-lg font-medium text-purple-700 dark:text-purple-300 bg-purple-50 dark:bg-gray-700">
            <HomeIcon className="h-5 w-5" />
            <span>Dashboard</span>
          </Link>
        </li>
        <li>
          <Link href="#lead-generation" className="flex items-center space-x-3 p-2 rounded-lg font-medium text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition">
            <ShareIcon className="h-5 w-5" />
            <span>Lead Generation</span>
          </Link>
        </li>
        <li>
          <Link href="#email-campaigns" className="flex items-center space-x-3 p-2 rounded-lg font-medium text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition">
            <EnvelopeIcon className="h-5 w-5" />
            <span>Email Campaigns</span>
          </Link>
        </li>
        <li>
          <Link href="#call-campaigns" className="flex items-center space-x-3 p-2 rounded-lg font-medium text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition">
            <PhoneIcon className="h-5 w-5" />
            <span>Call Campaigns</span>
          </Link>
        </li>
        <li>
          <Link href="#analytics" className="flex items-center space-x-3 p-2 rounded-lg font-medium text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition">
            <ChartBarIcon className="h-5 w-5" />
            <span>Analytics</span>
          </Link>
        </li>
      </ul>
    </aside>
  );
}
