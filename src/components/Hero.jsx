import React from 'react';
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Image1 from '../assets/Image1.png';
import Image2 from '../assets/Image2.png';
import Image3 from '../assets/Image3.png';

function Hero() {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    arrows: true,
  };

  return (
    <Slider {...settings}>
      <div>
        <img src={Image1} alt="Slide 1" />
      </div>

      <div>
        <img src={Image2} alt="Slide 2" />
      </div>

      <div>
        <img src={Image3} alt="Slide 3" />
      </div>
    </Slider>
  );
}

export default Hero;