import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { FaEye, FaEyeSlash } from "react-icons/fa";   // 👁️ icons import
import './Signup.css'

const Signup = () => {
    const useDetails = {
        name: '',
        email: '',
        password: ''
    }
    const [data, setData] = useState(useDetails)
    const [showPassword, setShowPassword] = useState(false)  // 👁️ state

    const navigte = useNavigate()

    const handleInput = (event) => {
        const name = event.target.name;
        const value = event.target.value;
        setData({ ...data, [name]: value })
    }

    const handleSubmit = (event) => {
        event.preventDefault();
        if (data.name === '' || data.email === '' || data.password === '') {
            alert('pelace fill all form')
        }
        else {
            const getData = JSON.parse(localStorage.getItem('user') || '[]');
            let arr = [];
            arr = [...getData];
            arr.push(data)

            localStorage.setItem('user', JSON.stringify(arr))
            alert('Sign-up successfully ')
            navigte('/Login')
        }
    }

    return (
        <div className="signup-container">
            <div className="signup-box">
                <form className="signup-form" onSubmit={handleSubmit}>
                    <div className='heading'>
                        <p>AshPulse</p>
                    </div>
                    <div className='account'>
                        <input type='text' name='name' placeholder='name' onChange={handleInput} className="signup-input" />
                        <input type='email' name='email' placeholder='email' onChange={handleInput} className="signup-input" />

                        {/* 👁️ Password field with toggle */}
                       <div className="password-wrapper">
    <input
        type={showPassword ? "text" : "password"}
        name='password'
        placeholder='password'
        onChange={handleInput}
        className="signup-input"
    />
    <span
        onClick={() => setShowPassword(!showPassword)}
        className="password-toggle-icon"
    >
        {showPassword ? <FaEye /> : <FaEyeSlash />}
    </span>
</div>


                        <p className="redirect">already have a account ? <a href='/Login' className="signup-link">Login</a></p>
                    </div>
                    <button className="signup-btn">Signup</button>
                </form>
            </div>
        </div>
    )
}

export default Signup
