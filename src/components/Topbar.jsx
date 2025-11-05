import React, { useState, useEffect } from 'react'
import coca from '../assets/coca.svg'
import { Link } from 'react-router-dom'
import { FaSearch } from "react-icons/fa";
import { TbWorld } from "react-icons/tb";
import { FaPersonCirclePlus } from "react-icons/fa6";

const Topbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 0);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className={`fixed w-full top-0 left-0 z-50 transition-colors duration-200 ${scrolled ? 'bg-white shadow-sm' : 'bg-transparent'}`}>
      <div className={`max-w-6xl mx-auto flex items-center justify-center gap-6 sm:gap-10 py-3 px-4`}>
        {/** Logo*/}
        <img src={coca} alt="Coca-Cola" className='w-28 sm:w-40 pr-4' />

        {/** Links (centered) */}
        <div className='hidden lg:flex gap-7 text-[20px]'>
          <Link to={'/'}>Our community</Link>
          <Link to={'/'}>Brands</Link>
          <Link to={'/'}>Media center</Link>
          <Link to={'/'}>Investors</Link>
          <Link to={'/'}>Careers</Link>
        </div>

        {/**others (kept in the center group) */}
        <div className="flex items-center gap-3">
          <Link to="/search" aria-label="Search" className="text-[20px]">
            <FaSearch />
          </Link>

          <Link to="/locale" aria-label="Language" className="text-[20px]">
            <TbWorld />
          </Link>

          <Link to="/signup" aria-label="Sign up" className="text-[20px]">
            <FaPersonCirclePlus />
          </Link>
        </div>
      </div>

      {/* thin gradient line that appears when scrolled */}
      <div className={`h-1 transition-opacity duration-300 ${scrolled ? 'opacity-100' : 'opacity-0'}`}>
        <div className="h-full w-full bg-linear-to-r from-[#ff5f6d] via-[#ffc371] to-[#7ee8fa]"></div>
      </div>
    </div>
  )
}

export default Topbar