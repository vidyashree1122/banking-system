import React from 'react'
import axios from 'axios';
import  { useState } from 'react'
import { toast } from 'react-toastify';

const AccountCard = ({ acc }) => {
    console.log(acc)
    let [type, setType] = useState('');

    let [form, setForm] = useState({
        amount: "",
        description: "",
        accountNo: "",
        reciverName: ""
    })

    let handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value })
    }
    let handleDeposit = () => {

        // Update the Balance
        let updatedBalance=Number(acc.InitialBalanace)+Number(form.amount);
        
        // Updating the balance in db.json
        axios.patch(`http://localhost:3000/accounts/${acc.id}`,{
            InitialBalanace:updatedBalance
        })

        // Creating a new deposit Transaction
        axios.post(`http://localhost:3000/trasactions`,{
            accountId:acc.id,
            accountName:acc.AccName,
            amount:form.amount,
            description:form.description,
            type:"Deposit",
            date:new Date().toLocaleString()
        })

        // Displaying the toast message

        toast.success("Deposited Successfully");

        // Reloding the page 
        setTimeout(()=>{
            window.location.reload()
        },2000)
    }

     let handleWithdraw = () => {

        let updatedBalance=Number(acc.InitialBalanace)-Number(form.amount);

        axios.patch(`http://localhost:3000/accounts/${acc.id}`,{
            InitialBalanace:updatedBalance
        })

        axios.post(`http://localhost:3000/transactions`,{
            accountId:acc.id,
            accountName:acc.AccName,
            amount:form.amount,
            description:form.description,
            type:"Withdraw",
            date:new Date().toLocaleString()
        })

        toast.success("Withdraw Successfully");


        setTimeout(()=>{
            window.location.reload()
        },2000)
    }


    let handleTransfer = async() => {
    try {
    let senderBalance=Number(acc.InitialBalanace)-Number(form.amount);

    await axios.patch(`http://localhost:3000/accounts/${acc.id}`,{
        InitialBalanace:senderBalance
    });

let receiverAccount=await axios.get(`http://localhost:3000/accounts/${form.accountNo}`)

let receiverBalance=Number(receiverAccount.data.InitialBalanace)+Number(form.amount);

    await axios.patch(`http://localhost:3000/accounts/${form.accountNo}`,{
        InitialBalanace:receiverBalance
    })

    await axios.post(`http://localhost:3000/trasactions`,{

        accountName: acc.AccName,
        fromAccountNo: acc.id,
        fromAccountName: acc.AccName,
        toAccountNo: form.accountNo,
        toAccountName: form.reciverName,
        amount: form.amount,
        description: form.description,
        type: "Transfer",
        date: new Date().toLocaleString()
    })

    toast.success("Money Transfer Successfully");

    setTimeout(()=>{
        window.location.reload()
    },3000)
}
catch (error) {
    console.error("Error occurred while transferring money:", error);
    toast.error("Failed to transfer money");
}
    }
    return (
        <div className="account-card">

            <h2>Account Name: {acc.AccName}</h2>
            <h2>Account Number: {acc.id}</h2>

            <p>Account Type: {acc.Acctype}</p>

            <h3>Balance :₹ {acc.InitialBalanace}</h3>

            <div className="card-buttons">

                 <button onClick={() => { setType('deposit') }}>Deposit</button>
                <button onClick={() => { setType('withdraw') }}>Withdraw </button>
                <button onClick={() => { setType('transfer') }}>Transfer</button>
                <button onClick={() => { setType('delete') }}>Delete</button>

            </div>

           {
                type === "deposit" && (
                    <>
                        <input type="number" placeholder='Enter Amount' name='amount' onChange={handleChange} />
                        <input type="text" placeholder='Enter Description' name='description' onChange={handleChange} />
                        <button onClick={handleDeposit}>Confirm Deposit</button>
                    </>
                )
            }
            {
                type === "withdraw" && (
                    <>
                        <input type="number" placeholder='Enter Amount' name='amount' onChange={handleChange} />
                        <input type="text" placeholder='Enter Description' name='description' onChange={handleChange} />

                        <button onClick={handleWithdraw}>Confirm Withdraw</button>
                    </>
                )
            }
            {
                type === "transfer" && (
                    <>   <input type="number" placeholder='Enter Amount' name='amount' onChange={handleChange} />
                        <input type="text" placeholder='Enter Description' name='description' onChange={handleChange} />
                        <input type="text" placeholder='Enter Account No' onChange={handleChange} name='accountNo' />
                        <input type="text" placeholder='Enter Reciver Name' onChange={handleChange} name='reciverName' />
                        <button onClick={handleTransfer}>Confirm Transfer</button>
                    </>
                )
            }
            {
                type === "delete" && (
                    <>
                        <button>Confirm Delete</button>
                    </>
                )
            }             

        </div>
    )
}


export default AccountCard