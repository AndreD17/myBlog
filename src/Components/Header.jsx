import React from 'react'
import { Link } from 'react-router-dom';

export const Header = () => {
  return (
    <header className='bg-cyan-700 shadow-md p-4 mb-4'>
        <div className='flex justify-between bg-cyan-700 items-center mx-auto'>
            <span className='text-3xl sm:text-xl md:text-2xl font-bold text-white'>
              <h1 className='text-slate-400'>Andre's Blog</h1>
            </span>
            <div className='flex flex-1 justify-around gap-1.5 text-white text-lg sm:text-sm md:text-md font-medium'>
            <Link to="/" className='items-center'>Home</Link>
            <Link to="/about" className='items-center'>About</Link>
            <Link to="/categories" className='items-center'>Categories</Link>
            <Link to="/latest-news" className='items-center'>Latest News</Link>         
            </div>
            
        </div>
    </header>
  )
}
