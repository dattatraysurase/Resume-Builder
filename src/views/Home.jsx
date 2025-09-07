import React from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { Link } from 'react-router-dom'

const Home = () => {
  return (
    <>
    <Navbar/>
     <div className='h-screen w-full bg-[#0E1B2B]'>
        <div className='h-[55%]  flex  flex-col justify-end items-center gap-7'>
            <h1 className='text-5xl font-bold text-white text-center'>Build Your Dream Resume</h1>
            <p className='text-lg text-white text-center w-[45vw]'>Create a stunning, professional resume in just a few clicks. 
                 Customize designs, add your details, and download in PDF instantly. 
                 Make a lasting impression today!
            </p>
            <Link to={'/BuildResume'} className='pr-8 pl-8 pt-3 pb-3 bg-yellow-500 text-lg rounded-4xl font-semibold hover:scale-110 transition-all duration-300 hover:bg-yellow-600 duration-150  '>🚀 Start Building</Link>
        </div>
        <div className='h-[45%] flex justify-center  gap-5'>
             <div className='h-[140px] w-[450px] bg-[#263240] rounded-2xl mt-14 flex flex-col items-center justify-center hover:-translate-y-2 duration-200'>
                <h2 className='text-yellow-500 text-xl font-bold'>Easy to Use</h2>
                <p className='text-center text-white'>Our builder is designed to be simple and user-friendly for everyone.</p>
             </div>
              <div className='h-[140px] w-[450px] bg-[#263240] rounded-2xl mt-14 flex flex-col items-center justify-center hover:-translate-y-2 duration-200'>
                <h2 className='text-yellow-500 text-xl font-bold'>Custom Templates</h2>
                <p className='text-center text-white'>Choose from a variety of templates to match your style and career.</p>
             </div>
              <div className='h-[140px] w-[450px] bg-[#263240] rounded-2xl mt-14 flex flex-col items-center justify-center hover:-translate-y-2 duration-200'>
                <h2 className='text-yellow-500 text-xl font-bold'>Instant Download</h2>
                <p className='text-center text-white'>Download your resume instantly in PDF format once completed.</p>
             </div>
             
        </div>
    </div>
    {/* <div className='h-72 w-full bg-black'>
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
    </div> */}
      
       <Footer/>
    </>
  )
}

export default Home
