import React from 'react';
import { Outlet, Link } from 'react-router-dom';

const Control = () => {
  return (
    <div>
    <div className='flex justify-between  h-15 bg-yellow-300 sticky top-0 z-100 '>
      <Link to="/control"><div className='flex items-center pl-5 pt-3 '>
      <h2 className='text-3xl italic flex font-black  '><span className='text-red-500'>C</span><span className='text-black'>O</span><span className='text-green-500'>N</span><span className='text-blue-600'>T</span><span className='text-red-600'>R</span><span className='text-blue-700'>O</span><span className='text-green-400'>L</span>
      <div className=' pl-3'>
      
      <span  className='text-red-500'>P</span><span className='text-black'>A</span><span className='text-green-500'>N</span><span className='text-blue-600'>E</span><span className='text-green-500'>L</span></div>
      </h2>
      </div></Link>
      {/* Optional: Navigation links */}

      <div className='text-xl  pr-10 flex items-center '>
      <nav >
        <Link to="/" className='pr-5'>Home</Link>    
         
        
        <Link to="banner" className='pr-5'>Add Banner</Link>     
        <Link to="category" className='pr-5'> Add Category Control</Link> 
        <Link to="addmainbanner" className='pr-5'> Add Main banner</Link> 


        <Link to="items" className='pr-5'> Add Edit Items</Link> 
        <Link to="detail" className='pr-5'>Category Detail Control</Link>
        <Link to="pushnotification">Push notification</Link><br />
        <Link to="acesspage" className='pr-5'>Access Control Page</Link>    


      </nav>

      {/* Nested routes will render here */}
     
      </div>
    </div>

   
       <Outlet  />

    </div>
  );
};

export default Control;
