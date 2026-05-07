import React from "react";
import logo from "../assets/logo.png";
import facebook from "../assets/facebook.png";
import instagram from "../assets/instagram.png";
import tiktok from "../assets/tiktok.png";
import linkedin from "../assets/linkedin.png";
import playstore from "../assets/playstoreicon.svg";
import homeicon from "../assets/homeicon.png"

const Footer = () => {
  return (
    <div>
      <footer
        className="hidden 
 lg:block w-full h-85 bg-blue-400  "
      >
        <div className="flex justify-between">
          <div className="flex">
            <div>
              <img src={logo} className="bg-white w-35 mt-15 ml-10" alt="" />
            </div>

            <div className="mt-12 ml-5">
              <h1 className="text-white font-black text-[18px]">Contact Us</h1>
              <h1 className="text-[15px] text-white font-bold mt-2">
                Whatsapp:{" "}
                <span className="text-black  font-medium">+923107779656</span>
              </h1>
              <h1 className="text-[15px] text-white font-bold">
                Email:{" "}
                <span className="text-black  font-medium">
                  online@rainbowcc.com.pk
                </span>
              </h1>
              <h1 className="text-[15px] text-white font-bold">
                Address:{" "}
                <span className="text-black  font-medium">
                  Rainbow Cash & Carry - Model Town, 30 M, Model Towm, Lahore
                </span>
              </h1>

              <h1 className="mt-8 text-white font-black text-[18px]">
                Follow Us:
              </h1>
              <div className="flex gap-3 mt-2">
                <img src={facebook} className="w-10" alt="" />
                <img src={instagram} className="w-10" alt="" />
                <img src={linkedin} className="w-10" alt="" />
                <img src={tiktok} className="w-10" alt="" />
              </div>
            </div>
          </div>

          <div className="flex gap-5">
            <div className="mt-20">
              <h1 className="text-[18px] font-black text-white ">
                Our Timings
              </h1>
              <h1 className="text-[15px] text-white font-bold mt-3">
                Monday - Sunday{" "}
                <span className="text-black ml-5 pr-10">
                  09:00 AM - 11:00 PM
                </span>
              </h1>
              <img src={playstore} className="w-40 mt-10" alt="" />
            </div>
          </div>
        </div>
      </footer>


      <footer className="bg-gray-200 w-full h-15 fixed bottom-0 z-50 flex justify-between pl-3 pr-3 sm:pl-5 sm:pr-5  md:hidden">
        
        <div className="w-20  ">
          <img src={homeicon} className="w-7 ml-6 mt-2 " alt="" />
          <p className="ml-4">Home</p>
        </div>
         <div className="w-20  ">
          <img src={homeicon} className="w-7 ml-6 mt-2 " alt="" />
          <p className="ml-4">Home</p>
        </div>
         <div className="w-20  ">
          <img src={homeicon} className="w-7 ml-6 mt-2 " alt="" />
          <p className="ml-4">Home</p>
        </div>
         <div className="w-20">
          <img src={homeicon} className="w-7 ml-6 mt-2 " alt="" />
          <p className="ml-4">Home</p>
        </div>
         <div className="w-20  ">
          <img src={homeicon} className="w-7 ml-6 mt-2 " alt="" />
          <p className="ml-4">Home</p>
        </div>


      </footer>
    </div>
  );
};

export default Footer;
