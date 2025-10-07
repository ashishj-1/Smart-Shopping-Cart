import React from "react";
import { useSelector } from "react-redux";

export default function CartSummary() {
  const { totalItems, totalPrice } = useSelector(state => state.cart);
  return (
    <div className="cart-summary-bar">
      🛒 Items: {totalItems} | Total: ${totalPrice}
    </div>
  );
}