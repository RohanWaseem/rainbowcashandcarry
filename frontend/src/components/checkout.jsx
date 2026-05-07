import React, { useEffect, useState } from "react";
import axios from "axios";
import emptyCart from "../assets/cart-empty.svg";
import bin from "../assets/bin.png";
// import { Link } from "react-router-dom";
import cash from "../assets/cash.png"
import Cross from "../assets/Cross.png"
    import { useParams } from "react-router-dom";



const checkout = () => {
    const [cartItems, setCartItems] = useState([]);
    const [name, setName] = useState("")
    const [email , setEmail] = useState("")
    const [number , setNumber]  = useState("")
    const [address , setAddress] = useState("")
    const [deliverytime , setDeliverytime] = useState("")
    const [instruction , setInstruction] = useState("")
    const [items , setItems] = useState("")
    const [quantity , setQuantity] =  useState("")
    const [addresspage , setAddresspage] = useState(false)
    const [galiaddress , setGaliaddress] =  useState("")
    const [region , setRegion] = useState("")
    const [fetchsignupdata , setFetchsignupdata] = useState([])

  // Fetch cart items from backend


  const token = localStorage.getItem("token");



 

  


  // Calculate total
  const totalPrice = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);

  const handlepageadress =()=>{
    setAddresspage(true)
  }



const fetchCartItems = async () => {
  try {
    const res = await axios.get("http://localhost:3000/cartitems", {
      headers: { Authorization: `Bearer ${token}` },
    });
    setCartItems(res.data);
  } catch (err) {
    console.error("Error fetching cart items:", err);
  }
};

const getsignupdata = async () => {
  try {
    const res = await axios.get("http://localhost:3000/getsignupdataa", {
      headers: { Authorization: `Bearer ${token}` },
    });
     console.log("Signup API response:", res.data);
    setFetchsignupdata(res.data.signupdata || []);
  } catch (err) {
    console.error(err);
  }
};

useEffect(() => {
  fetchCartItems();
  getsignupdata();
}, []);

useEffect(() => {
  if (fetchsignupdata && Object.keys(fetchsignupdata).length > 0) {
    setName(fetchsignupdata.name || "");
    setEmail(fetchsignupdata.email || "");
  }
}, [fetchsignupdata]);


  const handlePlaceOrder = async () => {
  try {
    const res = await axios.post("http://localhost:3000/order", {
      name, email, number, address: `${galiaddress}, ${region}`,
      deliverytime, instruction,
      items: cartItems,
      quantity: cartItems.map(item => item.quantity)
    }, {
      headers: { Authorization: `Bearer ${token}` }
    });
    alert("Order placed successfully!");
  } catch (err) {
    console.error(err);
    alert("Error placing order");
  }
};


  return (
    <div className='flex bg-gray-200 pb-10'>
      <div>



        {/* <div className='pl-10 pt-10 '>
<div className='w-210  bg-white h-70 rounded-3xl'>
  <h1 className='text-2xl p-2'>Your delivery Addresses</h1>
  
  <h1 className='flex justify-center items-center pt-20 text-xl'>You don't have a saved address </h1>

 
  <h1 className='flex justify-center items-center text-xl pt-1 text-blue-400'>
    + Add new Address
  </h1>
</div>

      </div> */}


  <div className='pl-10 pt-10 '>
<div className='w-210  bg-white h-70 rounded-3xl'>


<div className="pt-5" >
  <label htmlFor="" className="text-xl ml-5">Full Name :</label>
  <input type="text" className="border ml-5 w-60 pl-2" placeholder="enter name " value={name} onChange={(e)=>setName(e.target.value)} />
   <label htmlFor="" className="text-xl  ml-5">Email Address :</label>
  <input type="email" className="border ml-4 w-60 pl-2" placeholder="enter email" value={email} onChange={(e)=>setEmail(e.target.value)} />

 

</div >
  

<div className="mt-5">
    <label htmlFor="" className="text-xl ml-5">Mobile Number :</label>
  <input type="number" className="border ml-5 pl-2" placeholder="enter phone number" value={number} onChange={(e)=>setNumber(e.target.value)} />
</div>
<div>
  <h1 className="text-xl pt-20 ml-5">Your Address</h1>
  <div className="mt-5 ml-10">
  <button className="bg-blue-300 w-60 h-10 text-xl rounded-2xl " onClick={handlepageadress}>Add/Change Address</button></div>
</div>
</div>

      </div>


{addresspage && (
  <div className="ml-100 relative bottom-100">
    <div className="w-140 pb-5 rounded-3xl border-5 border-blue-300  bg-white  ">
      <div className="flex justify-between">
        <div>

        </div>
        <div className="bg-gray-200 mr-2 mt-3" onClick={()=>setAddresspage(false)}><img src={Cross} alt="" className="w-8 h-8 rounded-2xl" /></div>
      </div>
      
      <h1 className="p-3">Add new address</h1>

      <h1 className="ml-3 mt-4">Address (with post code if applicable)</h1>
      <div className="mt-3 ml-3">
      <input type="text" className="border mt-1 w-120 h-8" placeholder="Enter your complete street address" value={galiaddress} onChange={(e)=>setGaliaddress(e.target.value)} />
</div>
      <h1 className="ml-3 mt-4">Region</h1>
      <div className="ml-3">
      <input type="text"  className="mt-1 flex justify-between border w-120 h-8  " value={region} onChange={(e)=>setRegion(e.target.value)}/>
</div>
      <p className="mt-5 ml-2">To change your area/region, please do it from top header location button.</p>

      <div className="bg-gray-200 h-60 mt-5 w-130 ml-4">

      </div>
      <div className="flex justify-center  bg-blue-400 mt-5 h-10 text-xl items-center text-white">
      <button  className="flex justify-center ">Save Address</button>
      </div>
    </div>
  </div>
)}


<div className='bg-blue-300 w-210 mt-10 ml-10 pt-2 pb-5 pl-5 rounded-3xl'>
  <label htmlFor="" className='text-xl ' >Choose Delivery Time</label><br />
  <input type="time"placeholder='ASAP by default, or Click to select time' className='border w-190 h-9 rounded' value={deliverytime} onChange={(e)=>setDeliverytime(e.target.value)} /><br /><br />

  <label htmlFor="" className='text-xl'> Special instructions</label><br />
  <textarea name="" value={instruction} onChange={(e)=>setInstruction(e.target.value)} id="" placeholder='Add any comment, e.g. about allergies, or delivery instructions here ' className='w-190 h-20 pt-2 pl-2 rounded
  border'></textarea>
</div>



<div className='mt-10 ml-10 bg-white w-210  pb-5 pt-5 rounded-3xl'>
<h1 className='text-xl ml-2'>Select Payment Method</h1>
<div className='flex gap-3 mt-5 pt-2 border-3 border-blue-400  w-60 rounded-2xl ml-10'>
  <img src={cash} alt="" className='w-8 h-8 flex justify-center ml-10' />
  <h1>Cash On Delivery</h1>
</div>
</div>




      </div>



      <div>
         
         <div className="h-screen  ">
    <div className="flex justify-between  ">
      <div></div>

      <div className="w-full md:w-1/2 xl:w-120 bg-white rounded-2xl ml-30 mt-10  h-full  ">
        <h1 className="h-9 font-medium bg-green-300 pl-5 pt-1 rounded-t-2xl text-xl  w-full">
          Your Cart
        </h1>

        {/* Empty cart */}
        {cartItems.length === 0 ? (
          <div className="flex justify-center items-center  flex-col  ">
            <img src={emptyCart} className="w-40 mb-3" alt="empty cart" />
            <h1 className="text-gray-600 text-lg">Your cart is empty</h1>
          </div>
        ) : (
          <div className="pt-12 px-5 pb-5">
            {cartItems.map((item) => (
              <div key={item._id}>
                <div className="flex items-center gap-3">
                  <img
                    src={item.image?.url || item.image}
                    alt={item.name}
                    className="w-20"
                  />
                  <div>
                    <h1 className="font-bold">{item.name}</h1>
                    <p>{item.weight}</p>
                  </div>
                </div>

                <div className="flex justify-between pt-1">
                  <div></div>
                  <div className="pr-5 text-xl font-medium">
                    Rs. {item.price * item.quantity}
                  </div>
                </div>

                <div className="flex justify-between items-center pt-3">
                 
                  
                    <div className="w-12 h-9 flex items-center justify-center text-2xl pb-1 bg-green-600 rounded text-white ml-20">
                      {item.quantity}
                    </div>
                 
                  
              
             
                </div>
                <hr className="mt-5 mr-5" />
              </div>
            ))}

            {/* Total price */}
            <div className="text-right pr-5 text-lg font-bold mt-5">
              Total: Rs. {totalPrice}
            </div>

<div className="flex justify-center pt-5">
<button className="w-100 rounded h-10 flex justify-center items-center text-xl text-white bg-blue-400" onClick={handlePlaceOrder}>
  Place Order
</button></div>
            
          </div>
        )}
      </div>
    </div>

   

    </div>
        
      </div>
    </div>
  )
}

export default checkout
