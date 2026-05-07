import React from "react";
import logo from "../assets/logo.png";
import location from "../assets/location.png";
import menubutton from "../assets/menubutton.png";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Addtocart from "../addtocart";
import Cross from "../assets/cross.png";
import axios from "axios";
import Nottification from "../assets/notification.png";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const [searchbar, setSearchbar] = useState(false);

  const [loginform, setLoginform] = useState(false);
  const [registerform, setRegisterform] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState(localStorage.getItem("role") || null);
  const [cart, setCart] = useState(false);
  const [detailproduct, setDetailproduct] = useState([]);
  const [search, setSearch] = useState("");
  const [deliver, setDeliver] = useState(false);
  const [city, setCity] = useState("");
  const [area, setArea] = useState("");
  const [ddatadelivery, setDdatadelivery] = useState("");
  const [updatenotification, setUpdatenotification] = useState(false);
  const [checkdata , setCheckdata]  = useState([])

    const navigate = useNavigate();

  useEffect(() => {
    const storedRole = localStorage.getItem("role");
    setRole(storedRole);
  }, []);


const handleGetCategory = () => {
  axios
    .get("http://localhost:3000/getcategory")
    .then(res => setCheckdata(res.data.categories))
    .catch(err => console.error(err));
};

useEffect(() => {
  handleGetCategory();
}, []);


  const handleLoginform = () => {
    setLoginform(!loginform);
    setRegisterform(false);
  };

  const handleLogin = () => {
    setRegisterform(!registerform);
    setLoginform(false);
  };

  const submitregisterdata = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:3000/signupdata", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await res.json();

      if (res.ok) {
        setName("");
        setEmail("");
        setPassword("");
       


        alert("successfully submitted");

      } else {
        alert(data.message);
      }
    } catch (error) {
      console.error(error);
      alert(
        "something went wrong in data frontend to backend in register from"
      );
    }
  };

  const handlelogindata = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:3000/logindata", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      console.log("Login response user object:", data.user);

      if (res.ok) {
        localStorage.setItem("token", data.token);
        localStorage.setItem("role", data.user.role);
        // Jab login API se response aaye
       localStorage.setItem("userId", data.user.id);
       

        setRole(data.user.role);
        setEmail("");
        setPassword("");
        alert("registered successfully");
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.log(error);

      return res
        .status(500)
        .json({ success: false, message: "something went wrong " });
    }
  };

  const fig = async () => {
    await axios
      .get("http://localhost:3000/getproductdetail")
      .then((res) => setDetailproduct(res.data.productinformation))
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    fig();
  }, []);

  useEffect(() => {
    if (updatenotification) {
      const timer = setTimeout(() => {
        setUpdatenotification(false);
      }, 1000); // 10000 ms = 10 seconds

      return () => clearTimeout(timer); // cleanup
    }
  }, [updatenotification]);

  const filtered = detailproduct.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  const handlecrossbutton = () => {
    setSearchbar(false);
    setSearch("");
  };

  useEffect(() => {
    const storedData = localStorage.getItem("deliveryData");
    if (storedData) {
      setDdatadelivery(JSON.parse(storedData));
    }
  }, []);

  const handledeliverydata = (e) => {
    e.preventDefault();

    if (!city || !area) {
      alert("please fill all fields");
      return;
    }

    const data = { city, area };
    localStorage.setItem("deliveryData", JSON.stringify(data));
    console.log("data is", data)
    setDdatadelivery(data);
    setDeliver(false);
  };

  const handlecrossimage = () => {
    setDeliver(false);
    setUpdatenotification(true);
  };
 const handleChange = (e) => {
    const category = e.target.value;
    if (category) {
      navigate(`/category/${category}`);
    }
  };

  

  return (
    <div className="flex w-full  justify-between items-center  pl-5  sm:flex sm:justify-between sm:items-center bg-gray-100 h-25 ">

        <Link to="/">
          <p className="w-20  sm:w-32 sm:pt-2 xl:mb-13   ">
            <img src={logo} alt="Logo" className="w-30 h-12" />
          </p>
  </Link>
   <div className="absolute top-25 left-0">
      <select
        onChange={handleChange}
        className="w-40 h-10 text-xl border bg-blue-400"
      >
        <option value="">Categories</option>
        {checkdata.length === 0 ? (
          <option disabled>Category not found</option>
        ) : (
          checkdata.map((item, index) => (
            <option
              value={item.name}
              className="bg-white hover:bg-blue-400"
              key={index}
            >
              {item.name}
            </option>
          ))
        )}
      </select>
    </div>
      <div className="flex w-full px-4 ">
        
    

        
        <p>
          
        </p>
        <p className="w-9 pt-4 ml-3 sm:w-15 sm:mt-2 ">
          <img src={location} alt="Location" />
        </p>
        <h1
          className="text-xs pt-4 gap-y-1.5 sm:text-rose-500 sm:pt-7 md:text-green-600 lg:text-black"
          onClick={() => setDeliver(true)}
        >
          <p>Deliver to </p>
          <p>
            {ddatadelivery
              ? `${ddatadelivery.area}, ${ddatadelivery.city}`
              : "Select location"}
          </p>
        </h1>
      </div>

      {updatenotification && (
        <div className="flex gap-2 w-80 bg-gray-400 mt-45 absolute left-50 ">
          <div>
            <img src={Nottification} alt="" className="w-7 pt-2" />
          </div>
          <div className="w-70">
            <h1>
              Update your location anytime to make sure your orders are sent to
              the right address.
            </h1>
          </div>
        </div>
      )}

      {deliver && (
        <div className=" pt-120 flex justify-center items-center z-100 ">
          <div className="w-200 h-full pb-5 bg-gray-200 ">
            <div className="flex justify-between p-2">
              <h1>.</h1>
              <img
                src={Cross}
                className="w-8 h-8 bg-white  "
                alt=""
                onClick={handlecrossimage}
              />
            </div>

            <div className="flex justify-center">
              <img src={logo} alt="" className="w-60" />
            </div>
            <div className="flex justify-center">
              <h1 className="text-xl font-bold pt-2 pl-7">
                Select your type order
              </h1>
            </div>
            <div className="flex justify-center pt-2 ">
              <button className="text-xl    bg-blue-400 p-3">DELIVERY</button>
            </div>
            <div className="flex justify-center pt-3  ">
              <h1 className="text-2 xl font-bold ">
                Please select your location
              </h1>
            </div>
            <div className="flex justify-center pt-5 ">
              <h2 className="text-xl  border rounded-2xl w-60  pl-8 ">
                Use Current Location
              </h2>
            </div>
              <form action="" onSubmit={handledeliverydata}>
            <div>
              <div className="flex justify-center pt-5">
                <select
                  name=""
                  id=""
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className=" text-2xl font-bold border w-120 h-10"
                >
                  <option value="" disabled hidden>
                    Select City
                  </option>
                  <option value="lahore">Lahore</option>
                  <option value="karachi">Karachi</option>
                  <option value="islamabad">Islamabad</option>
                </select>
              </div>
              <br />

              <div className="flex justify-center">
                <select
                  name=""
                  id=""
                  className=" text-2xl font-bold border w-120 h-10"
                  value={area}
                  onChange={(e) => setArea(e.target.value)}
                >
                  <option value="" disabled hidden>
                    Select Area
                  </option>

                  {city === "" && (
                    <option value="" disabled>
                      Please select a city first
                    </option>
                  )}

                  {city === "lahore" && (
                    <option value="tajpura">Tajpura</option>
                  )}

                  {city === "karachi" && (
                    <option value="korangi">Korangi</option>
                  )}

                  {city === "islamabad" && (
                    <option value="islampura">islampura</option>
                  )}
                </select>
              </div>
            </div>
         
            <div className="flex justify-center pt-5">
              <button
                className="bg-blue-400 pl-53 pr-50 h-10 text-2xl font-bold"
              type="submit"
              >
                Select
              </button>
            </div>
             </form>
          </div>
        </div>
      )}

      <div className="hidden sm:flex  sm:pt-5  sm:relative right-5 md:w-50 lg:w-150     ">
        <input
          type="search"
          placeholder="   Looking for something? Start here..."
          className="w-90 lg:w-150 h-15 sm:w-70  bg-gray-200 rounded-xl  "
          onClick={() => setSearchbar(!searchbar)}
        />
      </div>

      <div className="">
        <div className="hidden md:flex items-center gap-3">
          <p className="text-sm pt-1 border-r  pr-1 lg:w-40">
            Join WhatsApp Channel
          </p>

          <p
            className="text-sm pt-1 border-r pr-1 lg:w-30"
            onClick={handleLoginform}
          >
            Login
          </p>

          {(role === "owner" || role === "employee") && (
            <Link to="/control">
              <p className="text-sm pt-1 border-r pr-1 lg:w-30">
                Admin dashboard
              </p>
            </Link>
          )}

          {searchbar && (
            <div className="absolute right-100 top-40 w-200 h-120 bg-gray-100 rounded">
              <div className="flex justify-between">
                <div>
                  <h1 className="text-xl pl-7 font-bold pt-2">Search</h1>
                </div>
                <div>
                  <img
                    src={Cross}
                    className="w-8 mt-2 p-1 mr-5 bg-gray-600"
                    alt=""
                    onClick={handlecrossbutton}
                  />
                </div>
              </div>

              <div className="pt-2 flex justify-center">
                <input
                  type="search"
                  placeholder="enter product here"
                  className="w-190 h-14 pl-5 bg-white shadow-xl z-50"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>

              {/* Show results only if search is not empty */}
              {search.trim() !== "" &&
                (filtered.length === 0 ? (
                  <div className="pl-8 pt-5">No item is found</div>
                ) : (
                  filtered.map((f, index) => (
                    <div className="flex gap-8 pl-8 pt-5" key={index}>
                      <div>
                        <img src={f.image} className="w-15 h-10" alt="" />
                      </div>
                      <div>
                        <h1>{f.name}</h1>
                        <h1>{f.category}</h1>
                      </div>
                    </div>
                  ))
                ))}
            </div>
          )}

          {loginform && (
            <div className="absolute top-28 right-10 bg-white p-5 shadow-xl rounded-md z-50">
              <h2 className="text-lg font-semibold mb-3">Register Page</h2>
              <form
                className="flex flex-col gap-3"
                onSubmit={submitregisterdata}
              >
                <div>
                  <label className="block text-sm mb-1">Name</label>
                  <input
                    type="text"
                    placeholder="Enter your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="border px-2 py-1 w-64 rounded"
                  />
                </div>
                <div>
                  <label className="block text-sm mb-1">Email</label>
                  <input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="border px-2 py-1 w-64 rounded"
                  />
                </div>
                <div>
                  <label className="block text-sm mb-1">Password</label>
                  <input
                    type="password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="border px-2 py-1 w-64 rounded"
                  />
                </div>
                <button
                  type="submit"
                  className="bg-blue-600 text-white py-1 rounded hover:bg-blue-700"
                >
                  Submit
                </button>

                <div onClick={handleLogin}>
                  Have already an account. Login!{" "}
                </div>
              </form>
            </div>
          )}

          {registerform && (
            <div className="absolute top-28 right-10 bg-white p-5 shadow-xl rounded-md z-50">
              <h2 className="text-lg font-semibold mb-3">Login Page </h2>
              <form className="flex flex-col gap-3" onSubmit={handlelogindata}>
                <div>
                  <label className="block text-sm mb-1">Email</label>
                  <input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="border px-2 py-1 w-64 rounded"
                  />
                </div>
                <div>
                  <label className="block text-sm mb-1">Password</label>
                  <input
                    type="password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="border px-2 py-1 w-64 rounded"
                  />
                </div>
                <button
                  type="submit"
                  className="bg-blue-600 text-white py-1 rounded hover:bg-blue-700"
                >
                  Submit
                </button>

                <div onClick={handleLoginform}>Register from </div>
              </form>
            </div>
          )}

          <h1 className="text-sm pt-1 pr-6 " onClick={() => setCart(true)}>
            Cart
          </h1>
        </div>

        {cart && <Addtocart />}

        {}

        <div className="w-16 pt-4 pr-5  md:hidden lg:hidden xl:hidden 2xl:hidden">
          <img src={menubutton} alt="" />
        </div>
      </div>
    </div>
  );
};

export default Navbar;
