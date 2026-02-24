// import React, { useState } from "react";
// import Login from "./components/Login";
// import Signup from "./components/Signup";
// import Dashboard from "./components/Dashboard";

// function App() {

//   const [page, setPage] = useState("login");
//   const [user, setUser] = useState(null);

//   return (
//     <>
//       {page === "login" && (
//         <Login setPage={setPage} setUser={setUser} />
//       )}

//       {page === "signup" && (
//         <Signup setPage={setPage} />
//       )}

//       {page === "dashboard" && (
//         <Dashboard username={user?.username} />
//       )}
//     </>
//   );
// }

// export default App;



import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Login from './components/Login'
import Register from './components/Register'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App