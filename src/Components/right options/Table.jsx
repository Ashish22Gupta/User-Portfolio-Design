import React, { useState } from 'react';
import Authorstable from './Tables/Authorstable';
import Projectstable from './Tables/Projectstable';

const TABS = [
  { id: 'authors', label: 'Authors' },
  { id: 'projects', label: 'Projects' },
];

const Table = () => {
  const [activeTab, setActiveTab] = useState('authors');

  return (
    <div className="w-full p-4 md:p-6">
      <div className="flex border-b border-gray-200 mb-6" role="tablist">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={activeTab === tab.id}
            className={`py-2 px-4 font-medium transition-colors ${
              activeTab === tab.id
                ? 'text-indigo-600 border-b-2 border-indigo-600'
                : 'text-gray-500 hover:text-gray-700 active:text-gray-700'
            }`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        {activeTab === 'authors' ? <Authorstable /> : <Projectstable />}
      </div>
    </div>
  );
};

export default Table;
