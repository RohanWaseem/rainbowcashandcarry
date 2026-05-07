import React from 'react'
import { BrowserRouter as Router , Routes , Route } from 'react-router-dom'
import Firstpage from './firstpage'
import Shopbycategorymainpage from './shopbycategorymainpage'
import Productdetail from './Productdetail'

import CategoryControl from './components/CategoryControl'
import Control from './Control'
import ProtectedRoute from './components/ProtectedRoute'
import Addbanner from './components/Addbanner';
import Addeditdeleteitems from './components/Addeditdeleteitems';
import CategoryProductDetailControl from './components/CategoryProductDetailControl';
import Pushnotification from './components/pushnotification'
import Addmainbanner from './components/Addmainbanner'
import AccessControl from './components/AccessControl'
import Checkoutpage from './components/Checkoutpage'

const App = () => {
  return (
    <div>
      
      <Router>
        <Routes>
          
          <Route  path='/' element={<Firstpage/>}/>
          <Route path='/category/:categoryName' element={<Shopbycategorymainpage/>}/>

<Route path="/productdetail/:productid" element={<Productdetail />} />

<Route path="/checkout/:id" element={<Checkoutpage />} />


          
          
          <Route  path='/control' element={ <ProtectedRoute allowedRoles={["owner", "employee"]}>
             <Control/>
            </ProtectedRoute>}>
            
       {/* <Route index element={<h2>Welcome to the Control Panel</h2>} /> */}

  <Route path='category' element={<CategoryControl />} />
  <Route path='banner' element={<Addbanner />} />
  <Route path='items' element={<Addeditdeleteitems />} />
  <Route path='detail' element={<CategoryProductDetailControl />} />
  <Route path='pushnotification' element={<Pushnotification />} />
  <Route path='addmainbanner' element={<Addmainbanner/>} />
  <Route path='acesspage' element={<AccessControl/>} />




</Route>

          



 <Route
          path="/unauthorized"
          element={<h2 className="text-center mt-10">Access Denied</h2>}
        />


    
        </Routes>
      </Router>
    </div>
  )
}

export default App
