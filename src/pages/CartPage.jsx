import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { updateQuantity, removeFromCart, clearCart } from "../store/cartSlice";
import { useNavigate } from "react-router-dom";
import { useUser } from "../UserContext.jsx";

export default function CartPage() {
  const { items, totalPrice, totalItems } = useSelector(state => state.cart);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useUser();

  const handleCheckout = () => {
    dispatch(clearCart());
    navigate("/checkout");
  };

  return (
    <div className="cart-page">
      <h2>{user.username}'s Cart</h2>
      {items.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <table className="cart-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Price</th>
                <th>Quantity</th>
                <th>Total</th>
                <th>Remove</th>
              </tr>
            </thead>
            <tbody>
              {items.map(item => (
                <tr key={item.productId}>
                  <td>{item.name}</td>
                  <td>${item.price}</td>
                  <td>
                    <input
                      type="number"
                      min="1"
                      value={item.quantity}
                      onChange={e =>
                        dispatch(
                          updateQuantity({
                            productId: item.productId,
                            quantity: Number(e.target.value)
                          })
                        )
                      }
                      className="qty-input"
                    />
                  </td>
                  <td>${item.price * item.quantity}</td>
                  <td>
                    <button className="remove-btn" onClick={() => dispatch(removeFromCart(item.productId))}>
                      ❌
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="cart-summary">
            <strong>Total Items: {totalItems} | Total Price: ${totalPrice}</strong>
          </div>
          <button className="checkout-btn" onClick={handleCheckout}>Checkout</button>
        </>
      )}
    </div>
  );
}