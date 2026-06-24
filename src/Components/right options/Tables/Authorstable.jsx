import React from "react";
import { Edit2, MoreVertical, Check, X, Clock } from "lucide-react";

const authors = [
  {
    name: "John Michael",
    email: "john@creative-tim.com",
    function: "Manager",
    department: "Organization",
    status: "ONLINE",
    employed: "23/04/18",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    name: "Alexa Liras",
    email: "alexa@creative-tim.com",
    function: "Developer",
    department: "Engineering",
    status: "OFFLINE",
    employed: "11/01/19",
    avatar: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    name: "Laurent Perrier",
    email: "laurent@creative-tim.com",
    function: "Executive",
    department: "Projects",
    status: "ONLINE",
    employed: "19/09/17",
    avatar: "https://randomuser.me/api/portraits/men/75.jpg",
  },
  {
    name: "Michael Levi",
    email: "michael@creative-tim.com",
    function: "Developer",
    department: "Engineering",
    status: "ONLINE",
    employed: "24/12/08",
    avatar: "https://randomuser.me/api/portraits/men/12.jpg",
  },
  {
    name: "Richard Gran",
    email: "richard@creative-tim.com",
    function: "Manager",
    department: "Executive",
    status: "OFFLINE",
    employed: "04/10/21",
    avatar: "https://randomuser.me/api/portraits/men/65.jpg",
  },
  {
    name: "Miriam Eric",
    email: "miriam@creative-tim.com",
    function: "Developer",
    department: "Engineering",
    status: "OFFLINE",
    employed: "14/09/20",
    avatar: "https://randomuser.me/api/portraits/women/33.jpg",
  },
];

const statusIcons = {
  ONLINE: <Check className="h-4 w-4 text-green-500" />,
  OFFLINE: <X className="h-4 w-4 text-gray-400" />,
};

const Authorstable = () => {
  return (
    <div className="overflow-x-auto">
      {/* Table Header */}
      <div className="px-6 py-4 border-b border-gray-100">
        <h2 className="text-xl font-semibold text-gray-800">Team Members</h2>
        <p className="text-sm text-gray-500">Manage your organization's members</p>
      </div>

      {/* Table */}
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Author
            </th>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Role
            </th>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Status
            </th>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Employed
            </th>
            <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {authors.map((author, index) => (
            <tr key={index} className="hover:bg-gray-50 transition-colors">
              {/* Author Info */}
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="flex items-center">
                  <div className="flex-shrink-0 h-10 w-10">
                    <img className="h-10 w-10 rounded-full" src={author.avatar} alt={author.name} />
                  </div>
                  <div className="ml-4">
                    <div className="text-sm font-medium text-gray-900">{author.name}</div>
                    <div className="text-sm text-gray-500">{author.email}</div>
                  </div>
                </div>
              </td>

              {/* Role */}
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="text-sm text-gray-900 font-medium">{author.function}</div>
                <div className="text-sm text-gray-500">{author.department}</div>
              </td>

              {/* Status */}
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="flex items-center">
                  {statusIcons[author.status]}
                  <span className={`ml-2 text-sm font-medium ${
                    author.status === "ONLINE" ? "text-green-600" : "text-gray-500"
                  }`}>
                    {author.status}
                  </span>
                </div>
              </td>

              {/* Employed */}
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                <div className="flex items-center">
                  <Clock className="h-4 w-4 text-gray-400 mr-2" />
                  {author.employed}
                </div>
              </td>

              {/* Actions */}
              <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                <div className="flex justify-end items-center space-x-2">
                  <button className="text-indigo-600 hover:text-indigo-900">
                    <Edit2 className="h-5 w-5" />
                  </button>
                  <button className="text-gray-400 hover:text-gray-600">
                    <MoreVertical className="h-5 w-5" />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Table Footer */}
      <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-between">
        <div className="text-sm text-gray-500">
          Showing <span className="font-medium">1</span> to <span className="font-medium">6</span> of <span className="font-medium">6</span> results
        </div>
        <div className="flex space-x-2">
          <button className="px-3 py-1 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
            Previous
          </button>
          <button className="px-3 py-1 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default Authorstable;