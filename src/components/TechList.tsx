import React, { use } from 'react';
import TechCard from './TechCard';
import Sidebar from './Sidebar';

const TechList = ({techDataPromise,handleStored}) => {
    const techList = use(techDataPromise)
    return (
        <div className='col-span-3'>
           
            
            <div className="grid grid-cols-3 gap-4">
            
            {techList.map((tech) => (
                <TechCard
                    key={tech.name}
                    tech={tech}
                   handleStored = {handleStored}
                />
            ))}
            </div>
        </div>
    );
};

export default TechList;