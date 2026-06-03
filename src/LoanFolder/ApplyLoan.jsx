import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const ApplyLoan = () => {
  const navigate = useNavigate();

  const [customerName, setCustomerName] = useState("");
  const [loanType, setLoanType] = useState("");
  const [amount, setAmount] = useState("");

  const loanDetails = {
    "Home Loan": {
      interestRate: 8.5,
      maxAmount: 5000000,
      tenure: "20 Years",
    },
    "Car Loan": {
      interestRate: 9,
      maxAmount: 1500000,
      tenure: "7 Years",
    },
    "Gold Loan": {
      interestRate: 7,
      maxAmount: 1000000,
      tenure: "3 Years",
    },
    "Education Loan": {
      interestRate: 8,
      maxAmount: 2000000,
      tenure: "10 Years",
    },
    "Personal Loan": {
      interestRate: 11,
      maxAmount: 500000,
      tenure: "5 Years",
    },
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!customerName || !loanType || !amount) {
      toast.error("Please fill all fields");
      return;
    }

    const loanData = {
      customerName,
      loanType,
      amount,
      interestRate: loanDetails[loanType].interestRate,
      tenure: loanDetails[loanType].tenure,
      status: "Pending",
    };

    try {
      await axios.post(
        "http://localhost:3000/loans",
        loanData
      );

      toast.success("Loan Applied Successfully");

      setCustomerName("");
      setLoanType("");
      setAmount("");

      setTimeout(() => {
        navigate("/loans");
      }, 1500);

    } catch (err) {
      console.log(err);
      toast.error("Loan Application Failed");
    }
  };

  return (
    <section className="apply-loan-container">
      <h2>Apply For Loan</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Customer Name"
          value={customerName}
          onChange={(e) =>
            setCustomerName(e.target.value)
          }
        />

        <br />
        <br />

        <select
          value={loanType}
          onChange={(e) =>
            setLoanType(e.target.value)
          }
        >
          <option value="">
            Select Loan Type
          </option>

          <option value="Home Loan">
            Home Loan
          </option>

          <option value="Car Loan">
            Car Loan
          </option>

          <option value="Gold Loan">
            Gold Loan
          </option>

          <option value="Education Loan">
            Education Loan
          </option>

          <option value="Personal Loan">
            Personal Loan
          </option>
        </select>

        <br />
        <br />

        {loanType && (
          <div className="loan-info">
            <h3>Loan Details</h3>

            <p>
              Interest Rate :
              {" "}
              {loanDetails[loanType].interestRate}%
            </p>

            <p>
              Maximum Amount :
              {" "}
              ₹
              {loanDetails[
                loanType
              ].maxAmount.toLocaleString()}
            </p>

            <p>
              Tenure :
              {" "}
              {loanDetails[loanType].tenure}
            </p>
          </div>
        )}

        <br />

        <input
          type="number"
          placeholder="Loan Amount"
          value={amount}
          onChange={(e) =>
            setAmount(e.target.value)
          }
        />

        <br />
        <br />

        <button type="submit">
          Apply Loan
        </button>
      </form>
    </section>
  );
};

export default ApplyLoan;