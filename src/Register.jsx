import React, { useState, useMemo } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Register.css";

/* ===== ICON IMPORTS ===== */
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

/* =========================================================
   FLOATING ICON FIELD (STABLE / MEMOIZED / NON-JITTER)
   ========================================================= */
const FloatingIcons = React.memo(() => {

  const iconsData = useMemo(() => {

    return Array.from({ length: 50 }).map((_, i) => {

      const Icon =
        icons[Math.floor(Math.random() * icons.length)];

      return {
        id: i,
        Icon,
        style: {
          left: Math.random() * 100 + "%",
          top: Math.random() * 100 + "%",
          fontSize: 18 + Math.random() * 28,
          animationDuration: 12 + Math.random() * 20 + "s",
          animationDelay: Math.random() * 10 + "s",
          color: ["#ff8c00", "#ffffff", "#0a3d62"][
            Math.floor(Math.random() * 3)
          ]
        }
      };
    });

  }, []); // ← generate once only

  return (
    <div className="floating-icons">
      {iconsData.map(({ Icon, style, id }) => (
        <Icon key={id} className="icon" style={style} />
      ))}
    </div>
  );
});

/* =========================================================
   MAIN COMPONENT
   ========================================================= */
export default function Register() {

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  const nav = useNavigate();

  const register = async () => {
    await axios.post(
      "http://localhost:5000/api/register",
      form
    );
    alert("Registered successfully");
    nav("/login");
  };

  return (
    <div className="register-page">

      <FloatingIcons />

      <div className="register-card">
        <h2>Create Account</h2>

        <input
          placeholder="Name"
          onChange={e =>
            setForm({
              ...form,
              name: e.target.value
            })
          }
        />

        <input
          placeholder="Email"
          onChange={e =>
            setForm({
              ...form,
              email: e.target.value
            })
          }
        />

        <input
          type="password"
          placeholder="Password"
          onChange={e =>
            setForm({
              ...form,
              password: e.target.value
            })
          }
        />

        <button onClick={register}>
          Register
        </button>

        <p onClick={() => nav("/login")}>
          Already registered? Login here
        </p>
      </div>
    </div>
  );
}
