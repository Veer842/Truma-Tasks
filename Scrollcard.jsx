import React from 'react'
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import Qacomp from './Qacomp';

function Scrollcard() {
    let settings = {
    dots: false,
    infinite: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    pauseOnHover: true
  };
  return (
    <div id='scrollcard'>
      
<div className="slider-container">
      <Slider {...settings}>
        <div className='slider'>
          <div className='client-sf'>
        <img src="client.jpeg" alt="image"  width='200px' height='auto'/>
        <img src="client1.jpeg" alt="image" width='200px' height='auto'/>
        <img src="client2.jpeg" alt="image" width='200px' height='auto'/>
        <img src="client3.jpeg" alt="image" width='200px' height='auto'/>
     </div>
        </div>
        <div>
           <div className='client-sf'>
        <img src="client.jpeg" alt="image"  width='200px' height='auto'/>
        <img src="client1.jpeg" alt="image" width='200px' height='auto'/>
        <img src="client2.jpeg" alt="image" width='200px' height='auto'/>
        <img src="client3.jpeg" alt="image" width='200px' height='auto'/>
     </div>
        </div>
      </Slider>
    </div>
    <Qacomp/>
    </div>

    
  )
}

export default Scrollcard
