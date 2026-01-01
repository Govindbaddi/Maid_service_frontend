import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'

import './App.css'
import Sidebar from './pages/customer/Sidebar'
import UserLayout from './pages/customer/UserLayout'
import Dashboard from './pages/customer/Dashboard'
import MyBookings from './pages/customer/MyBookings'
import Services from './pages/customer/Services'
import Profile from './pages/customer/Profile'


function App() {
  
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/user/dashboard" replace />} />
        <Route path="/user/*" element={<UserLayout />} />
        <Route path="*" element={<Navigate to="/user/dashboard" replace />} />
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
