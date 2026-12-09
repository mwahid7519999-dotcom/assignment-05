import React from 'react';
import logo from '../.././src/assets/logo-text.png'

const Footer = () => {
    return (
        <div className='grid grid-cols-4 gap-4 container mx-auto'>
            <div>
             <img src={logo} alt="" className='h-4'/>

             <p>Curated tools, technologies, and resources for developers building
modern software.</p>
<ul className='flex gap-4 mt-4'>

    <li><h1>Github</h1></li>
    <li><h1>Twitter</h1></li>
    <li><h1>LinkedIn</h1></li>
</ul>
            </div>
         <div>
            <h1 className='font-bold'>product</h1>
            <ul>
              <li>Home</li>
              <li>Technologies</li>
              <li>Projects</li>


            </ul>
         </div>
         <div>
            <h1 className='font-bold'>Company</h1>
            <ul>
                <li>About</li>
                <li>Contact</li>
                <li>Careers</li>
            </ul>
         </div>
         <div>
            <h1 className='font-bold'>Legal</h1>
            <ul>
                <li>Privacy Policy</li>
                <li>Terms of Service</li>
            </ul>
         </div>



        <div className='flex gap-20 mt-8'>


   <p>© 2026 Dev Stack. All rights reserved.</p>



        </div>

        <div>

            <p>Privacy</p>
            <p>Terms</p>
        </div>
        </div>
    );
};

export default Footer;