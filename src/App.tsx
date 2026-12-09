
import { Suspense, useState } from 'react'
import './App.css'
import TechList from './components/TechList'
import toast from 'react-hot-toast';
import Navbar from './components/Navbar';
import Hero from './components/hero';
import Sidebar from './components/Sidebar'
import tech from './components/TechList'
import Footer from './components/Footer';


const techDataPromise = async ()=>{
  const res = await fetch('/data.json');
  const data = await res.json();
  return data;


}
function App() {
  const [stored,setStored]=useState([]);
  console.log(stored)

   const handleStored = (tech)=>{
    setStored([...stored,tech])

     }
     const handleClearAll = ()=>{

         setStored([])
        
      
     }
     const handleRemove = (id) =>
  setStored(prev => prev.filter(t => t.id !== id));   // ← takes id

  

  
 
  

  return (
    <>
     {/* <Navbar></Navbar>
     <Hero></Hero> */}


<main>

  <section className='container mx-auto p-8 my-10'>

    <div className=' grid grid-cols-4 gap-8'>



        <Suspense fallback={<p>loading....</p>}>
        <TechList handleStored ={handleStored} techDataPromise = {techDataPromise()}></TechList>
        </Suspense>
        

        <Sidebar tech={stored} handleClearAll={handleClearAll} onRemove={handleRemove}></Sidebar>
      

    </div>
  </section>
</main>


        
      <Footer/>
       
    </>
  )
}

export default App
