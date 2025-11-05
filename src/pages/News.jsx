import React from 'react'
import News1 from "../assets/News1.webp"
import News2 from "../assets/News2.webp"
import News3 from "../assets/News3.webp"
import News4 from "../assets/News4.webp"
import { FaPalette } from 'react-icons/fa6'

const News = () => {

  const newsSlide = [
    {
      image:News1,
      title:"A flavor you can't resist",
      text:"We all scream for orange cream; coca-cola drops Retro inspired Flavor inspiration",
      read:"10 min read",
      reports:"Media Center"
    },
    {
      image:News2,
      title:"Simply Bing a blooming pop to preboitic Soda category",
      text:"Cocacola introduces its latest flavors; Oranage Cream combining the classic taste with Zesty orange and sweet Vanila.Try this refreshing Twist today!.",
      read:"2 min read",
      reports:"Media Center"
    },
    {
      image:News3,
      title:"Simply Bing a blooming pop to preboitic Soda category",
      text:"Cocacola introduces its latest flavors; Oranage Cream combining the classic taste with Zesty orange and sweet Vanila.Try this refreshing Twist today!.",
      read:"2 min read",
      reports:"Media Center"
    },
    {
      image:News4,
       title:"Simply Bing a blooming pop to preboitic Soda category",
      text:"Cocacola introduces its latest flavors; Oranage Cream combining the classic taste with Zesty orange and sweet Vanila.Try this refreshing Twist today!.",
      read:"2 min read",
      reports:"Media Center"
    }
  ]

  return (
    <section className='bg-gray-50 p-4 mt-8 w-full'>
      <div className="max-w-6xl mx-auto px-6">
        <p className='font-bold lg:text-5xl p-2 mt-6 mb-6 text-2xl'>The Freshest News</p>

        <div className='flex items-start gap-5 overflow-x-auto scroll-smooth py-4'>
        {newsSlide.map((slide,index)=>(
          <div key={index} className='w-[320px] sm:w-[420px] shrink-0 p-4'>
           <div>
             <img src={slide.image} alt="" className='w-full h-[300px] sm:h-[400px] md:h-[500px] rounded-lg object-cover' />
           </div>
           <h1 className='text-red-500 mt-3 font-bold tracking-wider mb-3'>{slide.reports}</h1>
           <h2 className='text-[16px] sm:text-[18px] font-bold tracking-tight mb-4'>{slide.title}</h2>
           <p className='text-[15px] sm:text-[19px] font-semibold tracking-tighter'>{slide.text}</p>
           <div className='items-center flex gap-3 mt-7'>
            <FaPalette/> {slide.read}
           </div>
          </div>
        ))}
        </div>
      </div>
    </section>
  )
}

export default News