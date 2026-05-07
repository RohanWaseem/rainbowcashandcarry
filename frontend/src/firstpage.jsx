import React, { useState } from "react";
import Anouncement from "./components/Anouncement";
import Navbar from "./components/Navbar";
import Banner from "./components/Banner";
import Shopbycategory from "./components/Shopbycategory";
import Ultrafresh from "./components/Ultrafresh";
import Whattsapp from "./components/whattsapp";
import Footer from "./components/Footer"


const Firstpage = () => {
  const [search , setSearch] = useState("")
  return (
         <>
         <div className="sticky top-0 h-0 z-100">
         <Anouncement />
      <Navbar/></div>
   

      <Banner  />
         <Whattsapp/>
      <Shopbycategory />
      <Ultrafresh  />
      <Footer />
    </>
      
  )
}

export default Firstpage