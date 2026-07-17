import React from 'react'
import banner from '../assets/banner.jpg';

const bannerImg ={
  backgroundImage: `url(${banner})`,
  backgroundPosition: "center",
  backgroundRepeat: 'no-repeat',
  backgroundSize: 'cover',
  height: '100%',
  weight: '100%',
}

const Suscribe = () => {
  return (
    <div 
      data-aos = "zoom-in"
      className='bg-gray-100 text-white mb-20'
      style={bannerImg}
    >
      <div className='w-[88%] m-auto backdrop-blur-sm py-10'>
        <div className='space-y-6 max-w-xl mx-auto'>
          <h1 data-aos = 'fade-up' className='text-2xl !text-center sm:text-left
          sm:text-4xl font-semibold'>Get Notified About New Products</h1>
          <div className='flex gap-6'>
            <input 
              type="email"
              data-aos = 'fade-up'
              placeholder='Enter your email'
              className='w-full p-3 rounded-full bg-white text-black '
            />
            <button data-aos = 'fade-up' className='bg-gradient-to-r from-primary
              to-secondry  transition-all duration-200
            text-white py-1 px-6 rounded-full flex
              items-center gap-3 font-bold'>Suscribe</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Suscribe