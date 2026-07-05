import React from 'react'
import banner from '../../assets/women.png'

const Home = () => {
  return (
    <div className="  flex justify-center items-center dark:text-white duration-200 ">
<div className=" mr-85 h-[900px] w-[800px] bg-amber-200 absolute -top-1/2 right-0 rounded-3xl rotate-45 -z-9">
    
</div>

<div className="container pb-8 sm:pb-0 pt-6">


    
<div >
<div className="grid grid-cols-1 sm:grid-cols-2">
    <div className="flex flex-col justify-center gap-4 pt-12 sm:pt-3 text-center sm:text-left order-2 sm:order-1 ml-10 z-10">
        <h1 data-aos="zoom-out"
        data-aos-duration="500"
        data-aos-once="true"
        className="text-5xl sm:text-6xl lg:text-7xl font-bold text-amber-600" >
            Welcome to Our Store
        </h1>
        <p 
         data-aos="zoom-out"
        data-aos-duration="500"
        data-aos-once="true"
        className="text-2xl text-amber-900 font-bold">Discover the latest trends and exclusive deals!</p>
        <div
         data-aos="zoom-out"
        data-aos-duration="500"
        data-aos-once="true"
        >
            <button className="bg-gradient-to-r from-amber-300 to-amber-400 hover:scale-105 duration-200 text-white py-2 px-4 rounded-full" onClick={()=>handleOrderPopup()}>
                Order Now
            </button>
        </div>
    </div>
    <div className="order-1 sm:order-2">
    <div data-aos ="zoom-in" data-aos-once="true" className="relative z-10">
        <img src={banner} alt="Banner" className="w-300px h-300px sm:h-450px sm:w-450px sm:scale-125 object-contain mx-auto" />
    </div>
    </div>
</div>
</div>

</div>
    </div>
  )
}

export default Home