import React from 'react'
import { Link } from 'react-router-dom'
const Navbar = () => {
  return (
    <div className='bg-black h-18 w-full flex justify-between items-center border-b-1 border-amber-50 '>
        <h1 className='text-white w-xs  text-center  text-2xl font-bold'>Resume<span className='text-yellow-500'> Builder</span></h1>
        <div className=" w-lg  text-white flex justify-center items-center gap-5 text-lg ">
            <Link to={'/'} className='hover:text-yellow-500 cursor-pointer duration-150'>Home</Link>
            <Link to={'/BuildResume'}  className='hover:text-yellow-500 cursor-pointer duration-150'>BuildResume</Link>
            <Link to={'/SignIn'}  className='hover:text-yellow-500 cursor-pointer duration-150'>Sign In</Link>
            <Link to={'/Login'}  className='hover:text-yellow-500 cursor-pointer duration-150'>Login</Link>
        </div>
    </div>
  )
}

export default Navbar
