import React from 'react'
import { useState,useEffect } from 'react'
import coca1 from "../assets/cola1.webp"
import coca2 from "../assets/cola2.webp"
import coca3 from "../assets/cola3.webp"
import coca4 from "../assets/cola4.webp"


const slides = [
  {
  image: coca1,
  title:"Refreshing Taste",
  description:"The classic Coca-Cola flavor that has delighted taste buds for over a century.",
  buttonText:"Explore",
  buttonLink:"#",
  position: "right"
},
 {
    image:  coca2,
    title: "Refreshing Every Moment",
    description: "Coca-Cola inspires happiness worldwide",
    buttonText: "Explore",
    buttonLink: "#",
    position:"top-right"
  },
  {
    image: coca3,
    title: "Taste the Feeling",
    description: "Experience the joy in every sip",
    buttonText: "Discover",
    buttonLink: "#",
    position:"bottom-left"
  },
  {
    image: coca4,
    title: "Horror Icons Grace Fanta Packaging",
    description: "For Global Halloween Campaign",
    buttonText: "Explore",
    buttonLink: "#",
    position:"left"
  }
]

const ImageSlide = () => {

  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = ()=>{
    setCurrentIndex((prev)=>(prev=== slides.length -1 ? 0 : prev +1 ))
  }
  const prevSlide = ()=>{
    setCurrentIndex((prev)=>(prev===0 ? slides.length - 1 : prev - 1))
  }

  useEffect(()=>{
    const interval = setInterval(nextSlide,4000);
    return () => clearInterval(interval);
  },[])

   const getPositionClasses = (position) => {
  switch (position) {
    case "left":
      return "items-start text-left pl-10 sm:pl-16";
    case "right":
      return "items-end text-right pr-10 sm:pr-16";
    case "center":
      return "items-center text-center px-5";
    case "bottom-left":
      return "items-start text-left pl-10 sm:pl-16 justify-end pb-10";
    case "top-right":
      return "items-end text-right pr-10 sm:pr-16 justify-start pt-10";
    default:
      return "items-start text-left pl-10 sm:pl-16";
  }
};

  return (
    <div className='container mx-auto px-4 py-8 mt-10'>
       <div className=' relative w-full h-[90vh] overflow-hidden rounded-2xl mt-10'> 
      {slides.map((slide, index) => {
        const isActive = index === currentIndex;
        return (
          <div
            key={index}
            aria-hidden={!isActive}
            className={`absolute top-0 left-0 w-full h-full transition-all duration-700 ease-in-out ${
              isActive
                ? 'opacity-100 translate-x-0 z-20'
                : 'opacity-0 translate-x-0 z-10 pointer-events-none'
            }`}
          >
            <img src={slide.image} alt="" className='w-full h-full object-cover' />
            {/**overlay */}
            <div
              className={`absolute inset-0 bg-linear-to-r from-black/60 to-transparent flex flex-col justify-center text-white ${getPositionClasses(
                slide.position
              )}`}
            >
              <h2 className='font-bold text-2xl sm:text-3xl md:text-5xl max-w-2xl'>
                {slide.title}
              </h2>
              <p className='font-semibold text-base sm:text-lg md:text-2xl mt-4 md:mt-8 max-w-[400px]'>
                {slide.description}
              </p>
              {slide.buttonText && (
                <a
                  href={slide.buttonLink}
                  className='p-3 bg-white text-black mt-3 rounded-lg border-none w-24 items-center text-center font-bold text-[18px]'
                >
                  {slide.buttonText}
                </a>
              )}
            </div>
            <button
              onClick={prevSlide}
              className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/50 hover:bg-white text-black font-bold text-xl px-3 py-2 rounded-full"
            >
              &lt;
            </button>

            {/* Next Button */}
            <button
              onClick={nextSlide}
              className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/50 hover:bg-white text-black font-bold text-xl px-3 py-2 rounded-full"
            >
              &gt;
            </button>
          </div>
        );
      })}
    </div>
    </div>
   
  );
};

export default ImageSlide