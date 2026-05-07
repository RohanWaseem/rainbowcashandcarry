import React from 'react'
import whattsappp from "../assets/whattsapp.png"

const whattsapp = () => {

     const phoneNumber = "923224730996";



      const openWhatsApp = () => {
    window.open(`https://wa.me/${phoneNumber}`, "");
  };


  return (
    <div className='fixed z-100'>
    <div className='ml-360 pt-19'>
      {/* <img src={whattsappp} alt="" className='w-15 h-15 rounded-4xl'  onClick={openWhatsApp} /> */}
    </div>
    </div>
  )
}

export default whattsapp
