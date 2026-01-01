import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'

// import './App.css'

import NavBar from './pages/admin/NavBar.jsx'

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
