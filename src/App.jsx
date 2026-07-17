import React from 'react'
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Products from './components/Products';
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import TopProducts from './components/TopProducts';
import Banner from './components/Banner';
import Suscribe from './components/Suscribe';
import Testimonials from './components/Testimonials';


const App = () => {
  useEffect(() => {
    AOS.init({
      offset: 100,
      duration: 800,
      easing: "ease-in-sine",
      delay: 100
    });
  }, []);
  return (
    <>
    <Navbar />
    {/* <Hero /> */}
    <Products />
    <TopProducts />
    <Banner />
    <Suscribe />
    <Testimonials />
    </>
  )
}

export default App;
