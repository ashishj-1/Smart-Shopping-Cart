import React from "react";
import { useNavigate } from "react-router-dom";

export default function CheckoutConfirmation() {
  const navigate = useNavigate();
  return (
    <div className="checkout-confirm">
      <h2>Order Placed Successfully!</h2>
      <p>Thank you for shopping with us. Your order has been received.</p>
      <button className="continue-btn" onClick={() => navigate("/")}>Continue Shopping</button>
    </div>
  );
}