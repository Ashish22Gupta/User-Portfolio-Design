import React from "react";
import { FileCode2, Slack, LucideMountainSnow, Github, SquareCode, Shapes } from "lucide-react";

const projects = [
  { id: 1, name: "Asana", budget: "$2,500", status: "working", completion: 60, icon: <Shapes className="h-5 w-5" />, color: "text-lime-500" },
  { id: 2, name: "Github", budget: "$5,000", status: "done", completion: 100, icon: <Github className="h-5 w-5" />, color: "text-gray-800" },
  { id: 3, name: "Atlassian", budget: "$3,400", status: "canceled", completion: 30, icon: <LucideMountainSnow className="h-5 w-5" />, color: "text-blue-500" },
  { id: 4, name: "Bootstrap", budget: "$14,000", status: "working", completion: 80, icon: <SquareCode className="h-5 w-5" />, color: "text-yellow-500" },
  { id: 5, name: "Slack", budget: "$1,000", status: "canceled", completion: 0, icon: <Slack className="h-5 w-5" />, color: "text-orange-500" },
  { id: 6, name: "Devto", budget: "$2,300", status: "done", completion: 100, icon: <FileCode2 className="h-5 w-5" />, color: "text-violet-500" },
];

const statusColors = {
  working: "bg-blue-100 text-blue-800",
  done: "bg-green-100 text-green-800",
  canceled: "bg-red-100 text-red-800"
};

const Projectstable = () => {
  return (
    <div className="overflow-x-auto">
      {/* Table Header */}
      <div className="px-6 py-4 border-b border-gray-100">
        <h2 className="text-xl font-semibold text-gray-800">Projects</h2>
        <p className="text-sm text-gray-500">Current projects and their status</p>
      </div>

      {/* Table */}
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Project
            </th>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Budget
            </th>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Status
            </th>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Progress
            </th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {projects.map((project) => (
            <tr key={project.id} className="hover:bg-gray-50 transition-colors">
              {/* Project Info */}
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="flex items-center">
                  <div className={`flex-shrink-0 ${project.color}`}>
                    {project.icon}
                  </div>
                  <div className="ml-4">
                    <div className="text-sm font-medium text-gray-900">{project.name}</div>
                  </div>
                </div>
              </td>

              {/* Budget */}
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-medium">
                {project.budget}
              </td>

              {/* Status */}
              <td className="px-6 py-4 whitespace-nowrap">
                <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${statusColors[project.status]}`}>
                  {project.status}
                </span>
              </td>

              {/* Progress */}
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="flex items-center">
                  <span className="text-sm text-gray-500 w-10">{project.completion}%</span>
                  <div className="w-full ml-2">
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full ${
                          project.status === "done" ? "bg-green-500" : 
                          project.status === "canceled" ? "bg-red-500" : "bg-blue-500"
                        }`}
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

      {/* Table Footer */}
      <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-between">
        <div className="text-sm text-gray-500">
          Showing <span className="font-medium">1</span> to <span className="font-medium">6</span> of <span className="font-medium">6</span> projects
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

export default Projectstable;