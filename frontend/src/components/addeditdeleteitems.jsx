import React, { useEffect, useState, useRef } from "react";

import axios from "axios";

const Addeditdeleteitems = () => {
  const [product, setProduct] = useState([]);
  const [category, setCategory] = useState("");
  const [name, setName] = useState("");
  const [image, setImage] = useState(null);
  const [brand, setBrand] = useState("");
  const [price, setPrice] = useState("");
  const [weight, setWeight] = useState("");
  const [edit , setEdit] = useState(false)
  const [editid , setEditid] = useState(null)
  const [section , setSection] = useState("")
  const formref = useRef();
  const [productdetails , setProductdetails] = useState([])
  const [search , setSearch] = useState("")

  const convertToBase64 = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();

      reader.readAsDataURL(file);

      reader.onload = () => {
        resolve(reader.result);
      };

      reader.onerror = (error) => {
        reject(error);
      };
    });
  };


  const handleproductdetailsubmit = async (e) => {
    e.preventDefault();

if (edit) {
  try {
    let base64 = null;

    if (image) {
      base64 = await convertToBase64(image);
    } else {
      base64 = got?.image || "";
    }

    // Optional: validate important fields
    if (!name || !price || !category || !section || !brand) {
      alert("Please fill all required fields.");
      return;
    }

    const res = await fetch(`http://localhost:3000/addeditdeleteitem/${editid}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
      body: JSON.stringify({
        category,
        name,
        image: base64,
        brand,
        price,
        weight,
        section,
      }),
    });

    const data = await res.json();
    fixeddata();

    if (res.ok) {
      alert("Product item updated successfully");
      setCategory("");
      setName("");
      setImage(null);
      setBrand("");
      setPrice("");
      setSection("");
      setWeight("");
      formref.current.reset();
    } else {
      alert(data.message || "Failed to update item");
    }
  } catch (error) {
    console.error("Edit error:", error);
    alert("Product item not edited successfully");
  }
}

else{
    if (!category || !image || !name || !brand || !price || !weight || !section) {
      alert("Please fill all the fields.");
      return;
    }

    try {
      const base64 = await convertToBase64(image);

      


const res = await fetch("http://localhost:3000/productdetail", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
   "Authorization": `Bearer ${localStorage.getItem("token")}`,
  },
  body: JSON.stringify({
    category,
    name,
    image: base64,
    brand,
    price,
    weight,
    section
  }),
});


      const data = await res.json();
fixeddata()


      if (data.success) {
        alert("Product successfully added ✅");
        // Clear form fields
        setCategory("");
        setName("");
        setImage(null);
        setBrand("");
        setPrice("");
        setWeight("");
        setSection("")
        formref.current.reset();
      } else {
        alert("Error: " + data.message);
      }
    } catch (error) {
      console.error("Error uploading product:", error);
      alert("Something went wrong ❌");
    }
  };}


  const fixeddata=async()=>{
await     axios
      .get("http://localhost:3000/getproductdetail")
      .then((res) => setProductdetails(res.data.productinformation))
      .catch((err) => console.error(err));
  }

   useEffect(() => {
fixeddata()
  }, []);

  const filtered = productdetails.filter((item)=>{
return    item.name.toLowerCase().includes(search.toLowerCase()) ||
   item.category.toLowerCase().includes(search.toLowerCase())
  })

  useEffect(() => {
    axios
      .get("http://localhost:3000/getcategory")
      .then((res) => setProduct(res.data.categories))
      .catch((err) => console.error(err));
  }, []);


const deleteitem = async (id) => {
  try {
    await axios.delete(`http://localhost:3000/delete/${id}`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    });

    alert("Item deleted");
  } catch (error) {
    console.error("Delete failed:", error);
    alert("Failed to delete");
  }
};


  const editproductdetail=(got)=>{
    setCategory(got.category)
    setBrand(got.brand)
    setImage(null)
    setName(got.name)
    setPrice(got.price)
    setWeight(got.weight)
    setEdit(true)
    setEditid(got._id)
    setSection(got.section)
fixeddata()

  }
  return (
  
      <div>
        <div className="flex  ">
          <div className="sticky h-0 top-0">
            <div className="pl-5 w-100 bg-black h-900 text-white pt-2 ">
              <h1 className="text-4xl text-orange-600 underline  font-bold">
              {edit?" Edit Product Item":"Add Product Item"} 
              </h1>
              <br />
              <form
                action=""
                onSubmit={handleproductdetailsubmit}
                ref={formref}
              >
                <label htmlFor="" className=" text-2xl ">
                  Category:
                </label>{" "}
                <br />
                {product.length === 0 ? (
                  <div>no category</div>
                ) : (
                  <select
                    className="border-3 border-orange-600 w-80 h-10"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                  >
                    <option value="" hidden></option>
                    {product.map((hen, index) => (
                      <option
                        key={index}
                        className="bg-black text-orange-600"
                        value={hen.name}
                      >
                        {hen.name}
                      </option>
                    ))}
                  </select>
                )}
                 <label htmlFor="" className=" text-2xl ">
                  Section :
                </label>{" "}
                <br />
                <input
                  type="text"
                  className="border-3 border-orange-600 h-10 w-80"
                  placeholder="Enter Section"
                  onChange={(e) => setSection(e.target.value)}
                  value={section}
                />
                <br />
                <br />
                <label htmlFor="" className=" text-2xl ">
                  Product Name :
                </label>{" "}
                <br />
                <input
                  type="text"
                  className="border-3 border-orange-600 h-10 w-80"
                  placeholder="Enter Category Name"
                  onChange={(e) => setName(e.target.value)}
                  value={name}
                />
                <br />
                <br />
                <label htmlFor="" className=" text-2xl  ">
                  Select image :
                </label>{" "}
                <br />
                <input
                  type="file"
                  className="border-3 border-orange-600 h-10 w-80"
                  accept="image/*"
                  onChange={(e) => setImage(e.target.files[0])}
                />
                <br />
                <br />
                {image && (
                  <img
                    src={URL.createObjectURL(image)}
                    alt="preview"
                    className="w-20 h-20 mt-2 object-cover"
                  />
                )}
                <label htmlFor="" className=" text-2xl ">
                  Brand:
                </label>{" "}
                <br />
                <input
                  type="text"
                  className="border-3 border-orange-600 h-10 w-80"
                  placeholder="Enter Brand name"
                  value={brand}
                  onChange={(e) => setBrand(e.target.value)}
                />
                <br />
                <br />
                <label htmlFor="" className=" text-2xl ">
                  Price :
                </label>{" "}
                <br />
                <input
                  type="text"
                  className="border-3 border-orange-600 h-10 w-80"
                  placeholder="Enter Price"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                />
                <br />
                <br />
                <label htmlFor="" className=" text-2xl ">
                  Weight <span className="text-[12px]">(Kg,Gm,Pcs)</span>{" "}
                </label>{" "}
                <br />
                <input
                  type="text"
                  className="border-3 border-orange-600 h-10 w-80"
                  placeholder="Enter Weight"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                />
                <br />
                <br />
                <button
                  className=" p-2 rounded-lg bg-orange-600 w-80 mt-5"
                  type="submit"
                >
              {edit?" Update":"Upload"} 
                  
                </button>
              </form>
            </div>
          </div>

          <div className="">
                   <div className="absolute h-full  pt-7 pl-30">
      <input
        type="search"
        placeholder="enter search category"
        className="bg-white  w-220 pl-5 h-10 "
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
    </div>
          </div>

<div className="bg-gray-500 w-full gap-8 flex-wrap pb-10 flex justify-center h-full pt-20">
  {filtered.length === 0 ? (
    <div>No item is found</div>
  ) : (  

      
    filtered.map((got, index) => (
    
        
        
      <div
        key={index}
        className="w-70 h-90 bg-white rounded-4xl ml-5 mt-5"
      >
        <img
          src={got.image}
          className="w-70 h-50 object-cover"
          alt=""
        />
         <div className="bg-yellow-200">
        <h1 className="flex justify-center  font-bold text-xl ml-5">
          {got.name}({got.section})
        </h1></div>
        <div className="flex justify-between">
          <div>
        <h1 className="flex  font-bold text-xl ml-5">
          <h1>Rs.{got.price}</h1>
          
        </h1></div>
        <div className=" font-medium text-xl mr-5">
{got.category}
        </div>
        
        
        </div>

           <div className="flex justify-between">
          <div>
        <h1 className="flex  font-bold text-xl ml-5">
          <h1>{got.brand}</h1>
        </h1></div>
        <div className=" font-medium text-xl mr-5">
{got.weight}
        </div>
        
        
        </div>

      
        <div className="flex justify-between">
          <button className="bg-black text-white pl-10 ml-5 pr-10 mt-5 rounded-2xl h-12 border-5 hover:border-orange-600" onClick={()=>editproductdetail(got)}>
            Edit
          </button>
          <button className="bg-black text-white pl-10 mr-5 mt-5 pr-10 h-12 rounded-2xl border-5 hover:border-orange-600" onClick={()=>deleteitem(got._id)}>
            Delete
          </button>
        </div>
      </div>
      
    ))
  
  )}
   
</div>


      
      </div>
    </div>
  );
};

export default Addeditdeleteitems;
