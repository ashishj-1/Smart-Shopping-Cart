import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { addToCart, removeFromCart } from "../store/cartSlice";

export default function ProductCard({ product, onClick }) {
  const { items } = useSelector((state) => state.cart);
  const dispatch = useDispatch();
  const inCart = items.some((i) => i.productId === product.productId);

  return (
    <div className="product-card" onClick={onClick}>
      <img src={product.image} alt={product.name} className="card-img" />
      <h3>{product.name}</h3>
      <p>${product.price}</p>
      <button
        className={inCart ? "remove-btn" : "add-btn"}
        onClick={(e) => {
          e.stopPropagation();
          if (inCart) {
            dispatch(removeFromCart(product.productId));
          } else {
            dispatch(addToCart(product));
          }
        }}
      >
        {inCart ? "Remove from Cart" : "Add to Cart"}
      </button>
    </div>
  );
}