import React from 'react';
import logo from '../.././src/assets/logo-text.png'

const Navbar = () => {
    return (
        <nav className="flex justify-between items-center p-4 container mx-auto  text-black bg-amber-200 mt-7">
            <div>

                <a href="">

                <img src={logo} alt="Logo" className="h-10" />

                </a>
            </div>
        
            <div>
                <ul className='flex gap-4'>
                  <li><a href="">Home</a></li>
                  <li><a href="">Technologies</a></li>
                  <li><a href="">Projects</a></li>
                  <li><a href="">About</a></li>
                  <li><a href="">Contact</a></li>




                </ul>
            </div>
            <div className='rounded-full text-white p-2 gap-6 flex'>
                <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">sign in</button>
                <button className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded">sign up</button>
            </div>
        </nav>
    );
};

export default Navbar;
