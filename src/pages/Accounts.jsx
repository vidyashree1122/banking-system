import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'
import AccountCard from '../AccountFolder/AccountCard';

const Accounts = () => {
  let [accounts, setAccounts] = useState([]);

  let location = useLocation();

  useEffect(() => {
    axios.get(`http://localhost:3000/accounts`)
      .then((res) => {
        console.log(res.data)
        setAccounts(res.data)
      })
  }, [location.pathname])
  return (
    <section className="accounts-container">
      {
        location.pathname !== "/acccounts/createAccount" && (
          <>
            <aside className="accounts-header">
              <button><NavLink to='/acccounts/createAccount'>Create Account</NavLink></button>
            </aside>
            <aside className="accounts-card">
              {
                accounts.map((acc) => {
                  console.log(acc)
                  return (
                    <AccountCard acc={acc} />
                  )
                })
              }
            </aside>
          </>
        )
      }

      <Outlet />
    </section>
  )
}

export default Accounts