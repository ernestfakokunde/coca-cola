import React from 'react'
import about1 from "../assets/about-1.webp"
import about2 from "../assets/about-2.webp"

const About = () => {
  return (
    <div className='w-full flex items-center flex-col justify-center'> 

      <div className="w-full px-6 max-w-6xl mx-auto">
        <h1 className='text-3xl sm:text-4xl lg:text-5xl text-black tracking-wide mb-10 mt-7 font-bold text-center'>Our Purpose & Company Vision</h1>

        <div className='flex flex-col md:flex-row justify-center items-start gap-8 md:gap-12'>
          <div className='p-4 flex-1 flex flex-col items-center'>
            <img src={about1} alt="" className='w-full max-w-[550px] md:w-[400px] md:h-[600px] h-auto rounded-lg object-cover' />
            <h2 className='font-bold mt-6 tracking-wide text-2xl md:text-3xl mb-3'>Who we are </h2>
            <p className='text-base md:text-[20px]'>Learn more about the company vision and purpose.</p>
          </div>

          <div className='p-4 flex-1 flex flex-col items-center'>
            <img src={about2} alt="" className='w-full max-w-[550px] md:w-[400px] md:h-[600px] h-auto rounded-lg object-cover' />
            <h2 className='font-bold mt-6 tracking-tighter text-2xl md:text-3xl mb-3 max-w-[500px] text-center md:text-left'>Letter to Employees from chairman and CEO James Quincey</h2>
            <p className='text-base md:text-[20px] max-w-[600px] text-center md:text-left'>Purpose sits at the heart of Coca-Cola's business strategy — learn more about the company vision and purpose.</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default About