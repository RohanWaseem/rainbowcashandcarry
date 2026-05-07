import React, { useRef, useState } from "react";

import { Swiper, SwiperSlide } from "swiper/react";


import axios from "axios"


// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";

import { Pagination } from "swiper/modules";
import { useEffect } from "react";
import { Link } from "react-router-dom";



const Shopbycategory = () => {

  const [getitem , setGetitem] = useState([])

  const getcategorydata =async()=>{
   await axios.get("http://localhost:3000/getcategory")
   .then((res)=>setGetitem(res.data.categories))
   .catch((err)=>console.error(err))
  }

  useEffect(()=>{
    getcategorydata()
  },[])


  return (
    <div>
      <div className="bg-gray-100 h-20 flex  justify-center items-center sm:h-22  lg:h-25">
        <hr className=" w-full mr-3 text-gray-500 " />
        <h1 className="text-2xl font-extrabold text-gray-800 lg:text-2xl ">
          <pre>Shop by Category</pre>
        </h1>
        <hr className="w-full ml-3 text-gray-500" />
      </div>

      <div>
        <Swiper
          slidesPerView={4}
          spaceBetween={0}
          pagination={{
            clickable: true,
          }}
          modules={[Pagination]}
          className=" mt-1 mb-5"
          breakpoints={{
            640:{slidesPerView:5},
            768:{slidesPerView:6},
            1024:{slidesPerView:7},
            1280:{slidesPerView:8},
            1536:{slidesPerView:9}

          }}
        >
        

            {getitem.length === 0 ? (<div>category item not found please fill the category item</div>):(

              getitem.map((hen, index)=>(          <SwiperSlide   className="bg-gray- ml-5  hover:border-8  pb-5 rounded-2xl border-blue-400   h-50 w-50  " key={index}  >
<Link to={`/category/${hen.name}`}>
                   <img src={hen.image} alt="" className="flex justify-center  items-center h-50 w-50 " />
            <h1 className="flex justify-center">{hen.name}</h1></Link>
          </SwiperSlide>


              ))
            ) }
            
         
      
          
          
        </Swiper>
      </div>
    </div>
  );
};

export default Shopbycategory;
