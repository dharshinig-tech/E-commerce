import React from 'react'
import logo from "../../assets/logo.png"
import footer from "../../assets/footer-pattern.jpg"
import { FaFacebook, FaInstagram, FaLocationArrow, FaMobile, FaPinterest } from 'react-icons/fa6'

const FooterImg = {
 backgroundImage :`url(${footer})`,
    backgroundPosition :"bottom",
    backgroundRepeat: "no-repeat",
    backgroundSize : "cover",
    height:"100%",
    width:"100%",
}
const FooterLink =[
{
    title:"Home",
    link:"/#",
},
{
    title:"About",
    link:"/#about",
},
{
    title:"Contact",
    link:"/#contact",
},
{
    title:"Blog",
    link:"/#blog",
},


]

const Footer = () => {
  return (
    <div style={FooterImg} className='text-white mb-6'>
        <div className='container'>
            <div className='grid md:grid-cols-3 pb-44 pt-5'>
                <div
                data-aos="zoom-in"
                className='py-15 px-4'>
                    <h1 className='sm:text-3xl text-xl font-bold sm:text-left text-justify mb-1 flex items-center gap-3'>
                        <img src={logo} alt="" className='w-20' />
                        Shoppy</h1>
                    <p>"High quality, perfect fits, and styles that sell out fast. Grab yours before it's gone!" Look good. Feel great. Shop Shoppy </p>
                </div>
                <div className='grid grid-cols-2 sm:grid-cols-3 col-span-2 md:pl-10'>
                    <div>
                    <div className='py-8 px-4'> 
                        <h1 className='ssm:text-3xl text-xl font-bold sm:text-left text-justify mb-3'>Importants</h1>
                        <ul className='flex flex-col gap-3'>
{
    FooterLink.map((link)=>(
        <li className='cursor-pointer hover:text-amber-500 hover:translate-x-1 duration-300 text-gray-200 key={link.title}'>
            <span>{link.title}</span>
        </li>
    ))
}
                        </ul>
                    </div>
</div>
<div>
    <div className="flex items-center gap-3 mt-6">
        <a href="#">
            <FaInstagram className='text-3xl'/>
        </a>
         <a href="#">
            <FaFacebook className='text-3xl'/>
        </a>
         <a href="#">
            <FaPinterest className='text-3xl'/>
        </a>
    </div>
    <div className='mt-6'>
<div className='flex items-center gap-3'>
<FaLocationArrow/>
<p>Chennai, Tamil Nadu</p>
</div>
<div className='flex items-center gap-3'>
<FaMobile/>
<p>+91 1234567890</p>
</div>


    </div>
</div>


                </div>
            </div>
        </div>
    </div>
  )
}

export default Footer