import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'

import './App.css'
import Home from './pages/guest/Home'
import UserLayout from './pages/customer/UserLayout'
import HelperLayout from './pages/helper/HelperLayout'
import AdminLayout from './pages/admin/AdminLayout'
import CustomerLogin from './pages/customer/auth/Login'
import HelperLogin from './pages/helper/MaidLogin'
import AdminLogin from './pages/admin/AdminLogin'
import LoginSelection from './pages/guest/LoginSelection'
import CustomerSignup from './pages/customer/auth/Signup'
import HelperSignup from './pages/helper/MaidSignup'


function App() {
  
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        
        {/* Login Routes */}
        <Route path="/login" element={<LoginSelection />} />
        <Route path="/login/customer" element={<CustomerLogin />} />
        <Route path="/login/helper" element={<HelperLogin />} />
        <Route path="/login/admin" element={<AdminLogin />} />
        
        {/* Signup Routes */}
        <Route path="/signup" element={<CustomerSignup />} />
        <Route path="/signup/helper" element={<HelperSignup />} />
        
        {/* Protected Layout Routes */}
        <Route path="/user/*" element={<UserLayout />} />
        <Route path="/helper/*" element={<HelperLayout />} />
        <Route path="/admin/*" element={<AdminLayout />} />
        
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  )
}

export default App

// import Home from "./pages/Home";
 
// function App() {
//   return <Home />;
// }
 
// export default App;
