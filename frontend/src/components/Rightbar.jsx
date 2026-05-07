

import React, { useState, useEffect } from "react";
import pharmecy from "../assets/pharmecy.jpg";
import addtocart from "../assets/addtocart.png";
import filter from "../assets/filtericon.png";
import axios from "axios";
import { Link } from "react-router-dom";

const Rightbar = ({ selectedCategory, selectedSection, selectedBrands }) => {
  const [items, setItems] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get("http://localhost:3000/getproductdetail");
        let allProducts = res.data.productinformation;

        // 🧠 Filter by selectedCategory (required)
        allProducts = allProducts.filter(
          (item) =>
            item.category &&
            item.category.toLowerCase() === selectedCategory.toLowerCase()
        );

        // 🧠 Filter by selectedSection (if selected)
        if (selectedSection) {
          allProducts = allProducts.filter(
            (item) =>
              item.section &&
              item.section.toLowerCase() === selectedSection.toLowerCase()
          );
        }

        // 🧠 Filter by selectedBrands (if selected)
        if (selectedBrands.length > 0) {
          allProducts = allProducts.filter((item) =>
            selectedBrands.includes(item.brand)
          );
        }

        setItems(allProducts);
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    };

    fetchProducts();
  }, [selectedCategory, selectedSection, selectedBrands]);

  return (
    <div className="w-full h-full bg-gray-100 pb-10 pt-5 rounded-lg mb-5 pl-5 pr-5 mt-10 ">
      <p className="pl-7 sm:pl-3">HOME GROCERY {selectedCategory}</p>

      <div className="flex justify-between mt-8">
        <div>
          <h1 className="text-3xl font-bold pl-5 ml-5 sm:pl-1 sm:text-2xl ">
            {selectedSection?.toUpperCase() || selectedCategory?.toUpperCase() || "ALL"}
          </h1>
        </div>

        <div className="pr-10 pt-2 hidden sm:block sm:pr-1">
          Sort By <span className="underline">Name (A to Z) </span>
        </div>
        <div className="w-7 h-7 mr-10 block sm:hidden">
          <img src={filter} alt="filter icon" />
        </div>
      </div>

      <div className="grid grid-cols-2 justify-center mt-5 gap-2 lg:grid-cols-4">
        {items.length > 0 ? (
          items.map((item, index) => (
            <div
              key={index}
              className="bg-white mt-2 hover:border-8 pb-5 rounded-lg border-blue-400"
            >
              <Link to={`/productdetail/${item._id}`}>
              <img
                src={item.image || pharmecy}
                alt={item.name}
                className="flex justify-center"
              />
              <h1 className="flex justify-center">{item.name}</h1>
              <h1 className="text-gray-400 pl-1 pt-1">{item.unit || "Per Kg"}</h1>
              <div className="flex justify-between ">
                <h3 className="pt-4 pl-1">Rs.{item.price}</h3>
                <div className="bg-blue-300 mr-8 rounded">
                  <img src={addtocart} className="w-10" alt="add to cart" />
                </div>
              </div>
              </Link>
            </div>
          ))
        ) : (
          <p className="text-center text-gray-500 col-span-full mt-5">
            No products found in this category.
          </p>
        )}
      </div>
    </div>
  );
};

export default Rightbar;
