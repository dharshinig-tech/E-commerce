import React from 'react'
import Slider from 'react-slick'

const ReviewCustomerData=[
    {
        id:1,
        name:"Dharshini",
        text:"Absolutely in love with my order from Shoppy. The quality is amazing and shipping was so fast. Will definitely buy again!",
        img:"https://picsum.photos/101/101",
    },
     {
        id:2,
        name:"Manikandan",
        text:"I was skeptical about ordering clothes online, but the fit guide was spot on. It completely upgraded my wardrobe.",
        img:"https://picsum.photos/102/102",
    },
     {
        id:3,
        name:"Sam cruise",
        text:"The styling is exactly what I was looking for. True to size and incredibly comfortable.",
        img:"https://picsum.photos/110/105",
    },
    
     {
        id:4,
        name:"Krish",
        text:"Literally getting compliments every time I wear this. Highly recommend Shoppy",
        img:"https://picsum.photos/140/109",
    },
     {
        id:5,
        name:"Joe",
        text:"Honestly, the fabric is like a cloud. It looks super elegant and formal for work, but feels as comfortable as loungewear. Buying a second color immediately.",
        img:"https://picsum.photos/110/119",
    },
    
    
    
    


]
const Review = () => {

  return (
    <div className='py-10 mb-10'>
    <div className='container'>
<div className='text-center mb-10 max-w-\[600px\] mx-auto '>
                <p data-aos="fade-up" className='text-2xl font-bold text-amber-700 mb-3'>What our Beloved customer are saying</p>
                <h1 data-aos="fade-up" className='text-3xl font-bold mb-2 text-amber-600'>Customer Feedback</h1>
                <p data-aos="fade-up" className='text-xl font-bold text-amber-950'>Straight from our customers to you...Your words keep us going!...Happy customers are our biggest win.</p>
            </div>
            <div>
  <div data-aos="zoom-in">
      <div className='grid grid-cols-5 gap-5'>  
        {ReviewCustomerData.map((data)=>(
        
            <div key={data.id} className='grid grid-cols-1 shadow-lg py-8 px-5 rounded-xl bg-amber-100'>
<div className='mb-4'
><img src={data.img} alt="" className='h-30 w-30 rounded-full ' />

</div>
<div className='flex flex-col items-center gap-4'>
    <p className='text-xs text-gray-500'>{data.text}</p>
    <h1 className='text-xl font-bold text-black/80 dark:text-light text-left'>{data.name}</h1>
</div>
            </div>
           
       
         ))}
            </div>
            </div>
    </div>
    </div>
    </div>
  )
}

export default Review