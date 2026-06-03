import React , {useEffect,useState} from 'react'
import axios from 'axios'
import api from '../../utils/api';


const Transactions = () => {
    let [transactions,setTransactions]=useState([]);

    useEffect(()=>{
      api.get("/trasactions")
      .then(res=>{
        setTransactions(res.data)
      })
    },[])
  return (
    <section className="transactions-container">
    <h2>Transactions Details</h2>

    <select>
      <option value="All">All</option>
      <option value="Deposit">Deposit</option>
      <option value="Withdraw">Withdraw</option>
      <option value="Transfer">Transfer</option>
    </select>

    <table border="1" cellPadding="10" cellSpacing="0">
      <thead>
        <tr>
          <td>Transaction ID</td>
          <td>Type</td>
          <td>Amount</td>
          <td>Account Name</td>

          <td>Description</td>
          <td>Date and time</td>

        </tr>
      </thead>
      <tbody>
        {transactions.map((item) => {
          return (
          <tr key={item.id}>
            <td>{item.id}</td>
            <td>{item.type}</td>
            <td>{item.amount}</td>
            <td>{item.accountName}</td>
            <td>{item.description}</td>
            <td>{item.date}</td>
          </tr>
        )})}

      </tbody>
    </table>
    </section>
  )
}

export default Transactions