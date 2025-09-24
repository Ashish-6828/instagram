import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Login from './Login'
import Home from './Home'
import Signup from './Signup'
import ForgetPassword from "./ForgetPassword";


const App = () => {
  return (
    <Routes>
      <Route path="/signup" element={<Signup />} />
      <Route path="/login" element={<Login />} />
      <Route path="/" element={<Home />} />
      <Route path="/forget" element={<ForgetPassword />} />

    </Routes>
  )
}

export default App
