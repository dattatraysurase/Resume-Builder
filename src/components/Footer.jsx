import React from 'react'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    
       <div className='h-72 w-full bg-black border-t-[1px] border-gray-700'>
      <div className='h-[80%] w-full bg-black flex items-center justify-evenly'>
         <div className='h-[70%] w-[20%]  flex flex-col justify-start  gap-2'>
            <h2 className='text-2xl text-white font-medium'>Resume<span className='text-yellow-500'>Builder</span></h2>
            <p className='text-white'>Create your professional resume in minutes with modern templates.</p>
             <div className='text-xl flex gap-3'>
               <a href="#">🌐</a>
               <a href="#">🐦</a>
               <a href="#">📘</a>
               <a href="#">📸</a>
             </div>
         </div>
          <div className='h-[70%] w-[20%]  flex flex-col'>
            <h2 className='text-xl font-bold text-amber-500'>Quick Links</h2>
            <div className='flex flex-col gap-1 text-base text-white'>
               <Link to={'/'} className=' font-normal hover:translate-x-3 hover:text-amber-500 duration-300 cursor-pointer  w-[50px]'>Home</Link>
               <Link to={'/BuildResume'}  className=' font-normal hover:translate-x-3 hover:text-amber-500 duration-300 cursor-pointer  w-[100px]'>BuildResume</Link>
               <Link to={'/SignIn'}  className=' font-normal hover:translate-x-3 hover:text-amber-500 duration-300 cursor-pointer  w-[70px]'>Sign In </Link>
               <Link to={'/Login'}  className=' font-normal hover:translate-x-3 hover:text-amber-500 duration-300 cursor-pointer  w-[50px]'>Login</Link>
            </div>
         </div>
          <div className='h-[70%] w-[20%]  flex flex-col '>
             <h2 className='text-xl font-bold text-amber-500'>Resources</h2>
             <div className='flex flex-col gap-1 text-base text-white'>
               <Link to={'/'} className=' font-normal hover:translate-x-3 hover:text-amber-500 duration-300 cursor-pointer  w-[100px]'>Resume Tips</Link>
               <Link to={'/'}  className=' font-normal hover:translate-x-3 hover:text-amber-500 duration-300 cursor-pointer  w-[150px]'>Cover Letter Guide</Link>
               <Link to={'/'}  className=' font-normal hover:translate-x-3 hover:text-amber-500 duration-300 cursor-pointer  w-[120px]'>Career Advice</Link>
               <Link to={'/'}  className=' font-normal hover:translate-x-3 hover:text-amber-500 duration-300 cursor-pointer  w-[50px]'>FAQs</Link>
             </div>
         </div>
          <div className='h-[70%] w-[20%]  flex flex-col'>
            <h2 className='text-xl text-amber-500 font-bold'>Contact US</h2>
            <div>
               <p className='text-base text-white '>Email: support@resumebuilder.com<br/>
               Phone: +91 1111 2222 3333<br/>
               Address: Ahilyanagar, India</p>
            </div>
         </div>
      </div>
      <div className='flex justify-center text-white'>  © 2025 Resume Builder. All Rights Reserved.</div>
    </div>
    
  )
}

export default Footer
