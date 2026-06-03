import axios from 'axios'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast, ToastContainer } from 'react-toastify'
import api from '../../utils/api'

const Login = () => {
    let [email, setEmail] = useState('')
    let [password, setpassword] = useState('')
    let navigate = useNavigate();

    let handleEmail = (e) => {
      setEmail(e.target.value);
    }
     let handlepassword = (e) => {
      setpassword(e.target.value);
    }
    let handleSubmit = (e) => {
      e.preventDefault();
      console.log(email, password)
      api.get("/register")
      .then((res) => {
        console.log(res.data)
        let user=res.data.find((val)=> {
          return val.email === email && val.password === password
      })
        if(user){
          toast.success("login Successful")
          localStorage.setItem('user',JSON.stringify(user))
          setTimeout(() => {
            navigate('/')
            
          },2000)
        
        }
        else{
          toast.success(" Invalid user")
        }
      })
    }
  
  return (
    <div>
    <form onSubmit={handleSubmit}>
            <ToastContainer />
            <fieldset>
                <legend>Login</legend>
                
                <label htmlFor="email">Enter Email:</label>
                <input type="email" id='email' name='email'value={email} onChange={handleEmail}  placeholder='Enter Email:' /><br /><br />

                <label htmlFor="password">Enter Password:</label>
                <input type="password" id='password' name='password' value={password} onChange={handlepassword}  placeholder='Enter Password:' /><br /><br />
 
                <button>Submit</button>
                <button  type="reset">Reset</button>
            </fieldset>
        </form>
        </div>
  )
}

export default Login
