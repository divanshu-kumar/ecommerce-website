import React from 'react'
import Products from './Products';
import Shirt from '../assets/Shirt.png';
import Blackshirt from '../assets/Blackshirt.png';
import WomenShirt from '../assets/WomenShirt.png';
import { FaStar } from "react-icons/fa";

const ProductsData = [
    {
        id: 1,
        img: Shirt,
        title: "Casual Wear",
        description: "Perfect for everyday wear, our casual shirts combine comfort with style. Made from..."
    },
    {
        id: 2,
        img: Blackshirt,
        title: "Printed Shirt",
        description: "Stand out with our trendy printed shirts. Featuring unique designs, these shirts add..."
    },
    {
        id: 3,
        img: WomenShirt,
        title: "Women's Shirt",
        description: "Our women's shirts offer a perfect blend of elegance and comfort. Ideal for both casua...l"
    },
];

const TopProducts = () => {
  return (
    <div>
        <div className='w-[88%] m-auto'>
            {/* Header dection */}
            <div className='text-left mb-24'>
                <p data-aos="fade-up" className='text-sm text-primary'>Top Selling Products for you</p>
                <h1 data-aos="fade-up" className='text-3xl font-bold'>Best Products</h1>
                <p data-aos="fade-up" className='text-xs text-gray-400'>Discover our top-rated products that customers love. Quality and style guaranteed.</p>
            </div>
            {/* Body section */}
            <div className='grid grid-cols-1 sm:grid-cols-2
                md:grid-cols-3 place-items-center gap-20'>
                {ProductsData.map((data) => (
                    <div data-aos="zoom-in" className='rounded-2xl bg-white hover:bg-black/80 
                    hover:text-white relative shadow-xl duration-300 group
                    max-w-[300px]'>
                        {/* img section */}
                        <div className='h-[100px]'>
                            <img src={data.img} alt="" 
                            className='max-w-[140px] block mx-auto
                            transform -translate-y-20 group-hover:scale-105
                            duration-300 drop-shadow-md'
                            />
                        </div>
                        {/* details section */}
                        <div className='p-4 text-center'>
                            {/* star rating */}
                            <div className='w-full flex items-center justify-center gap-1'>
                                <FaStar className='text-yellow-500'/>
                                <FaStar className='text-yellow-500'/>
                                <FaStar className='text-yellow-500'/>
                                <FaStar className='text-yellow-500'/>
                            </div>
                            <h1 className='text-xl font-bold'>{data.title}</h1>
                            <p className='text-gray-500 group-hover:text-white
                            duration-300 text-sm line-clamp-2'>{data.description}</p>
                            <button className='bg-primary hover:scale-105 duration-300
                            text-white py-1 px-4 rounded-full mt-4 group-hover:bg-white
                            group-hover:text-primary' 
                            // onClick={handleOrderPopup}
                            >Order Now</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </div>
  )
}

export default TopProducts;