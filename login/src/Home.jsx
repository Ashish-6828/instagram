import React from 'react'
import { useNavigate } from 'react-router-dom'
import './Home.css'

const Home = () => {

  const navigate = useNavigate()

  const logout = () => {
    // localStorage.removeItem('user')
    navigate('/signup')
  }
 

  return (
    <div className='home-container'>
    
      <h1 className='home-title'>welcome ower world</h1>
      <button className='logout-btn' onClick={logout}>Logout</button>
    </div>
  )
}

export default Home
