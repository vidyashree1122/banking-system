import React from 'react'
import { NavLink, useNavigate } from 'react-router-dom'

const Navbar = () => {
  const navigate= useNavigate();
  let user = JSON.parse(localStorage.getItem('user'));

  let handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/')
  }


  return (
    <nav className="navbarContainer">
        <aside className="logo">
            <img src="https://static.vecteezy.com/system/resources/thumbnails/013/948/616/small/bank-icon-logo-design-vector.jpg" alt="" />
        </aside>
        <aside className="menu">
            <NavLink to="/">Home Page</NavLink>
            <NavLink to="/acccounts">Accounts</NavLink>
            <NavLink to="/loans">Loans</NavLink>
            <NavLink to="/transactions">Transactions</NavLink>
            <NavLink to="/deposits">Deposits</NavLink>

            {
              user?(
                <div className="userDta">
                  <p>Welcome, {user.username}</p>
                  <button onClick={handleLogout}>Logout</button>
                </div>
              ):(
                <>
                    <NavLink to="/login">Login</NavLink>
                    <NavLink to="/register">Register</NavLink>
                </>
              )
            }
            
        </aside>
    </nav>
  )
}

export default Navbar