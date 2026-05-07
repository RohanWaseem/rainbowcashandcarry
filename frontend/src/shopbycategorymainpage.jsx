// import React from 'react';
// import { useParams } from 'react-router-dom';
// import Sidebar from './components/Sidebar';
// import Anouncement from './components/Anouncement';
// import Navbar from './components/Navbar';
// import Rightbar from './components/Rightbar';
// import Footer from './components/Footer';

// const ShopByCategoryMainPage = () => {
//   const { categoryName } = useParams(); // ← get category from URL

//   return (
//     <div>
//       <Anouncement />
//       <Navbar />
//       <div className="sm:flex gap-2">
//         {/* Pass categoryName to Sidebar */}
//         <Sidebar selectedCategory={categoryName} />
//         <Rightbar />
//       </div>
//       <Footer />
//     </div>
//   );
// };

// export default ShopByCategoryMainPage;


import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Anouncement from './components/Anouncement';
import Navbar from './components/Navbar';
import Rightbar from './components/Rightbar';
import Footer from './components/Footer';

const ShopByCategoryMainPage = () => {
  const { categoryName } = useParams(); // e.g. "DryFruits"

  // 🆕 Shared state between Sidebar & Rightbar
  const [selectedSection, setSelectedSection] = useState(null);
  const [selectedBrands, setSelectedBrands] = useState([]);

  return (
    <div>
      <Anouncement />
      <Navbar />

      <div className="sm:flex gap-2">
       <Sidebar
  selectedCategory={categoryName}
  selectedSection={selectedSection}
  setSelectedSection={setSelectedSection}
  selectedBrands={selectedBrands}
  setSelectedBrands={setSelectedBrands}
/>

<Rightbar
  selectedCategory={categoryName}
  selectedSection={selectedSection}
  selectedBrands={selectedBrands}
/>

      </div>

      <Footer />
    </div>
  );
};

export default ShopByCategoryMainPage;
