"use client";

import React, { useState } from 'react';

// Mock data to simulate the items in the stack. 
// In your real app, this will come from your main page's state (useContext or props).
const initialStack = [
  {
    id: 1,
    name: 'Svelte',
    category: 'Frontend',
    // Replace with your actual image paths or SVG components
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/svelte/svelte-original.svg', 
  },
  {
    id: 2,
    name: 'Redis',
    category: 'Database',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg',
  }
];

export default function Sidebar({tech}) {
  // In a real app, you would pass `stack` and `setStack` as props or use a Context API
  const [stack, setStack] = useState(tech);

  const handleRemove = (id) => {
    setStack(stack.filter(item => item.id !== id));
  };

  const handleRemoveAll = () => {
    setStack([]);
  };

  return (
    <aside className="w-[340px] h-screen bg-[#f8f9fc] border-r border-gray-200 p-8 flex flex-col">
      
      {/* Header Section */}
      <div className="mb-8">
        <h2 className="text-[28px] font-bold text-[#1e293b] mb-1">
          Your Stack
        </h2>
        {/* Dynamic counter based on how many items are in the array */}
        <p className="text-sm text-gray-500">
          {stack.length === 0 
            ? 'No technologies selected yet.' 
            : `${stack.length} Technology Selected`}
        </p>
      </div>

      {/* Empty State OR Items List */}
      {stack.length === 0 ? (
        // --- EMPTY STATE ---
        <div className="w-full h-40 border-2 border-dashed border-gray-300 rounded-xl flex items-center justify-center bg-gray-50/50">
          <p className="text-gray-400 text-sm font-medium">
            Your stack is empty.
          </p>
        </div>
      ) : (
        // --- ITEMS LIST ---
        <div className="flex flex-col gap-4 flex-grow overflow-y-auto">
          {stack.map((item) => (
            <div 
              key={item.id} 
              className="flex items-center justify-between p-4 bg-white border border-gray-200 rounded-2xl shadow-sm"
            >
              {/* Left Side: Icon & Text */}
              <div className="flex items-center gap-4">
                {/* Icon Container */}
                <div className="w-10 h-10 flex items-center justify-center bg-gray-50 rounded-lg">
                  <img 
                    src={item.icon} 
                    alt={item.name} 
                    className="w-8 h-8 object-contain" 
                  />
                </div>
                
                {/* Text */}
                <div className="flex flex-col">
                  <span className="font-semibold text-[#1e293b] text-sm">
                    {item.name}
                  </span>
                  <span className="text-gray-400 text-xs">
                    {item.category}
                  </span>
                </div>
              </div>

              {/* Right Side: Remove 'X' Button */}
              <button 
                onClick={() => handleRemove(item.id)}
                className="text-gray-400 hover:text-red-500 transition-colors p-1"
                aria-label={`Remove ${item.name}`}
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Remove All Button (Only shows if there are items) */}
      {stack.length > 0 && (
        <div className="mt-6">
          <button 
            onClick={handleRemoveAll}
            className="w-full py-3 bg-white border border-gray-200 text-red-600 font-semibold rounded-xl hover:bg-red-50 hover:border-red-200 transition-colors"
          >
            Remove All
          </button>
        </div>
      )}

    </aside>
  );
}