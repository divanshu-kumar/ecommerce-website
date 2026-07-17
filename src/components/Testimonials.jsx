import React from 'react'
import Victor from '../assets/Victor.jpg';
import Satya from '../assets/Satya.jpg';
import Virat from '../assets/Virat.jpg';
import Sachin from '../assets/Sachin.jpg';
import Slider from 'react-slick';

const TestimonialData = [
    {
        id: 1,
        name: 'Victor',
        text: "The quality of the products is outstanding! I have been a regular customer and I've never been disappointed. Highly recommend!",
        img: "victor",
    },
    {
        id: 2,
        name: 'Satya Nadella',
        text: "Excellent service and fantastic clothing. The variety and style options are amazing. I'll definitely keep coming back for more!",
        img: "satya",
    },
    {
        id: 3,
        name: 'Virat Kohli',
        text: "Great shopping experience! The website is easy to navigate and the products are exactly as described. Fast shipping too!",
        img: "virat",
    },
    {
        id: 4,
        name: 'Sachin Tendulkar',
        text: "I am thoroughly impressed with the customer service and the quality of the clothes. They have a customer for life in me.",
        img: "sachin",
    },
];

const Testimonials = () => {
  return (
    <div className='py-10 mb-10'>
        <div className='w-[88%] m-auto'>
            {/* Header dection */}
            <div className='text-center mb-10 max-w-[600]'>
               <p data-aos="fade-up" className='text-sm text-primary'>What our customers are saying</p>
               <h1 data-aos="fade-up" className='text-3xl font-bold'>Reviews</h1>
               <p data-aos="fade-up" className='text-xs text-gray-400'>Hear from our satisfied customers about their shopping experiences.</p>
            </div>
            {/* Testimonial List */}
            <div data-aos = 'zoom-in'>
                {/* <Slider { ...settings}> */}
                {
                TestimonialData.map((data) => (
                    <div className='my-6'>
                        <div key={data.id} className='flex flex-col gap-4 shadow-lg
                        py-8 px-6 mx-4 rounded-xl bg-primary/20 relative'>
                            <div className='mb-4'>
                                <img src={data.img} alt="" 
                                    className='rounded-full w-20 h-20'                                
                                />
                            </div>
                            <div className='flex flex-col items-center gap-4'>
                                <div className='space-y-3'>
                                    <p className='text-xs text-gray-500'>{data.text}</p>
                                    <h1 className='text-xl font-bold text-black/80 '>{data.name}</h1>
                                </div> 
                            </div>
                            <p className='text-black/20 text-9xl font-serif
                            absolute top-0 right-0'>,,</p>
                        </div>
                    </div>
                ))}
                {/* </Slider> */}
            </div>
        </div>
    </div>
  )
}

export default Testimonials