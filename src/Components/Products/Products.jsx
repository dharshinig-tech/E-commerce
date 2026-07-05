import React from 'react'
import Img1 from "../../assets/women.png"
import Img2 from "../../assets/women2.jpg"
import Img3 from "../../assets/women3.jpg"
import Img4 from "../../assets/women4.jpg"
import { FaStar } from 'react-icons/fa6'
const ProductsData =[

{
id:1,
img:Img1,
title: "Women Ethnic",
rating: 4.9,
color: "White",
aosDelay: "400"},

{
id:2,
img:Img2,
title: "Women Western",
rating: 4.5,
color: "Red",
aosDelay: "200"

},
{
id:3,
img:Img3,
title: "Goggles",
rating: 4.7,
color: "Brown",
aosDelay: "400"

},
{
id:4,
img:Img4,
title: "Printed T-Shirt",
rating: 4.2,
author: "Yellow",
aosDelay: "500"

},
{
id:2,
img:Img2,
title: "Women Western",
rating: 4.5,
color: "Red",
aosDelay: "200"

},


]
const Products = () => {
  return (
    <div className='mt-30 mb-22'>
        <div className='container'>
            <div className='text-center mb-10 max-w-[600px] mx-auto '>
                <p data-aos="fade-up" className='text-2xl font-bold text-amber-700 mb-3'>Top Selling </p>
                <h1 data-aos="fade-up" className='text-3xl font-bold mb-2 text-amber-600'>Products</h1>
                <p data-aos="fade-up" className='text-xl font-bold text-amber-950'> Stylling products ... makes you elegant </p>
            </div>
<div>
    <div className='grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 place-items-center gap-5'>
       { ProductsData.map((data)=>(
<div 
    data-aos="fade-up"
    data-aos-delay={data.aosDelay}
    key={data.id}
    className="space-y-3"
    
    key={data.id} className='space-y-3 '>
<img src={data.img} alt=""  className='h-[250px] w-[200px]  object-cover rounded-md'/>
<div>
    <h3 className='font-semibold  text-amber-600'>{data.title}</h3>
    <p className='text-sm text-gray-600 '>{data.color}</p>
    <div className='flex items-center gap-1'>
        <FaStar className='text-yellow-400'/>
        <span >{data.rating}</span>
    </div>
</div>
</div>
        ))}
         </div>

         <div className='flex justify-center'>
            <button className='text-center mt-10 cursor-pointer bg-amber-500 text-white font-semibold py-1 px-5 rounded-xl'>
                View More
            </button>
         </div>
</div>

        </div>
    </div>
  )
}

export default Products