import React, { useEffect, useState } from "react";
import axios from "axios";
import emptyCart from "./assets/cart-empty.svg";
import bin from "./assets/bin.png";
import { Link } from "react-router-dom";

const Cart = () => {
  const [cartItems, setCartItems] = useState([]);
  const token = localStorage.getItem("token");
  const userId = localStorage.getItem("userId");
  console.log("userId from localStorage in Cart:", userId);

  const fetchCartItems = async () => {
    try {
      const res = await axios.get("http://localhost:3000/cartitems", {
        headers: { Authorization: `Bearer ${token}` },
      });
       console.log("Cart items fetched:", res.data);
      setCartItems(res.data);
    } catch (err) {
      console.error("Error fetching cart items:", err);
    }
  };

  useEffect(() => {
    fetchCartItems();
  }, []);

  const increaseQty = async (itemId, quantity) => {
    try {
      await axios.patch(
        `http://localhost:3000/cartitems/${itemId}`,
        { quantity: quantity + 1 },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchCartItems();
    } catch (err) {
      console.error(err);
    }
  };

  const decreaseQty = async (itemId, quantity) => {
    if (quantity <= 1) return;
    try {
      await axios.patch(
        `http://localhost:3000/cartitems/${itemId}`,
        { quantity: quantity - 1 },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchCartItems();
    } catch (err) {
      console.error(err);
    }
  };

  const removeItem = async (itemId) => {
    try {
      await axios.delete(`http://localhost:3000/cartitems/${itemId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchCartItems();
    } catch (err) {
      console.error(err);
    }
  };

  const totalPrice = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);

  return (
    <div className="h-screen">
      <div className="flex justify-between">
        <div></div>

        <div className="w-full md:w-1/2 xl:w-120 bg-white rounded-2xl xl:pt-62 z-200 h-full pb-100">
          <h1 className="h-9 font-medium bg-green-300 pl-5 pt-1 rounded-t-2xl text-xl fixed w-full">
            Your Cart
          </h1>

          {cartItems.length === 0 ? (
            <div className="flex justify-center items-center flex-col mt-20">
              <img src={emptyCart} className="w-40 mb-3" alt="empty cart" />
              <h1 className="text-gray-600 text-lg">Your cart is empty</h1>
            </div>
          ) : (
            <div className="pt-12 px-5 pb-5">
              {cartItems.map((item) => (
                <div key={item._id}>
                  <div className="flex items-center gap-3">
                    <img src={item.image} alt={item.name} className="w-20" />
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
                    <div className="flex gap-2">
                      <button
                        className="w-9 h-9 flex items-center justify-center text-3xl pb-1 bg-green-600 rounded text-white"
                        onClick={() => increaseQty(item._id, item.quantity)}
                      >
                        +
                      </button>
                      <div className="w-12 h-9 flex items-center justify-center text-2xl pb-1 bg-green-600 rounded text-white">
                        {item.quantity}
                      </div>
                      <button
                        className="w-9 h-9 flex items-center justify-center text-3xl pb-1 bg-green-600 rounded text-white"
                        disabled={item.quantity === 1}
                        onClick={() => decreaseQty(item._id, item.quantity)}
                      >
                        -
                      </button>
                    </div>
                    <button onClick={() => removeItem(item._id)}>
                      <img src={bin} className="w-5 mr-5" alt="Delete" />
                    </button>
                  </div>
                  <hr className="mt-5 mr-5" />
                </div>
              ))}

              <div className="text-right pr-5 text-lg font-bold mt-5">
                Total: Rs. {totalPrice}
              </div>

              <div className="flex justify-center h-10 mt-12">
                <Link to={`/checkout/${userId}`}>
                  <button className="text-xl font-bold bg-blue-300 w-100">Check out</button>
                  
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Cart;
