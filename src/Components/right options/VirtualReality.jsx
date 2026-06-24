import React, { useState } from 'react';
import { Cloud, ListChecks, Music, Mail, MessageSquare, Play, SkipBack, SkipForward, Pause } from 'lucide-react';

const VirtualReality = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeWidget, setActiveWidget] = useState(null);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const widgets = [
    {
      id: 'weather',
      icon: <Cloud className="h-8 w-8" />,
      title: "Weather",
      content: (
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-3xl font-bold">28°C</h3>
            <p className="text-indigo-200">Cloudy</p>
          </div>
          <div className="text-4xl">⛅</div>
        </div>
      )
    },
    {
      id: 'todo',
      icon: <ListChecks className="h-8 w-8" />,
      title: "To Do",
      content: (
        <div>
          <div className="flex justify-between items-center mb-2">
            <span className="text-indigo-200">7 items</span>
            <button className="text-xs bg-indigo-600 px-2 py-1 rounded">View All</button>
          </div>
          <ul className="space-y-2">
            {['Buy groceries', 'Team meeting', 'Finish project'].map((item, i) => (
              <li key={i} className="flex items-center">
                <input type="checkbox" className="mr-2 h-4 w-4 rounded border-gray-300" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      )
    },
    {
      id: 'music',
      icon: <Music className="h-8 w-8" />,
      title: "Now Playing",
      content: (
        <div className="text-center">
          <div className="w-16 h-16 mx-auto mb-3 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-lg flex items-center justify-center">
            <Music className="h-8 w-8 text-white" />
          </div>
          <h3 className="font-bold">Night Jazz</h3>
          <p className="text-sm text-indigo-200 mb-4">Gary Cakeman</p>
          <div className="flex justify-center gap-3">
            <button className="p-2 rounded-full bg-indigo-700 hover:bg-indigo-600">
              <SkipBack className="h-4 w-4" />
            </button>
            <button 
              onClick={togglePlay}
              className="p-2 rounded-full bg-indigo-600 hover:bg-indigo-500"
            >
              {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            </button>
            <button className="p-2 rounded-full bg-indigo-700 hover:bg-indigo-600">
              <SkipForward className="h-4 w-4" />
            </button>
          </div>
        </div>
      )
    },
    {
      id: 'email',
      icon: <Mail className="h-8 w-8" />,
      title: "Emails",
      content: (
        <div className="text-center">
          <div className="text-4xl font-bold mb-2">21</div>
          <p className="text-indigo-200 mb-4">Unread messages</p>
          <button className="px-4 py-2 bg-indigo-600 rounded-lg hover:bg-indigo-500 transition-colors">
            Check Inbox
          </button>
        </div>
      )
    },
    {
      id: 'messages',
      icon: <MessageSquare className="h-8 w-8" />,
      title: "Messages",
      content: (
        <div>
          <div className="flex justify-between items-center mb-4">
            <span className="text-indigo-200">3 unread</span>
            <button className="text-xs bg-indigo-600 px-2 py-1 rounded">View All</button>
          </div>
          <div className="flex justify-center gap-3">
            {[1, 2, 3].map((item) => (
              <div key={item} className="relative">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-400 to-indigo-500 flex items-center justify-center">
                  <span className="text-white font-bold">U{item}</span>
                </div>
                {item === 1 && (
                  <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-indigo-900"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      )
    }
  ];

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-gray-900 to-indigo-900 text-white overflow-hidden rounded-xl">
      {/* VR Environment */}
      <div className="absolute inset-0 opacity-20">
        <div className="grid grid-cols-5 grid-rows-5 h-full w-full">
          {Array.from({ length: 25 }).map((_, i) => (
            <div 
              key={i} 
              className="border border-indigo-800"
              style={{
                animation: `pulse ${5 + Math.random() * 10}s infinite alternate`,
                animationDelay: `${Math.random() * 5}s`
              }}
            ></div>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 container mx-auto p-6">
        <h1 className="text-4xl font-bold mb-8 text-center bg-clip-text text-transparent bg-gradient-to-r from-white to-indigo-300">
          Virtual Reality Dashboard
        </h1>

        {/* Widget Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {widgets.map((widget) => (
            <div 
              key={widget.id}
              className={`bg-white bg-opacity-5 backdrop-blur-lg rounded-xl p-6 border border-indigo-800 transition-all duration-300 hover:border-indigo-500 hover:bg-opacity-10 ${activeWidget === widget.id ? 'scale-105 bg-opacity-15 border-indigo-400' : ''}`}
              onClick={() => setActiveWidget(activeWidget === widget.id ? null : widget.id)}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-indigo-600">
                  {widget.icon}
                </div>
                <h2 className="text-xl font-semibold">{widget.title}</h2>
              </div>
              <div className="transition-all duration-300">
                {widget.content}
              </div>
            </div>
          ))}
        </div>

        {/* VR Controls */}
        <div className="mt-12 flex justify-center gap-4">
          <button className="px-6 py-3 bg-indigo-600 rounded-lg hover:bg-indigo-500 transition-colors">
            Enter VR Mode
          </button>
          <button className="px-6 py-3 bg-gray-700 rounded-lg hover:bg-gray-600 transition-colors">
            Calibrate
          </button>
        </div>
      </div>

      {/* Global Styles for Animation */}
      <style jsx>{`
        @keyframes pulse {
          0% { opacity: 0.1; }
          100% { opacity: 0.3; }
        }
      `}</style>
    </div>
  );
};

export default VirtualReality;