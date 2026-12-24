import React, { use } from 'react';
import TechCard from './TechCard';
import Sidebar from './Sidebar';

const TechList = ({ techDataPromise, onSelect, selectedTech = [] }) => {
    const techList = use(techDataPromise) as any[];
    return (
        <div className='col-span-3'>
           
            
            <div className="grid grid-cols-3 gap-4">
            
            {techList.map((tech) => {
                const isSelected = selectedTech.some((t) => t.name === tech.name);
                return (
                    <TechCard
                        key={tech.name}
                        tech={tech}
                        handleStored={onSelect}
                        isSelected={isSelected}
                    />
                );
            })}
            </div>
        </div>
    );
};

export default TechList;