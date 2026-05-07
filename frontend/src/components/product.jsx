// import React, { useEffect, useState } from "react";
// import { useParams } from "react-router-dom";
// import axios from "axios";

// import filter from "../assets/filtericon.png";
// import ki from "../assets/ki.svg";
// import box from "../assets/box.svg";
// import online from "../assets/online.svg";

// const ProductDetail = () => {
//   const { productid } = useParams();
//   const [product, setProduct] = useState(null);
//   const [quantity, setQuantity] = useState(1);

  
// const addToCart = async () => {
//   try {
//     await axios.post("http://localhost:3000/addtocart", {
//       productId: product._id,
//       name: product.name,
//       weight: product.weight,
//       price: product.price,
//       quantity,
//       image: product.image,
//     });
//     alert("Product added to cart");
//  setQuantity(1);
    
//   } catch (err) {
//     console.error("Add to cart error:", err);
//   }
// };



// // const addToCart =async()=>{
// //   try {
// //     await axios.post("http://localhost:3000/addtocart")
// //   } catch (error) {
    
// //   }

// // }


//   const fetchProduct = async () => {
//     try {
//       const res = await axios.get(
//         `http://localhost:3000/getproductdetail/${productid}`
//       );
//       setProduct(res.data.product);
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   useEffect(() => {
//     fetchProduct();
//   }, [productid]);

//   const increaseQty = () => setQuantity((prev) => prev + 1);
//   const decreaseQty = () => setQuantity((prev) => (prev > 1 ? prev - 1 : 1));

//   if (!product) {
//     return <div className="text-center mt-20">Loading...</div>;
//   }

//   return (
//     <div className="w-full bg-gray-200 mt-10 xl:flex justify-between pb-20">
//       <div className="lg:flex">
//         <div>
//           <h1 className="w-80 sm:w-120 sm:pt-5 mt-5 pl-4 sm:pl-10 sm:mt-10 md:text-xl md:w-full lg:w-120">
//             Home ULTRA FRESH VEGETABLES {product.name}
//           </h1>

//           <img
//             src={product.image}
//             alt={product.name}
//             className="mt-5 w-105 ml-5 sm:w-130 md:w-150 md:ml-20 lg:w-100 lg:ml-5"
//           />
//         </div>

//         <div className="mt-20 ml-3 lg:mt-30 lg:w-full">
//           <h1 className="text-blue-600 md:ml-10 md:text-xl md:font-bold">
//             {product.brand}
//           </h1>
//           <div className="flex justify-between lg:w-130">
//             <h1 className="text-4xl font-bold mt-2 w-90 sm:w-full md:ml-10">
//               {product.name}
//             </h1>
//             <img src={filter} alt="" className="w-7 h-7 mr-5 mt-5 sm:mr-15" />
//           </div>
//           <h1 className="mt-3 text-xl text-gray-500 md:ml-10">
//             {product.weight}
//           </h1>

//           <div className="gap-13 pt-10">
//             {/* Quantity Buttons */}
//             <div className="flex gap-6 justify-center sm:gap-12">
//               <button
//                 onClick={decreaseQty}
//                 className="w-11 h-11 rounded bg-blue-400 flex justify-center items-center text-white text-2xl hover:bg-blue-600"
//               >
//                 -
//               </button>

//               <div className="w-16 sm:w-20 h-11 lg:w-16 rounded bg-blue-100 border flex justify-center items-center text-xl">
//                 {quantity}
//               </div>

//               <button
//                 onClick={increaseQty}
//                 className="w-11 h-11 rounded bg-blue-400 flex justify-center items-center text-white text-2xl hover:bg-blue-600"
//               >
//                 +
//               </button>
//             </div>

//             {/* Add to Cart */}
//             <div className="flex justify-center items-center mt-10 h-12 bg-blue-400 px-6 rounded text-white gap-10">
//               <h1>Rs.{product.price * quantity}</h1>
//               <h1 className="font-bold text-xl" onClick={addToCart}>Add To Cart</h1>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Right side section */}
//       <div className="w-100 sm:w-120 bg-white h-full mt-25 mr-5 pb-5 rounded ml-10 md:ml-20">
//         <div className="flex pt-10">
//           <img src={ki} className="w-15 h-10 mt-2" alt="" />
//           <div>
//             <h1 className="text-xl font-bold">Cash On Delivery</h1>
//             <h1>Pay once you get the order</h1>
//           </div>
//         </div>
//         <hr className="mt-5 mx-5" />
//         <div className="flex pt-5">
//           <img src={box} className="w-15 h-10 mt-2" alt="" />
//           <div>
//             <h1 className="text-xl font-bold">Delivery ETA</h1>
//             <h1>Our ETA is 3 hour(s)</h1>
//           </div>
//         </div>
//         <hr className="mt-5 mx-5" />
//         <div className="flex pt-5">
//           <img src={online} className="w-15 h-10 mt-2" alt="" />
//           <div>
//             <h1 className="text-xl font-bold">Customer Support</h1>
//             <h1>Contact us by email or phone</h1>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ProductDetail;


import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

import filter from "../assets/filtericon.png";
import ki from "../assets/ki.svg";
import box from "../assets/box.svg";
import online from "../assets/online.svg";

const ProductDetail = () => {
  const { productid } = useParams();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);

  const token = localStorage.getItem("token"); // get token for authentication

  const addToCart = async () => {
    if (!token) {
      alert("Please login first to add products to cart");
      return;
    }

    try {
      await axios.post(
        "http://localhost:3000/addtocart",
        {
          productId: product._id,
          name: product.name,
          weight: product.weight,
          price: product.price,
          quantity,
          image: product.image, // send existing image (backend uploads to Cloudinary)
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      alert("Product added to cart");
      setQuantity(1);
    } catch (err) {
      console.error("Add to cart error:", err.response?.data || err.message);
      alert("Failed to add product to cart");
    }
  };

  const fetchProduct = async () => {
    try {
      const res = await axios.get(
        `http://localhost:3000/getproductdetail/${productid}`
      );
      setProduct(res.data.product);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchProduct();
  }, [productid]);

  const increaseQty = () => setQuantity((prev) => prev + 1);
  const decreaseQty = () => setQuantity((prev) => (prev > 1 ? prev - 1 : 1));

  if (!product) {
    return <div className="text-center mt-20">Loading...</div>;
  }

  return (
    <div className="w-full bg-gray-200 mt-10 xl:flex justify-between pb-20">
      <div className="lg:flex">
        <div>
          <h1 className="w-80 sm:w-120 sm:pt-5 mt-5 pl-4 sm:pl-10 sm:mt-10 md:text-xl md:w-full lg:w-120">
            Home ULTRA FRESH VEGETABLES {product.name}
          </h1>

          <img
            src={product.image}
            alt={product.name}
            className="mt-5 w-105 ml-5 sm:w-130 md:w-150 md:ml-20 lg:w-100 lg:ml-5"
          />
        </div>

        <div className="mt-20 ml-3 lg:mt-30 lg:w-full">
          <h1 className="text-blue-600 md:ml-10 md:text-xl md:font-bold">
            {product.brand}
          </h1>
          <div className="flex justify-between lg:w-130">
            <h1 className="text-4xl font-bold mt-2 w-90 sm:w-full md:ml-10">
              {product.name}
            </h1>
            <img src={filter} alt="" className="w-7 h-7 mr-5 mt-5 sm:mr-15" />
          </div>
          <h1 className="mt-3 text-xl text-gray-500 md:ml-10">
            {product.weight}
          </h1>

          <div className="gap-13 pt-10">
            {/* Quantity Buttons */}
            <div className="flex gap-6 justify-center sm:gap-12">
              <button
                onClick={decreaseQty}
                className="w-11 h-11 rounded bg-blue-400 flex justify-center items-center text-white text-2xl hover:bg-blue-600"
              >
                -
              </button>

              <div className="w-16 sm:w-20 h-11 lg:w-16 rounded bg-blue-100 border flex justify-center items-center text-xl">
                {quantity}
              </div>

              <button
                onClick={increaseQty}
                className="w-11 h-11 rounded bg-blue-400 flex justify-center items-center text-white text-2xl hover:bg-blue-600"
              >
                +
              </button>
            </div>

            {/* Add to Cart */}
            <button
              onClick={addToCart}
              className="flex justify-center items-center mt-10 h-12 bg-blue-400 px-6 rounded text-white gap-10 hover:bg-blue-600"
            >
              <h1>Rs.{product.price * quantity}</h1>
              <h1 className="font-bold text-xl">Add To Cart</h1>
            </button>
          </div>
        </div>
      </div>

      {/* Right side section */}
      <div className="w-100 sm:w-120 bg-white h-full mt-25 mr-5 pb-5 rounded ml-10 md:ml-20">
        <div className="flex pt-10">
          <img src={ki} className="w-15 h-10 mt-2" alt="" />
          <div>
            <h1 className="text-xl font-bold">Cash On Delivery</h1>
            <h1>Pay once you get the order</h1>
          </div>
        </div>
        <hr className="mt-5 mx-5" />
        <div className="flex pt-5">
          <img src={box} className="w-15 h-10 mt-2" alt="" />
          <div>
            <h1 className="text-xl font-bold">Delivery ETA</h1>
            <h1>Our ETA is 3 hour(s)</h1>
          </div>
        </div>
        <hr className="mt-5 mx-5" />
        <div className="flex pt-5">
          <img src={online} className="w-15 h-10 mt-2" alt="" />
          <div>
            <h1 className="text-xl font-bold">Customer Support</h1>
            <h1>Contact us by email or phone</h1>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
