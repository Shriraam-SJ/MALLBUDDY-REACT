import React, { useState, useMemo } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./login.css";

import {
  FaShoppingBag,
  FaShoppingCart,
  FaStore,
  FaTags,
  FaCreditCard,
  FaGift,
  FaBoxOpen,
  FaReceipt,
  FaCashRegister
} from "react-icons/fa";

import { MdLocalMall, MdStorefront } from "react-icons/md";
import { RiShoppingBasket2Fill } from "react-icons/ri";

export default function Login() {

  const [form, setForm] = useState({ email: "", password: "" });
  const nav = useNavigate();

  const login = async () => {
    try {
      const res = await axios.post(
        "http://localhost:5000/api/login",
        form
      );

      if (res.data.role === "admin") nav("/admin");
      else if (res.data.role === "shop") nav("/shop");
      else if (res.data.role === "customer") nav("/customer");
      else alert("Invalid Credentials");

    } catch (error) {
      console.error("Login error:", error);
      alert("Network error or server unavailable.");
    }
  };

  /* ===== ICON POOL ===== */
  const icons = [
    FaShoppingBag,
    FaShoppingCart,
    FaStore,
    FaTags,
    FaCreditCard,
    FaGift,
    FaBoxOpen,
    FaReceipt,
    FaCashRegister,
    MdLocalMall,
    MdStorefront,
    RiShoppingBasket2Fill
  ];

  /* ===== GENERATE ICON FIELD ONCE ===== */
  const iconsData = useMemo(() => {

    return Array.from({ length: 50 }).map((_, i) => {

      const Icon =
        icons[Math.floor(Math.random() * icons.length)];

      const style = {
        left: Math.random() * 100 + "%",
        top: Math.random() * 100 + "%",
        fontSize: 20 + Math.random() * 30,
        animationDuration: 12 + Math.random() * 20 + "s",
        animationDelay: Math.random() * 10 + "s",
        color: ["#ff8c00", "#ffffff", "#0a3d62"][
          Math.floor(Math.random() * 3)
        ]
      };

      return { Icon, style, id: i };
    });

  }, []); // ← runs only once

  /* ===== FLOATING ICON COMPONENT ===== */
  const FloatingIcons = () => (
    <div className="floating-icons">
      {iconsData.map(({ Icon, style, id }) => (
        <Icon key={id} className="icon" style={style} />
      ))}
    </div>
  );

  return (
    <div className="login-page">

      <FloatingIcons />

      <div className="login-card">
        <h2>MallBuddy Login</h2>

        <input
          placeholder="Email"
          onChange={e =>
            setForm({ ...form, email: e.target.value })
          }
        />

        <input
          type="password"
          placeholder="Password"
          onChange={e =>
            setForm({ ...form, password: e.target.value })
          }
        />

        <button onClick={login}>Login</button>

        <p onClick={() => nav("/register")}>
          Not registered? Register here
        </p>
      </div>
    </div>
  );
}
