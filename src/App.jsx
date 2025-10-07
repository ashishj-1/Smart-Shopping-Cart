import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home.jsx";
import ProductDetails from "./pages/ProductDetails.jsx";
import CartPage from "./pages/CartPage.jsx";
import CheckoutConfirmation from "./pages/CheckoutConfirmation.jsx";
import ProfilePage from "./pages/ProfilePage.jsx";
import "./App.css";
import { useUser } from "./UserContext.jsx";

export default function App() {
  const { user } = useUser();

  return (
    <div className="app-container">
      <header className="header">
        <Link to="/" className="logo">🛒 SmartCart</Link>
        <nav>
          <Link to="/cart">Cart</Link>
          <Link to="/profile">{user.username || "Profile"}</Link>
        </nav>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutConfirmation />} />
          <Route path="/profile" element={<ProfilePage />} />
        </Routes>
      </main>
    </div>
  );
}