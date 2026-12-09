import React from 'react';
import heroImage from '../.././src/assets/banner-stack.png';

const Hero = () => {
    return (
        <div className='flex flex-col md:flex-row items-center justify-between gap-8 p-8 bg-gray-100 container mx-auto'>
        <div>
            <h1>
                <div className='text-black-500 text-8xl'>Build Your Ideal</div>
                      <span className='text-blue-500 text-8xl'>Development Stack</span> 
            </h1>
            <p className='my-6 text-3xl'>
                Explore frontend, backend, database, <br></br>and tooling options,
compare them side by side,<br></br> and put together the stack that fits your
next project.
            </p>

            <div className='flex gap-4'>

            <button className='bg-blue-500 text-white px-4 py-2 rounded'>Explore Technologies</button>
            <button className='bg-gray-200 text-gray-800 px-4 py-2 rounded'>Learn More</button>
            </div>
        </div>

     <div>
        <a href=""> <img src={heroImage} alt="Hero Image" /></a>
     </div>
     </div>


    );
};

export default Hero;