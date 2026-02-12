import React, { useState, useEffect, useMemo } from "react";
import axios from "axios";
import "./customerDashboard.css";

/* ===== ICON IMPORTS ===== */
import {
  FaShoppingBag,
  FaShoppingCart,
  FaStore,
  FaTags,
  FaGift,
  FaBoxOpen
} from "react-icons/fa";

import { MdLocalMall } from "react-icons/md";

/* ===== ICON POOL ===== */
const icons = [
  FaShoppingBag,
  FaShoppingCart,
  FaStore,
  FaTags,
  FaGift,
  FaBoxOpen,
  MdLocalMall
];

/* ===== FLOATING ICON FIELD ===== */
function FloatingIcons() {

  const iconsData = useMemo(() => {
    return Array.from({ length: 55 }).map((_, i) => {

      const Icon =
        icons[Math.floor(Math.random() * icons.length)];

      const style = {
        left: Math.random() * 100 + "%",
        top: Math.random() * 100 + "%",
        fontSize: 18 + Math.random() * 28,
        animationDuration: 14 + Math.random() * 20 + "s",
        animationDelay: Math.random() * 10 + "s",
        color: ["#ff8c00", "#ffffff", "#0a3d62"][
          Math.floor(Math.random() * 3)
        ]
      };

      return { Icon, style, id: i };
    });
  }, []);

  return (
    <div className="floating-icons">
      {iconsData.map(({ Icon, style, id }) => (
        <Icon key={id} className="icon" style={style} />
      ))}
    </div>
  );
}

/* ===== MAIN COMPONENT ===== */
export default function CustomerDashboard() {

  const [category, setCategory] = useState("");
  const [categories, setCategories] = useState([]);
  const [minBudget, setMinBudget] = useState(0);
  const [maxBudget, setMaxBudget] = useState(100);
  const [combos, setCombos] = useState([]);

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    const res = await axios.get(
      "http://localhost:5000/api/categories"
    );
    setCategories(res.data);
  };

  const findCombos = async () => {

    if (!category)
      return alert("Select a category");

    if (maxBudget <= 0)
      return alert("Enter valid budget");

    const res = await axios.post(
      "http://localhost:5000/api/combo-engine",
      { category, minBudget, maxBudget }
    );

    setCombos(res.data);
  };

  return (
    <div className="customer-page">

      <FloatingIcons />

      <div className="customer-container">

        <h2>Find Best Combos</h2>

        {/* ===== SEARCH PANEL ===== */}
        <div className="combo-card">

          <select
            value={category}
            onChange={e =>
              setCategory(e.target.value)
            }
          >
            <option value="">
              Select Category
            </option>

            {categories.map(c => (
              <option
                key={c._id}
                value={c.name}
              >
                {c.name}
              </option>
            ))}
          </select>

          <input
            type="number"
            placeholder="Min Budget"
            value={minBudget}
            onChange={e =>
              setMinBudget(
                Number(e.target.value)
              )
            }
          />

          <input
            type="number"
            placeholder="Max Budget"
            value={maxBudget}
            onChange={e =>
              setMaxBudget(
                Number(e.target.value)
              )
            }
          />

          <button onClick={findCombos}>
            Find Combos
          </button>

        </div>

        {/* ===== COMBO RESULTS ===== */}
        {combos.length === 0 && (
          <p className="no-combos">
            No combos found
          </p>
        )}

        {combos.map((combo, i) => (
          <div key={i} className="combo-result">

            <h3>Combo {i + 1}</h3>

            {combo.items.map((p, j) => (
              <p key={j}>
                {p.name} – ₹{p.price} –
                <b> {p.shopName}</b> –
                Floor {p.floor}
              </p>
            ))}

            <div className="combo-total">
              Total = ₹{combo.total}
            </div>

          </div>
        ))}

      </div>
    </div>
  );
}
