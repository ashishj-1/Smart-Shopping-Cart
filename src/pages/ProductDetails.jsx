import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import productsData from "../products";
import { useSelector, useDispatch } from "react-redux";
import { addToCart, removeFromCart } from "../store/cartSlice";

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = productsData.find(p => p.productId === Number(id));
  const { items } = useSelector(state => state.cart);
  const dispatch = useDispatch();
  const inCart = items.some(i => i.productId === product.productId);

  if (!product) {
    return <div>Product not found</div>;
  }

  return (
    <div className="details-page">
      <button onClick={() => navigate(-1)} className="back-btn">Go Back</button>
      <div className="details-card">
        <img src={product.image} alt={product.name} className="details-img" />
        <div>
          <h2>{product.name}</h2>
          <p>{product.description}</p>
          <div className="details-price">${product.price}</div>
          {inCart ? (
            <button onClick={() => dispatch(removeFromCart(product.productId))} className="remove-btn">
              Remove from Cart
            </button>
          ) : (
            <button onClick={() => dispatch(addToCart(product))} className="add-btn">
              Add to Cart
            </button>
          )}
        </div>
      </div>
    </div>
  );
}