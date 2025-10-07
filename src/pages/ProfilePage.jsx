import React, { useState } from "react";
import { useUser } from "../UserContext.jsx";

export default function ProfilePage() {
  const { user, setUser } = useUser();
  const [form, setForm] = useState(user);

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = e => {
    e.preventDefault();
    setUser(form);
    alert("Profile updated!");
  };

  return (
    <div className="profile-page">
      <h2>Profile</h2>
      <form className="profile-form" onSubmit={handleSubmit}>
        <label>
          Username:
          <input name="username" value={form.username} onChange={handleChange} />
        </label>
        <label>
          Email:
          <input name="email" value={form.email} onChange={handleChange} />
        </label>
        <label>
          Address:
          <input name="address" value={form.address} onChange={handleChange} />
        </label>
        <button type="submit" className="save-btn">Save</button>
      </form>
    </div>
  );
}