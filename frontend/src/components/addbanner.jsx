import React, { useRef, useState, useEffect } from "react";
import axios from "axios";

const AddBanner = () => {
  const [file, setFile] = useState(null);
  const [getbaner, setGetbaner] = useState([]);
  const [editid, setEditId] = useState(null);
  const [edit, setEdit] = useState(false);
  const inputfileref = useRef();
  const formRef = useRef();

  const fetchBanners = async () => {
    try {
      const res = await axios.get("http://localhost:3000/getbanner");
      setGetbaner(res.data.banners);
    } catch (err) {
      console.error("Fetch error:", err);
    }
  };

  useEffect(() => {
    fetchBanners();
  }, []);

  const convertToBase64 = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = (error) => reject(error);
    });
  };

  const bannersubmit = async (e) => {
    e.preventDefault();

    if (edit) {
      if (!file) {
        alert("Please select an image to update");
        return;
      }

      const fileBase64 = await convertToBase64(file);

     try {
  const res = await fetch(`http://localhost:3000/banner/${editid}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${localStorage.getItem("token")}`,
    },
    body: JSON.stringify({ file: fileBase64 }),
  });

  const contentType = res.headers.get("content-type");

  if (!res.ok) {
    if (contentType && contentType.includes("application/json")) {
      const data = await res.json();
      alert(data.message || "Something went wrong");
    } else {
      alert("Edit failed: Server returned unexpected content");
    }
    return;
  }

  const data = await res.json();

  alert("Banner edited successfully");
  fetchBanners();
  setFile(null);
  setEdit(false);
  setEditId(null);
  formRef.current.reset();

} catch (error) {
  console.error("Edit error:", error);
  alert("An error occurred while editing");
}

    } else {
      if (!file) {
        alert("Please select an image");
        return;
      }

      const fileBase64 = await convertToBase64(file);

 try {
  const res = await fetch("http://localhost:3000/banner", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${localStorage.getItem("token")}`,
    },
    body: JSON.stringify({ file: fileBase64 }),
  });

  const contentType = res.headers.get("content-type");

  if (!res.ok) {
    if (contentType && contentType.includes("application/json")) {
      const errorData = await res.json();
      alert(errorData.message || "Upload failed");
    } else {
      alert("Upload failed: Server returned unexpected content");
    }
    return;
  }

  const data = await res.json();

  if (data.success) {
    alert("Banner uploaded successfully");
    fetchBanners();
  } else {
    alert("Failed to upload banner");
  }

  setFile(null);
  formRef.current.reset();

} catch (err) {
  console.error("Upload error:", err);
  alert("An error occurred while uploading");
}

    }
  };

 const handlebannerdelete = async (id) => {
  try {
    await axios.delete(`http://localhost:3000/getbannerdelete/${id}`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    });

    alert("Banner deleted");
    fetchBanners();
  } catch (error) {
    alert("Banner could not be deleted");
    console.error("Delete error:", error.response?.data || error.message || error);
  }
};


  const editbanner = (hot) => {
    try {
      setFile(null);
      setEditId(hot._id);
      setEdit(true);
 
    } catch (error) {
      alert("Banner edit failed");
      console.error(error);
    }
  };

  const cancelEdit = () => {
    setEdit(false);
    setEditId(null);
    setFile(null);
    formRef.current.reset();
  };

  return (
    <div className="flex">
      <form onSubmit={bannersubmit} ref={formRef} >
        <div className="sticky h-0 top-0 ">
          <div className="pl-5 w-100 bg-black h-screen  text-white pt-15 ">
            <h1 className="text-4xl text-orange-600 underline font-bold">
              {edit ? "Edit Banner" : "Add Banner"}
            </h1>
            <br />
            <label className="text-2xl">Select image :</label>
            <br />
            <br />
            <input
              type="file"
              ref={inputfileref}
              className="border-3 border-orange-600 h-10 w-80"
              onChange={(e) => setFile(e.target.files[0])}
              accept="image/png, image/jpeg, image/jpg"
              required={!edit}
            />
            <br />
            <button
              className="p-2 rounded-lg bg-orange-600 w-80 mt-5"
              type="submit"
            >
              {edit ? "Update" : "Upload"}
            </button>
            {edit && (
              <button
                type="button"
                className="mt-3 block text-sm text-red-400 underline"
                onClick={cancelEdit}
              >
                Cancel Edit
              </button>
            )}
          </div>
        </div>
      </form>

      {getbaner.length === 0 ? (
        <div className="h-screen bg-gray-600 w-screen text-white text-5xl font-bold flex justify-center items-center">
          Banner not found
        </div>
      ) : (
        <div className="bg-gray-500 w-full h-screen flex gap-12 flex-wrap pb-10 justify-center">
          {getbaner.map((hot, index) => (
            <div
              className="w-80 h-60 bg-white rounded-4xl ml-5 mt-5"
              key={index}
            >
              <img src={hot.file} className="w-80 h-40" alt="banner" />
              <div className="flex justify-between">
                <button
                  className="bg-black text-white pl-10 ml-5 pr-10 mt-5 rounded-2xl h-12 border-5 hover:border-orange-600"
                  onClick={() => editbanner(hot)}
                >
                  Edit
                </button>
                <button
                  className="bg-black text-white pl-10 mr-5 mt-5 pr-10 h-12 rounded-2xl border-5 hover:border-orange-600"
                  onClick={() => handlebannerdelete(hot._id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AddBanner;
