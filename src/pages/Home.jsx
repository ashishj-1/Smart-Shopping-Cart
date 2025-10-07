import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import productsData from "../products";
import ProductCard from "../components/ProductCard.jsx";
import CartSummary from "../components/CartSummary.jsx";
import { useUser } from "../UserContext.jsx";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();
  const { user } = useUser();

  useEffect(() => {
    setProducts(productsData);
  }, []);

  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="home-page">
      <h2>Welcome, {user.username}!</h2>
      <CartSummary />
      <input
        className="search-bar"
        placeholder="Search products..."
        value={search}
        onChange={e => setSearch(e.target.value)}
      />
      <div className="product-list">
        {filtered.map(p => (
          <ProductCard key={p.productId} product={p} onClick={() => navigate(`/product/${p.productId}`)} />
        ))}
      </div>
    </div>
  );
}