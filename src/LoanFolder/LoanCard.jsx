import React from "react";

const LoanCard = ({ loan }) => {
  return (
    <div className="loan-card">
      <h2>{loan.loanType}</h2>

      <p>
        <strong>Customer Name:</strong>{" "}
        {loan.customerName}
      </p>

      <p>
        <strong>Loan Amount:</strong> ₹
        {loan.amount}
      </p>

      <p>
        <strong>Interest Rate:</strong>{" "}
        {loan.interestRate}%
      </p>

      <p>
        <strong>Status:</strong>{" "}
        {loan.status}
      </p>
    </div>
  );
};

export default LoanCard;