import React from 'react'

const Navbar = () => {
  return (
    <nav className='bg-slate-800 text-white'>
        <div className="mycontainer flex justify-between px-4 py-5 items-center h-14">

       
        <div className='logo font-bold text-2xl'>
            <span className='text-green-500 font-bold'>&lt;</span>
            Pass
            <span className='text-green-500 font-bold'>OP/&gt;</span>
        </div>
      {/* <ul className='flex gap-2.5 justify-around '>
        <li className='flex gap-4'>
            <a className='hover:font-bold' href="/">Home</a>
            <a className='hover:font-bold' href="/">About</a>
            <a className='hover:font-bold' href="/">Contact</a>
        </li>
        
      </ul> */}

      <button className='text-white bg-green-700 flex justify-between items-center rounded-full my-5 mx-2 ring-white ring-1'>
        <img className='w-10 p-1' src="/github.svg" alt="github" />
        
        <span className='font-bold px-2'>
          GitHub 
        </span>
      </button>

       </div>

       
    </nav>
  )
}

export default Navbar
