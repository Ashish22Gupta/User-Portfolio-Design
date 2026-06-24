import React, { useState } from 'react';
import Authorstable from './Tables/Authorstable';
import Projectstable from './Tables/Projectstable';

const Table = () => {
  const [activeTab, setActiveTab] = useState('authors');

  return (
    <div className="w-full p-4 md:p-6">
      {/* Tab Navigation */}
      <div className="flex border-b border-gray-200 mb-6">
        <button
          className={`py-2 px-4 font-medium ${activeTab === 'authors' ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-gray-500 hover:text-gray-700'}`}
          onClick={() => setActiveTab('authors')}
        >
          Authors
        </button>
        <button
          className={`py-2 px-4 font-medium ${activeTab === 'projects' ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-gray-500 hover:text-gray-700'}`}
          onClick={() => setActiveTab('projects')}
        >
          Projects
        </button>
      </div>

      {/* Table Content */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        {activeTab === 'authors' ? <Authorstable /> : <Projectstable />}
      </div>
    </div>
  );
};

export default Table;