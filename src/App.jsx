import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './Layout'
import HomePage from './pages/HomePage'
import Accounts from './pages/Accounts'
import Loans from './pages/Loans'
import Transactions from './pages/Transactions'
import Deposits from './pages/Deposits'
import Login from './Auth/Login'
import Register from './Auth/Register'
import CreateAccount from './AccountFolder/CreateAccount'
import { ToastContainer } from 'react-toastify'
import ApplyLoan from './LoanFolder/ApplyLoan'

const App = () => {
    let router=createBrowserRouter([
        {
            path:"/",
            element:<Layout/>,
            children:[
                {
                    path:'/',
                    element:<HomePage/>,
                },
                {
                    path:'/acccounts',
                    element:<Accounts/>,
                    children:[
                        {
                            path:'/acccounts/CreateAccount',
                            element:<CreateAccount/>,

                        }
                    ]
                },
                {
                    path:'/loans',
                    element:<Loans/>,
                       children:[
                        {
                             path:'applyLoan',
                             element:<ApplyLoan/>
                        }
                 ]
                },
                {
                    path:'/transactions',
                    element:<Transactions/>,
                },
                {
                    path:'/deposits',
                    element:<Deposits/>,
                },
                {
                    path:'/login',
                    element:<Login/>,
                },
                {
                    path:'/register',
                    element:<Register/>,
                },

            ]
        }
    ])
  return (
    <div>
        <RouterProvider router={router}></RouterProvider>
        <ToastContainer />
    </div>
  )
}

export default App