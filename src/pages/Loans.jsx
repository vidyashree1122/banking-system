import axios from "axios";
import React, { useEffect, useState } from "react";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import LoanCard from "../LoanFolder/LoanCard";

const Loans = () => {
  const [loans, setLoans] = useState([]);

  const location = useLocation();

  useEffect(() => {
    axios
      .get("http://localhost:3000/loans")
      .then((res) => {
        setLoans(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, [location.pathname]);

  return (
    <section className="loans-container">
      {location.pathname !== "/loans/applyLoan" && (
        <>
          <aside className="loans-header">
            <button>
              <NavLink to="/loans/applyLoan">
                Apply Loan
              </NavLink>
            </button>
          </aside>

          <aside className="loan-cards">
            {loans.map((loan) => (
              <LoanCard key={loan.id} loan={loan} />
            ))}
          </aside>
        </>
      )}

      <Outlet />
    </section>
  );
};

export default Loans;