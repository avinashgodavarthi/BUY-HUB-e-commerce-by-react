// import React from 'react'

// function Cart(props){
//     var result = props.cartdata

//     return(
//         <div>
//             {
//                 result.map((item)=>{
//                     return(
//                         <div>
//                             <h1>{item.title}</h1>
//                             <img src={item.image} alt="" />
//                              <p className="product-price">₹ {Math.floor(item.price * 80)}</p>

//                             <button>Remove</button>
//                         </div>
//                     )
//                 })
//             }

//         </div>
//     )
// }

// export default Cart


// styling//


import React, { useEffect, useState } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import "./Cart.css"
import Card from './Card';

function Cart({ cartdata, removeItem, onClose }) {

  const [result, setResult] = useState(cartdata);
  const [total, setTotal] = useState(0);
  const [showPayment, setShowPayment] = useState(false);
  const [showReceipt, setShowReceipt] = useState(false);
  const [paymentMode, setPaymentMode] = useState("");

  // Sync result with cart data + add qty
  useEffect(() => {
    const withQty = cartdata.map((item) => ({
      ...item,
      qty: item.qty ? item.qty : 1,   // default quantity = 1
    }));
    setResult(withQty);
  }, [cartdata]);

  // Increase quantity
  function increaseQty(id) {
    setResult(prev =>
      prev.map(item =>
        item.id === id ? { ...item, qty: item.qty + 1 } : item
      )
    );
  }

  // Decrease quantity
  function decreaseQty(id) {
    setResult(prev =>
      prev.map(item =>
        item.id === id ? { ...item, qty: item.qty > 1 ? item.qty - 1 : 1 } : item
      )
    );
  }

  function checkoutCart() {
    const sum = result.reduce((acc, item) => acc + item.price * 80 * item.qty, 0);
    setTotal(sum);
  }

  function checkoutPay() {
    setShowPayment(true);
  }

  function handlePaymentSuccess(mode) {
    const finalTotal = result.reduce((acc, item) => acc + item.price * 80 * item.qty, 0);
    setTotal(finalTotal);
    setPaymentMode(mode);
    setShowPayment(false);
    setShowReceipt(true);
  }

  function closeReceipt() {
    setShowReceipt(false);
    if (onClose) onClose();
  }

  return (
    <div>
      <ToastContainer />

      {/* Items */}
      {!showReceipt && (
        <>
          {result.length === 0 ? (
            <h3>No items in cart</h3>
          ) : (
            result.map((item) => (
              <div className="cart-item" key={item.id}>

                <img src={item.image} alt="" className="cart-img" />

                <div className="cart-info">
                  <h1>{item.title}</h1>
                  <p>₹ {Math.floor(item.price * 80)}</p>

                  {/* 👉 QUANTITY BUTTONS ADDED HERE 👈 */}
                  <div className="qty-box">
                    <button className="qty-btn" onClick={() => decreaseQty(item.id)}>−</button>
                    <span className="qty-number">{item.qty}</span>
                    <button className="qty-btn" onClick={() => increaseQty(item.id)}>+</button>
                  </div>
                </div>

                <button className="remove-btn" onClick={() => removeItem(item)}>
                  Remove
                </button>
              </div>
            ))
          )}

          {/* Checkout section */}
          {result.length > 0 && !showPayment && (
            <div className="checkout-area">
              <button onClick={checkoutCart} className="cart-btn">
                Buynow
              </button>

              {total > 0 && (
                <div className="total-box">
                  <h1>Total: ₹ {total}</h1>
                  <button onClick={checkoutPay} className="cart-btn">
                    Pay
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Payment box */}
          {showPayment && (
            <div className="payment-box">
              <Card onSuccess={handlePaymentSuccess} />
            </div>
          )}
        </>
      )}

      {/* Receipt section */}
      {showReceipt && (
        <div className="receipt-container">
          <div className="receipt-header">
            <h2 className="receipt-title">Order Receipt</h2>
            <p className="receipt-status">Payment Successful!</p>
          </div>

          <div className="receipt-body">
            <div className="receipt-items">
              {result.map((item) => (
                <div key={item.id} className="receipt-item">
                  <span>{item.title} (x{item.qty})</span>
                  <span>₹ {Math.floor(item.price * 80 * item.qty)}</span>
                </div>
              ))}
            </div>

            <div className="receipt-summary">
              <div className="receipt-row">
                <span>Payment Mode:</span>
                <span className="highlight">{paymentMode}</span>
              </div>
              <hr />
              <div className="receipt-row total">
                <span>Total Amount:</span>
                <span className="price">₹ {total}</span>
              </div>
            </div>
          </div>

          <button onClick={closeReceipt} className="cart-btn">
            Continue Shopping
          </button>
        </div>
      )}

    </div>
  );
}

export default Cart;
