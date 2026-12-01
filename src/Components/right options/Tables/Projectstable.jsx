import React, { useMemo, useState } from 'react';
import { FileCode2, Slack, LucideMountainSnow, Github, SquareCode, Shapes, Search } from 'lucide-react';
import Pagination from './Pagination';
import { formatMoney } from '../../../utils/format';

const PAGE_SIZE = 4;

const projects = [
  { id: 1, name: 'Asana', budget: 2500, status: 'working', completion: 60, icon: <Shapes className="h-5 w-5" />, color: 'text-lime-500' },
  { id: 2, name: 'Github', budget: 5000, status: 'done', completion: 100, icon: <Github className="h-5 w-5" />, color: 'text-gray-800' },
  { id: 3, name: 'Atlassian', budget: 3400, status: 'canceled', completion: 30, icon: <LucideMountainSnow className="h-5 w-5" />, color: 'text-blue-500' },
  { id: 4, name: 'Bootstrap', budget: 14000, status: 'working', completion: 80, icon: <SquareCode className="h-5 w-5" />, color: 'text-yellow-500' },
  { id: 5, name: 'Slack', budget: 1000, status: 'canceled', completion: 0, icon: <Slack className="h-5 w-5" />, color: 'text-orange-500' },
  { id: 6, name: 'Devto', budget: 2300, status: 'done', completion: 100, icon: <FileCode2 className="h-5 w-5" />, color: 'text-violet-500' },
];

const statusColors = {
  working: 'bg-blue-100 text-blue-800',
  done: 'bg-green-100 text-green-800',
  canceled: 'bg-red-100 text-red-800',
};

const barColors = {
  working: 'bg-blue-500',
  done: 'bg-green-500',
  canceled: 'bg-red-500',
};

const th = 'px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider';

const Projectstable = () => {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return projects;
    return projects.filter((p) => `${p.name} ${p.status}`.toLowerCase().includes(q));
  }, [query]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const current = Math.min(page, pageCount);
  const rows = filtered.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);

  return (
    <div className="overflow-x-auto">
      <div className="px-6 py-4 border-b border-gray-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="text-xl font-semibold text-gray-800">Projects</h2>
          <p className="text-sm text-gray-500">Current projects and their status</p>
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
            placeholder="Search projects..."
            aria-label="Search projects"
            className="w-full pl-9 pr-3 py-2 text-sm bg-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all"
          />
        </div>
      </div>

      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th scope="col" className={th}>Project</th>
            <th scope="col" className={th}>Budget</th>
            <th scope="col" className={th}>Status</th>
            <th scope="col" className={th}>Progress</th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {rows.length === 0 && (
            <tr>
              <td colSpan={4} className="px-6 py-10 text-center text-sm text-gray-500">
                No projects match "{query}".
              </td>
            </tr>
          )}
          {rows.map((project) => (
            <tr key={project.id} className="hover:bg-gray-50 active:bg-gray-50 transition-colors">
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="flex items-center">
                  <div className={`flex-shrink-0 ${project.color}`}>{project.icon}</div>
                  <div className="ml-4 text-sm font-medium text-gray-900">{project.name}</div>
                </div>
              </td>

              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-medium">
                {formatMoney(project.budget)}
              </td>

              <td className="px-6 py-4 whitespace-nowrap">
                <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${statusColors[project.status]}`}>
                  {project.status}
                </span>
              </td>

              <td className="px-6 py-4 whitespace-nowrap">
                <div className="flex items-center">
                  <span className="text-sm text-gray-500 w-10">{project.completion}%</span>
                  <div className="w-full ml-2 min-w-[6rem]">
                    <div
                      className="w-full bg-gray-200 rounded-full h-2"
                      role="progressbar"
                      aria-valuenow={project.completion}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-label={`${project.name} completion`}
                    >
                      <div
                        className={`h-2 rounded-full ${barColors[project.status]}`}
                        style={{ width: `${project.completion}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <Pagination page={current} pageSize={PAGE_SIZE} total={filtered.length} noun="projects" onPageChange={setPage} />
    </div>
  );
};

export default Projectstable;
