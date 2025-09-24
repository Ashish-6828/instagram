import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { FaEye, FaEyeSlash } from "react-icons/fa";   // 👁️ icons import

import { Link } from 'react-router-dom';

import './Login.css'

const Login = () => {
  const [email, setEamil] = useState('')
  const [password, setPassword] = useState('')
      const [showPassword, setShowPassword] = useState(false)  // 👁️ state
  
  const [msg, setMsg] = useState('')

  const navigate = useNavigate()

  const handleInput = (event) => {
    const value = event.target.value;
    const name = event.target.name;
    if ('email' == name) {
      setEamil(value)
    }
    if ('password' == name) {
      setPassword(value)
    }
  }

  const handleSubmit = (event) => {
    event.preventDefault();
    if (email == '' || password == '') {
      alert('please enter details !')
    }
    else {
      let getDetials = JSON.parse(localStorage.getItem('user'))
      console.log(getDetials);
      getDetials.map((yadav) => {
        console.log(yadav.password);
        let storeEmail = yadav.email;
        let storePassword = yadav.password;
        if (storeEmail === email && storePassword === password) {
          alert('success full Login !')
          navigate('/')
        }
        else {
          return setMsg('invelaid email or password')
        }
      })
    }
  }

  return (
    <div className='login-container'>
      <div className='login-box'>
        <p className='error-msg'>{msg}</p>
        <form className='login-form' onSubmit={handleSubmit}>
          <div className='heading'>
            <p>Login</p>
          </div>
          <div className='account'>
            <input className='login-input' type='text' value={email} name='email' placeholder='email' onChange={handleInput} />
                  <div className="password-wrapper">
    <input
        type={showPassword ? "text" : "password"}
        name='password'
        placeholder='password'
        onChange={handleInput}
        className="signup-input" />
    <span
        onClick={() => setShowPassword(!showPassword)}
        className="password-toggle-icon" >
        {showPassword ? <FaEye /> : <FaEyeSlash />}
    </span>
</div>            {/* <p className='redirect'> if you have to crea a account ?{' '}
              <a className='signup-link' href='/Signup'>Signup</a>
            </p> */}
<Link to="/forget" className="link-no-underline"> Forgot your password? </Link>

          </div>
          <button className='login-btn'>Login</button>
        </form>
      </div>
    </div>
  )
}

export default Login
