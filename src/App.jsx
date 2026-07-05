import React from 'react'
import Navbar from './Components/Navbar/Navbar'
import Home from './Components/Home/Home'
import Products from './Components/Products/Products'
import ShopNow from "./Components/ShopNow/ShowNow"
import Banner from "./Components/Banner/Banner"
import Aos from 'aos'
import "aos/dist/aos.css"
import Subscribe from './Components/Subscribe/Subscribe'
import Review from './Components/Review/Review'
import Footer from './Components/Footer/Footer'
import Popup from './Components/Popup/Popup'
const App = () => {
  const [orderPopup, setOrderPopup] = React.useState(false);

  const handleOrderPopup = ()=>{
    setOrderPopup(!orderPopup);
  };
  React.useEffect(()=>{
    Aos.init({
      offset:100,
      duration:800,
      easing: "ease-in-sine",
      delay:100,
    });
    Aos.refresh();
  },[])
  return (
    <div>
      <Navbar handleOrderPopup={handleOrderPopup}/>
      <Home/>
      <Products/>
      <ShopNow/>
      <Banner/>
      <Subscribe />
      <Products/>
      <Review/>
      <Footer/>
      <Popup orderPopup={orderPopup} setOrderPopup={setOrderPopup}/>
      </div>
  )
}

export default App