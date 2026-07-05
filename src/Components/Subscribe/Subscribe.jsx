import React from 'react'
import Banner1 from "../../assets/orange-pattern.jpg"


const BannerImg = {
    backgroundImage :`url(${Banner1})`,
    backgroundPosition :"center",
    backgroundRepeat: "no-repeat",
    backgroundSize : "cover",
    height:"100%",
    width:"100%",
}
const Subscribe = () => {
  return (
    <div data-aos="zoom-in" className=' mb-20 bg-gray-100 dark:bg-amber-500 text-white style={BannerImg}'>
        <div className='container backdrop-blur-sm py-10'>
        <div className='space-y-6 max-w-xl mx-auto'>
<h1 className='text-2xl text-center  sm:text-4xl font-semibold'>Get Nofified About New Products</h1>
<input data-aos="fade-up" type="text"  placeholder='Enter Your Email' className='w-full p-4 text-black font-bold bg-gray-100 focus:ring-2 focus:ring-amber-500 rounded-xl'/>
        </div>
        </div>
    </div>
  )
}

export default Subscribe