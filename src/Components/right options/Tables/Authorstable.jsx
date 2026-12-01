import React, { useMemo, useState } from 'react';
import { Edit2, MoreVertical, Check, X, Clock, Search } from 'lucide-react';
import Avatar from '../../Avatar';
import Pagination from './Pagination';
import { useToast } from '../../Toast';

const PAGE_SIZE = 4;

const authors = [
  { name: 'John Michael', email: 'john@creative-tim.com', function: 'Manager', department: 'Organization', status: 'ONLINE', employed: '23/04/18', avatar: 'https://randomuser.me/api/portraits/men/32.jpg' },
  { name: 'Alexa Liras', email: 'alexa@creative-tim.com', function: 'Developer', department: 'Engineering', status: 'OFFLINE', employed: '11/01/19', avatar: 'https://randomuser.me/api/portraits/women/44.jpg' },
  { name: 'Laurent Perrier', email: 'laurent@creative-tim.com', function: 'Executive', department: 'Projects', status: 'ONLINE', employed: '19/09/17', avatar: 'https://randomuser.me/api/portraits/men/75.jpg' },
  { name: 'Michael Levi', email: 'michael@creative-tim.com', function: 'Developer', department: 'Engineering', status: 'ONLINE', employed: '24/12/08', avatar: 'https://randomuser.me/api/portraits/men/12.jpg' },
  { name: 'Richard Gran', email: 'richard@creative-tim.com', function: 'Manager', department: 'Executive', status: 'OFFLINE', employed: '04/10/21', avatar: 'https://randomuser.me/api/portraits/men/65.jpg' },
  { name: 'Miriam Eric', email: 'miriam@creative-tim.com', function: 'Developer', department: 'Engineering', status: 'OFFLINE', employed: '14/09/20', avatar: 'https://randomuser.me/api/portraits/women/33.jpg' },
];

const statusIcons = {
  ONLINE: <Check className="h-4 w-4 text-green-500" />,
  OFFLINE: <X className="h-4 w-4 text-gray-400" />,
};

const th = 'px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider';

const Authorstable = () => {
  const { notifyDemo } = useToast();
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return authors;
    return authors.filter((a) =>
      [a.name, a.email, a.function, a.department, a.status].join(' ').toLowerCase().includes(q)
    );
  }, [query]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const current = Math.min(page, pageCount);
  const rows = filtered.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);

  return (
    <div className="overflow-x-auto">
      <div className="px-6 py-4 border-b border-gray-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="text-xl font-semibold text-gray-800">Team Members</h2>
          <p className="text-sm text-gray-500">Manage your organization's members</p>
        </div>
        <div className="relative w-full sm:w-60">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
            placeholder="Search members..."
            aria-label="Search members"
            className="w-full pl-9 pr-3 py-2 text-sm bg-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all"
          />
        </div>
      </div>

      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th scope="col" className={th}>Author</th>
            <th scope="col" className={th}>Role</th>
            <th scope="col" className={th}>Status</th>
            <th scope="col" className={th}>Employed</th>
            <th scope="col" className={`${th} text-right`}>Actions</th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {rows.length === 0 && (
            <tr>
              <td colSpan={5} className="px-6 py-10 text-center text-sm text-gray-500">
                No members match "{query}".
              </td>
            </tr>
          )}
          {rows.map((author) => (
            <tr key={author.email} className="hover:bg-gray-50 active:bg-gray-50 transition-colors">
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="flex items-center">
                  <Avatar src={author.avatar} name={author.name} className="h-10 w-10" textClass="text-sm" />
                  <div className="ml-4">
                    <div className="text-sm font-medium text-gray-900">{author.name}</div>
                    <div className="text-sm text-gray-500">{author.email}</div>
                  </div>
                </div>
              </td>

              <td className="px-6 py-4 whitespace-nowrap">
                <div className="text-sm text-gray-900 font-medium">{author.function}</div>
                <div className="text-sm text-gray-500">{author.department}</div>
              </td>

              <td className="px-6 py-4 whitespace-nowrap">
                <div className="flex items-center">
                  {statusIcons[author.status]}
                  <span
                    className={`ml-2 text-sm font-medium ${
                      author.status === 'ONLINE' ? 'text-green-600' : 'text-gray-500'
                    }`}
                  >
                    {author.status}
                  </span>
                </div>
              </td>

              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                <div className="flex items-center">
                  <Clock className="h-4 w-4 text-gray-400 mr-2" />
                  {author.employed}
                </div>
              </td>

              <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                <div className="flex justify-end items-center space-x-2">
                  <button
                    type="button"
                    aria-label={`Edit ${author.name}`}
                    onClick={() => notifyDemo('Editing members is disabled in this demo.')}
                    className="p-1 text-indigo-600 hover:text-indigo-900 active:text-indigo-900"
                  >
                    <Edit2 className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    aria-label={`More actions for ${author.name}`}
                    onClick={() => notifyDemo('More actions are disabled in this demo.')}
                    className="p-1 text-gray-400 hover:text-gray-600 active:text-gray-600"
                  >
                    <MoreVertical className="h-5 w-5" />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <Pagination page={current} pageSize={PAGE_SIZE} total={filtered.length} noun="results" onPageChange={setPage} />
    </div>
  );
};

export default Authorstable;
