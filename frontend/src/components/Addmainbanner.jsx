import React, { useEffect, useRef, useState } from "react";
import axios from "axios";

const Addmainbanner = () => {
  const [name, setName] = useState("");
  const [image, setImage] = useState(null);
  const [category, setCategory] = useState([]);
  const [editMode, setEditMode] = useState(false);
  const [editId, setEditId] = useState(null);
    const [product, setProduct] = useState([]);
    const [search , setSearch] = useState("")
  

  const inputfileref = useRef();
  const formRef = useRef();

  // Fetch all categories
  const fetchCategories = () => {
    axios
      .get("http://localhost:3000/getmainbanner")
      .then((res) => setCategory(res.data.categories))
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    fetchCategories();
  }, []);



  const filtered = category.filter((item)=>{
    return item.name.toLowerCase().includes(search.toLowerCase())
  })
  // Convert image file to base64
  const convertToBase64 = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = (error) => reject(error);
    });
  };

  // Submit handler for add/update category
const handlecategory = async (e) => {
  e.preventDefault();

  if (!name) {
    alert("Please enter category name");
    return;
  }

  try {
    let fileBase64 = null;

    if (image) {
      fileBase64 = await convertToBase64(image);
      console.log("📤 Image preview:", fileBase64.slice(0, 100));
    }

    const requestBody = {
      name,
      ...(fileBase64 && { image: fileBase64 }),
    };

    const url = editMode
      ? `http://localhost:3000/mainbanner/${editId}`
      : "http://localhost:3000/mainbanner";

    const method = editMode ? "PUT" : "POST";

    const res = await fetch(url, {
      method,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
      body: JSON.stringify(requestBody),
    });

    const data = await res.json();

    if (res.ok && data.success) {
      alert(editMode ? "Category updated successfully" : "Category added successfully");
      setName("");
      setImage(null);
      setEditId(null);
      setEditMode(false);
      formRef.current.reset();
      fetchCategories();
    } else {
      alert(data.message || "Something went wrong");
    }
  } catch (error) {
    console.error("Error:", error);
    alert("Something went wrong");
  }
};


  // Delete category
  const categorydelete = async (id) => {
    try {
  await axios.delete(`http://localhost:3000/mainbanner/${id}`, {
  headers: {
    Authorization: `Bearer ${localStorage.getItem("token")}`,
  },
});

      alert("Category deleted");
      fetchCategories();
    } catch (error) {
      console.log(error);
      alert("Category is not deleted");
    }
  };

  // Start edit
  const handleEditClick = (cat) => {
    setName(cat.name);
    setImage(null); // New image can be selected
    setEditId(cat._id);
    setEditMode(true);
    window.scrollTo(0, 0); // Scroll to form
  };


  const fixed=async()=>{
 await axios
        .get("http://localhost:3000/getcategory")
        .then((res) => setProduct(res.data.categories))
        .catch((err) => console.error(err));
  }

    useEffect(() => {
    fixed()
    }, []);




  return (
    <>
      <div>
        <div className="flex">
          <div className="sticky h-0 top-0">
            <div className="pl-5 w-100 bg-black h-screen text-white pt-15">
              <h1 className="text-4xl text-orange-600 underline font-bold">
                {editMode ? "Update Main Banner" : "Add Main Banner"}
              </h1>
              <br />
              <form onSubmit={handlecategory} ref={formRef}>
               


                  <label htmlFor="" className=" text-2xl ">
                  Banner Name:
                </label>{" "}
                <br />
                {product.length === 0 ? (
                  <div>no category</div>
                ) : (
                  <select
                    className="border-3 border-orange-600 w-80 h-10"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  >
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
                <br />
                <label className="text-2xl">Banner image:</label>
                <br />
                <input
                  type="file"
                  className="border-3 border-orange-600 h-10 w-80"
                  accept="image/png, image/jpeg"

                  onChange={(e) => setImage(e.target.files[0])}
                  ref={inputfileref}
                />
                <br />
                <button
                  className="p-2 rounded-lg bg-orange-600 w-80 mt-5"
                  type="submit"
                >
                  {editMode ? "Update " : "Upload"}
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

          {filtered.length === 0 ? (
            <div className="h-screen bg-gray-600 w-screen text-white text-5xl font-bold flex justify-center items-center ">
              Category item not found
            </div>
          ) : (
            <div className="">

         
   


            <div className="bg-gray-500 w-full gap-8 flex-wrap pb-10 flex justify-center h-full pt-20">

         
              {filtered.map((cat, index) => (



                <div
                  className="w-70 h-60 bg-white rounded-4xl ml-5 mt-5"
                  key={index}
                >
                  <img
                    src={cat.image}
                    className="w-80 h-35 object-cover"
                    alt=""
                  />
                  <h1 className="flex justify-center font-bold text-xl">
                    {cat.name}
                  </h1>
                  <div className="flex justify-between">
                    <button
                      className="bg-black text-white pl-10 ml-5 pr-10 mt-5 rounded-2xl h-12 border-5 hover:border-orange-600"
                      onClick={() => handleEditClick(cat)}
                    >
                      Edit
                    </button>
                    <button
                      className="bg-black text-white pl-10 mr-5 mt-5 pr-10 h-12 rounded-2xl border-5 hover:border-orange-600"
                      onClick={() => categorydelete(cat._id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Addmainbanner;
