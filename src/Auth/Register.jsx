import axios from 'axios'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast, ToastContainer } from 'react-toastify'

const Register = () => {
    let navigate = useNavigate()
    let [userData, setuserData] = useState({
        username: "",
        email: "",
        password: "",
        phNum: ""
    })

    let handleChange = (e) => {
        setuserData({ ...userData, [e.target.name]: e.target.value })
    }
    let handleSubmit = (e) => {
        e.preventDefault()
        console.log(userData)
        axios.post(`http://localhost:3000/register`, userData)
            .then((res) => {
                toast.success("User Register Successfully")
                setuserData({ username: "", email: "", password: "", phNum: "" })
                setTimeout(() => {
                    navigate('/login')
                },3000)

            }).catch((err) => {
                console.log(err)
                toast.error("User not Registered")
            })
    }
    return (
        <form onSubmit={handleSubmit}>
            <ToastContainer />
            <fieldset>
                <legend>Register</legend>
                <label htmlFor="username">Enter Username:</label>
                <input type="text" id='username' onChange={handleChange} name='username' placeholder='Enter Username:' /><br /><br />
                <label htmlFor="email">Enter Email:</label>
                <input type="email" id='email' name='email' onChange={handleChange} placeholder='Enter Email:' /><br /><br />

                <label htmlFor="password">Enter Password:</label>
                <input type="password" id='password' name='password' onChange={handleChange} placeholder='Enter Password:' /><br /><br />

                <label htmlFor="phNum">Enter Ph Number:</label>
                <input type="tel" minLength={10} maxLength={10} onChange={handleChange} id='phNum' name='phNum' placeholder='Enter phNum:' /><br /><br />

                <button>Submit</button>
                <button>Reset</button>
            </fieldset>
        </form>
    )
}

export default Register