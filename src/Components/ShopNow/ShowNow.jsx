import React from 'react'
import Img1 from "../../assets/shirt.png"
import Img2 from "../../assets/shirt2.png"
import Img3 from "../../assets/shirt3.png"
import { FaStar } from 'react-icons/fa6'
const ProductsData = [
    {
        id: 1,
        img: Img1,
        title: "Casual Wear",
        description:
            "Smooth and comfortable your daily wear"
    },
    {
        id: 2,
        img: Img2,
        title: "Printed Shirt",
        description:
            "Smooth and comfortable your daily wear"
    },
    {
        id: 3,
        img: Img3,
        title: "Women Shirt",
        description:
            "Smooth and comfortable your daily wear"
    },


]
const ShowNow = () => {
    return (

        <div>
            <div className='container'>
                <div className=' ml-30 text-left mb-30'>
                    <p data-aos="fade-up" className='text-2xl font-bold text-amber-700 mb-3'>Top Rated Products for you </p>
                    <h1 data-aos="fade-up" className='text-3xl font-bold mb-2 text-amber-600'> Best Products</h1>
                    <p data-aos="fade-up" className='text-xl font-bold text-amber-950'>  </p>
                </div>
                <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-20 md:gap-5 place-items-center'>
                    {
                        ProductsData.map((data) => (
                            <div data-aos="zoom-in" className='rounded-3xl bg-white dark:bg-white hover:bg-black/80 dark:hover:bg-amber-200 hover:text-white relative shadow-xl duration-300 group max-w-[300px]'>
                                <div className='h-[300px]'>
                                    <img src={data.img} alt="" className='max-w-[300px] block mx-auto transform -translate-y-20 group-hover:scale-105 duration-300 drop-shadow-md' />
                                </div>
                                <div className='p-4 text-center'>
<div className='flex items-center justify-center gap-1'>
    <FaStar className='text-yellow-400'/>
      <FaStar className='text-yellow-400'/>
        <FaStar className='text-yellow-400'/>
          <FaStar className='text-yellow-400'/>
</div>
<h1 className='text-xl font-bold '>{data.title}</h1>
<p className='text-gray-500 group-hover:text-amber-800 duration-300 text-sm line-clamp-2'>{data.description}</p>
<button className='bg-amber-500 hover:scale-105 duration-300 text-white py-1 px-4 rounded-full mt-4 group-hover:bg-amber-900 group-hover:text-amber-900:'>Order Now</button>
                                </div>

                            </div>
                        ))
                    }
                </div>
            </div>
        </div>
    )
}

export default ShowNow