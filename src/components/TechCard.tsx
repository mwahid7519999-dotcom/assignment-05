import React from 'react';
import { IoStarSharp } from "react-icons/io5";
import { FaReact } from "react-icons/fa";
import { useState } from 'react';
import tech from './TechList';
import stored from '../../src/App';
import Sidebar from './Sidebar';

const TechCard = ({ tech, handleStored, isSelected }) => {
    const { name, category, description, rating } = tech;

    return (
       <div className="w-full max-w-sm bg-[#f8f9fa] rounded-3xl p-8 flex flex-col items-center text-center shadow-sm border border-gray-100">
      
      {/* Icon Area */}
     <div 
    className="w-16 h-16 flex items-center justify-center" 
    dangerouslySetInnerHTML={{ __html: tech.icon }} />
        
        {/* Popular Badge (Absolute positioned to top right) */}
        <span className="absolute right-0 top-0 bg-[#e0f2fe] text-[#0369a1] text-xs font-semibold px-3 py-1 rounded-full">
          {tech.badge}
        </span>

      {/* Title */}
      <h2 className="text-3xl font-bold text-[#1e293b] mb-3">
        {tech.name}
      </h2>

      {/* Description */}
      <p className="text-gray-500 text-sm leading-relaxed mb-8">
       {tech.description}
      </p>

      {/* Tags */}
      <div className="flex items-center gap-6 mb-8 text-sm text-gray-500">
        <span>{tech.category}</span>
        <span>{tech.difficulty}</span>
        <div className="flex items-center gap-1">
          <span className="text-[#eab308] text-lg leading-none">★</span>
          <span>{tech.rating}</span>
        </div>
      </div>

      {/* Button */}
      <button
        className={`w-full font-medium py-3 rounded-xl transition-colors duration-200 ${
          isSelected
            ? "bg-gray-300 text-gray-500 cursor-not-allowed"
            : "bg-[#1e293b] hover:bg-[#0f172a] text-white"
        }`}
        onClick={() => handleStored(tech)}
        disabled={isSelected}
      >
        {isSelected ? 'Added' : 'Add to Stack'}
      </button>
    </div>
    );
};

export default TechCard;