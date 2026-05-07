import React, { useRef, useState, useEffect } from "react";
import { Navigation, Pagination } from "swiper/modules";
import axios from "axios";

import "swiper/css/pagination";
import "swiper/css";

import { Swiper, SwiperSlide } from "swiper/react";


import addtocart from "../assets/addtocart.png";
import { Link } from "react-router-dom";

const Ultrafresh = () => {
  const [banner, setBanner] = useState([]);
  const [itemdetail, setItemdetail] = useState([]);

  const fig = async () => {
    await axios
      .get("http://localhost:3000/getmainbanner", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      })

      .then((res) => setBanner(res.data.categories))
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    fig();
  }, []);

  const rim = async () => {
    await axios
      .get("http://localhost:3000/getproductdetail")
      .then((res) => setItemdetail(res.data.productinformation))
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    rim();
  }, []);

  return (
    <div>
      {banner.length === 0 ? (
        <div>Banner not found</div>
      ) : (
        banner.map((net, index) => (
          <div className="mb-5">
            <div className="bg-gray- pb-3">
              <div
                className="bg-gray-100 h-20 flex  justify-center items-center sm:h-22  lg:h-25"
                key={index}
              >
                <hr className=" w-full mr-3 text-gray-500 " />
                <h1 className="text-2xl font-black font-sans text-gray-800 lg:text-2xl ">
                  <pre>{net.name}</pre>
                </h1>
                <hr className="w-full ml-3 text-gray-500" />
              </div>
              <Swiper>
                <SwiperSlide>
                  <img className="rounded-2xl w-full" src={net.image} alt="" />
                </SwiperSlide>
              </Swiper>
            </div>

            <div>
              <Swiper
                slidesPerView={3}
                spaceBetween={0}
                pagination={{ clickable: true }}
                navigation={true}
                modules={[Pagination, Navigation]}
                className=" mt-1"
                breakpoints={{
                  640: { slidesPerView: 2 },
                  768: { slidesPerView: 3 },
                  1024: { slidesPerView: 4 },
                  1280: { slidesPerView: 5 },
                  1536: { slidesPerView: 6 },
                }}
              >

               
              {itemdetail.filter(item => item.category === net.name).length === 0 ? (
  <div className="p-5 text-red-500">No products found for {net.name}</div>
) : (
  itemdetail
    .filter((item) => item.category === net.name)
    .map((ink, index) => (

    
      <SwiperSlide
        className="ml-5 hover:border-8 pb-5 rounded-2xl border-blue-400"
        key={index}
      >
          <Link to={`/productdetail/${ink._id}`}>
        <img
          src={ink.image}
          alt=""
          className="flex justify-center w-60 h-40"
        />
        <h1 className="flex justify-center">{ink.name}</h1>

        <h1 className="text-gray-400 pl-1 pt-1">{ink.weight}</h1>
        <div className="flex justify-between">
          <h3 className="pt-4 pl-1">Rs.{ink.price}</h3>
          <div className="bg-blue-300 mr-8 rounded">
            <img src={addtocart} className="w-10" alt="" />
          </div>
        </div></Link>
      </SwiperSlide>
    ))
)}

              </Swiper>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default Ultrafresh;
