// import React, { useEffect, useState } from "react";
// import axios from "axios";

// const Sidebar = ({ selectedCategory }) => {
//   const [product, setProduct] = useState([]);
//   const [selectedsection , setSelectedsection] = useState(null)
//   const [selectedbrand , setSelectedBrand] = useState([])

//   const gig = async () => {
//     await axios
//       .get("http://localhost:3000/getproductdetail")
//       .then((res) => {
//         const filtered = res.data.productinformation.filter(
//           (item) =>
//             item.category.toLowerCase() === selectedCategory.toLowerCase()
//         );
//         setProduct(filtered);
//       })
//       .catch((err) => console.error(err));
//   };

//   useEffect(() => {
//     gig();
//   }, [selectedCategory]);

//   return (
//     <div className="w-[280px] ml-7 bg-gray-100 rounded-lg pb-5 mb-5 hidden sm:block mt-10">
//       <h1 className="text-xl pt-5 pl-2 ml-2 font-bold">SECTIONS</h1>

//       {product.length === 0 ? (
//         <div>No items found</div>
//       ) : (
//         [...new Set(product.map((p) => p.section))].map((section, index) => (
//           <div className="ml-2" key={index}  >
//             <input className="h-5 w-5 mt-3 ml-5" type="radio" name="section" onChange={()=>setSelectedsection(section)}  value={section} checked={selectedsection === section} />
//             <label className="ml-4 relative bottom-1 font-medium">
//               {section}
//             </label>
//           </div>
//         ))
//       )}

//       <h5 className="text-blue-600 underline flex justify-center">See More</h5>
//       <hr className="w-60 ml-5 mt-3 text-gray-600" />

//       <h1 className="text-xl pt-5 pl-2 ml-2 font-bold">BRANDS</h1>

//       {product.length === 0 ? (
//         <div>No items found</div>
//       ) : (
//         [...new Set(product.map((p) => p.brand))].map((brand, index) => (
//           <div className="ml-2" key={index}>
//             <input className="h-5 w-5 mt-3 ml-5"       type="checkbox" // ✅ Changed from radio to checkbox
//       value={brand}
//       checked={selectedbrand.includes(brand)} // ✅ For multiple selection
//       onChange={(e) => {
//         const updated = [...selectedbrand];
//         if (e.target.checked) {
//           updated.push(brand);
//         } else {
//           const index = updated.indexOf(brand);
//           if (index > -1) updated.splice(index, 1);
//         }
//         setSelectedBrand(updated);
//       }}/>
//             <label className="ml-4 relative bottom-1 font-medium">
//               {brand}
//             </label>
//           </div>
//         ))
//       )}

//       <div>
//         <h1 className="text-xl pt-5 pl-2 ml-2 font-bold ">SORT BY</h1>

//         <div className="flex ">
//           <h2 className="w-20 h-10 border-1 rounded-md flex items-center justify-center ml-5 mt-5 ">
//             Default
//           </h2>
//           <h2 className="w-30 h-10 border-1 rounded-md flex items-center justify-center  ml-5 mt-5 ">
//             Name (A to Z)
//           </h2>
//         </div>

//         <h2 className="w-30 h-10 border-1 rounded-md flex items-center justify-center  ml-5 mt-5  ">
//           Name (Z to A)
//         </h2>
//         <h2 className="w-40 h-10 border-1 rounded-md flex items-center justify-center ml-5 mt-5  ">
//           Price (Low to High)
//         </h2>
//         <h2 className="w-40 h-10 border-1 rounded-md flex items-center justify-center  ml-5 mt-5  ">
//           Price (High to Low)
//         </h2>
//       </div>
//     </div>
//   );
// };

// export default Sidebar;



import React, { useEffect, useState } from "react";
import axios from "axios";

const Sidebar = ({
  selectedCategory,
  selectedSection,
  setSelectedSection,
  selectedBrands,
  setSelectedBrands,
}) => {
  const [product, setProduct] = useState([]);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await axios.get("http://localhost:3000/getproductdetail");
        const filtered = res.data.productinformation.filter(
          (item) =>
            item.category.toLowerCase() === selectedCategory.toLowerCase()
        );
        setProduct(filtered);
      } catch (err) {
        console.error(err);
      }
    };

    fetchProduct();
  }, [selectedCategory]);

  const uniqueSections = [...new Set(product.map((p) => p.section))];
  const uniqueBrands = [...new Set(product.map((p) => p.brand))];

  return (
    <div className="w-[280px] ml-7 bg-gray-100 rounded-lg pb-5 mb-5 hidden sm:block mt-10">
      <h1 className="text-xl pt-5 pl-2 ml-2 font-bold">SECTIONS</h1>

      {uniqueSections.length === 0 ? (
        <div>No items found</div>
      ) : (
        uniqueSections.map((section, index) => (
          <div className="ml-2" key={index}>
            <input
              className="h-5 w-5 mt-3 ml-5"
              type="radio"
              name="section"
              onChange={() => setSelectedSection(section)}
              value={section}
              checked={selectedSection === section}
            />
            <label className="ml-4 relative bottom-1 font-medium">
              {section}
            </label>
          </div>
        ))
      )}

      <h5 className="text-blue-600 underline flex justify-center">See More</h5>
      <hr className="w-60 ml-5 mt-3 text-gray-600" />

      <h1 className="text-xl pt-5 pl-2 ml-2 font-bold">BRANDS</h1>

      {uniqueBrands.length === 0 ? (
        <div>No items found</div>
      ) : (
        uniqueBrands.map((brand, index) => (
          <div className="ml-2" key={index}>
            <input
              className="h-5 w-5 mt-3 ml-5"
              type="checkbox"
              value={brand}
              checked={selectedBrands.includes(brand)}
              onChange={(e) => {
                const updated = [...selectedBrands];
                if (e.target.checked) {
                  updated.push(brand);
                } else {
                  const i = updated.indexOf(brand);
                  if (i !== -1) updated.splice(i, 1);
                }
                setSelectedBrands(updated);
              }}
            />
            <label className="ml-4 relative bottom-1 font-medium">
              {brand}
            </label>
          </div>
        ))
      )}

      <div>
        <h1 className="text-xl pt-5 pl-2 ml-2 font-bold ">SORT BY</h1>

        <div className="flex">
          <h2 className="w-20 h-10 border rounded-md flex items-center justify-center ml-5 mt-5">
            Default
          </h2>
          <h2 className="w-30 h-10 border rounded-md flex items-center justify-center ml-5 mt-5">
            Name (A to Z)
          </h2>
        </div>

        <h2 className="w-30 h-10 border rounded-md flex items-center justify-center ml-5 mt-5">
          Name (Z to A)
        </h2>
        <h2 className="w-40 h-10 border rounded-md flex items-center justify-center ml-5 mt-5">
          Price (Low to High)
        </h2>
        <h2 className="w-40 h-10 border rounded-md flex items-center justify-center ml-5 mt-5">
          Price (High to Low)
        </h2>
      </div>
    </div>
  );
};

export default Sidebar;
