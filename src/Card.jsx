import React, { useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./Card.css"

import { SiGooglepay, SiPhonepe, SiPaytm } from "react-icons/si";

function Card({ onSuccess }) {
  const [paymentMode, setPaymentMode] = useState("");
  const [upiApp, setUpiApp] = useState("");
  const [upiId, setUpiId] = useState("");
  const [validUpi, setValidUpi] = useState(false);
  const [shake, setShake] = useState(false);

  function handleUPIChange(e) {
    const value = e.target.value;
    setUpiId(value);

    // Loosened validation: Accept any input with at least 3 characters
    setValidUpi(value.length >= 3);
  }

  function proceedPay() {
    if (paymentMode === "") {
      toast.error("Select a payment method!");
      return;
    }

    if (paymentMode === "cod") {
      toast.success("Order placed! Pay on delivery.");
      if (onSuccess) onSuccess("Cash on Delivery");
      return;
    }

    if (paymentMode === "upi") {
      if (!upiApp) {
        toast.error("Select a UPI App");
        return;
      }

      if (!validUpi) {
        setShake(true);
        toast.error("Invalid UPI ID");
        setTimeout(() => setShake(false), 500);
        return;
      }

      toast.success("Payment Successful!");
      if (onSuccess) onSuccess(`UPI (${upiApp.toUpperCase()})`);
    }
  }

  return (
    <div className="upi-container">
      <ToastContainer autoClose={1000}
        position="top-center" />

      <h2 className="upi-title">Payment Options</h2>

      {/* Payment Mode Dropdown */}
      <div className="select-box">
        <label>Select Payment Method</label>
        <select
          className="dropdown"
          onChange={(e) => setPaymentMode(e.target.value)}
        >
          <option value="">Choose…</option>
          <option value="upi">UPI</option>
          <option value="cod">Cash on Delivery</option>
        </select>
      </div>

      {/* UPI Options */}
      {paymentMode === "upi" && (
        <div className="upi-section">

          {/* Dropdown for UPI Apps */}
          <label>Select UPI App</label>
          <select
            className="dropdown"
            onChange={(e) => setUpiApp(e.target.value)}
          >
            <option value="">Choose UPI App…</option>
            <option value="gpay">Google Pay</option>
            <option value="phonepe">PhonePe</option>
            <option value="paytm">Paytm</option>
          </select>

          {/* Show icon preview */}
          {upiApp && (
            <div className="upi-icon-preview">
              {upiApp === "gpay" && <SiGooglepay size={50} className="big-icon-gpay" />}
              {upiApp === "phonepe" && <SiPhonepe size={50} className="big-icon-phonepe" />}
              {upiApp === "paytm" && <SiPaytm size={50} className="big-icon-paytm" />}
            </div>
          )}

          {/* UPI ID Input Box */}
          <div className={`upi-input-box ${shake ? "shake" : ""}`}>
            <input
              className="upi-input"
              type="text"
              value={upiId}
              onChange={handleUPIChange}
              required
            />
            <label className={upiId ? "filled" : ""}>Enter UPI ID</label>

            {validUpi && <span className="valid-tick">✔</span>}
          </div>
        </div>
      )}

      {/* Pay Button */}
      <button className="upi-btn" onClick={proceedPay}>
        Proceed to Pay
      </button>
    </div>
  );
}

export default Card;
