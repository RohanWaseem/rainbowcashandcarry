import React, { useRef, useState ,useEffect } from "react";

import { Swiper, SwiperSlide } from "swiper/react";


import "swiper/css";

import "swiper/css/navigation";

import { Pagination, Navigation } from "swiper/modules";
import axios from "axios"

export default function Banner () {
  const [swiperRef, setSwiperRef] = useState(null);
  const [fix , setFix] = useState([])


  const gig =async()=>{
 await  axios.get("http://localhost:3000/getbanner")
   .then((res)=>setFix(res.data.banners))
   .catch((err)=>console.error(err))
  }

  useEffect(()=>{
 gig()
},[])
  return (
    <>
      <Swiper
        onSwiper={setSwiperRef}
        slidesPerView={1}
        centeredSlides={true}
        spaceBetween={30}
        initialSlide={0}
        observeParents={true}
        observer={true}
        loop={true}
        navigation={true}
        modules={[Pagination, Navigation]}
        className="mt-35 mb-3"
        breakpoints={{
          768: { slidesPerView: 1.2 },
          1024: { slidesPerView: 1.2 },
          1280: { slidesPerView: 1.2 },
          1536: { slidesPerView: 1.2 },
        }}
        
      >
        {fix.length === 0 ? (
          <div>Banner is not found</div>
        ) : (
          fix.map((f,index)=>(
  <SwiperSlide key={index}>
            <img
              className="lg:rounded-4xl md:rounded-3xl "
              src={f.file}
              alt=""
            />
          </SwiperSlide>
        
          ))
        
        )}
      </Swiper>
    </>
  );
}
