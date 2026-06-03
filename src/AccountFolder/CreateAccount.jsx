import axios from 'axios'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'

const CreateAccount = () => {
    let naviage=useNavigate()
    let [formData, setFormData] = useState({
        AccName: "",
        Acctype: "Savings",
        InitialBalanace: ""
    })

    let handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }
    let handleSubmit = (e) => {
        e.preventDefault();
        axios.post(`http://localhost:3000/accounts`, { ...formData, InitialBalanace: parseFloat(formData.InitialBalanace) })
            .then((res) => {
                console.log(res)
                toast.success("Account Created")
                setFormData({
                    AccName: "",
                    Acctype: "Savings",
                    InitialBalanace: ""
                })
                setTimeout(()=>{
                    naviage('/acccounts')
                },3000)
            }).catch((err) => {
                toast.error("Something Went Wrong")
            })

    }
    return (
        <section className="create-account">
            <aside className="create-account-header">
                <h2>Create Acoount</h2>
                <form onSubmit={handleSubmit}>
                    <label htmlFor="AccName">Enter Account Name:</label>
                    <input type="text" id='AccName' placeholder='Enter Account Name:' name='AccName' onChange={handleChange} />
                    <br /><br />
                    <label htmlFor="AccType">Select Account Type</label>
                    <select name="Acctype" id="Acctype" onChange={handleChange}>
                        <option value="Savings">Savings</option>
                        <option value="Current">Current</option> <option value="Credit">Credit</option>
                    </select>
                    <br /><br />
                    <label htmlFor="InitialBalanace">Initial Balanace:</label>
                    <input type="number" placeholder='Initial Balance' id='InitialBalanace' name='InitialBalanace' onChange={handleChange} />
                    <br /><br />
                    <button>Create Account</button>
                    <button>Reset</button>
                </form>
            </aside>
        </section>
    )
}

export default CreateAccount