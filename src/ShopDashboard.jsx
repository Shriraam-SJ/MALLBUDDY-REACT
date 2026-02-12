import React, { useState, useEffect, useMemo } from "react";
import axios from "axios";
import "./shopdashboard.css";

/* ===== ICON IMPORTS ===== */
import {
  FaShoppingBag,
  FaShoppingCart,
  FaStore,
  FaTags,
  FaBoxOpen,
  FaCashRegister
} from "react-icons/fa";

import { MdLocalMall, MdStorefront } from "react-icons/md";

/* ===== ICON POOL ===== */
const icons = [
  FaShoppingBag,
  FaShoppingCart,
  FaStore,
  FaTags,
  FaBoxOpen,
  FaCashRegister,
  MdLocalMall,
  MdStorefront
];

/* ===== FLOATING ICON FIELD ===== */
function FloatingIcons() {

  const iconsData = useMemo(() => {
    return Array.from({ length: 50 }).map((_, i) => {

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
export default function ShopDashboard() {

  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({
    name: "",
    price: "",
    category: "",
    floor: ""
  });

  const [search, setSearch] = useState("");
  const [editId, setEditId] = useState(null);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, []);

  const fetchProducts = async () => {
    const res = await axios.get(
      "http://localhost:5000/api/products"
    );
    setProducts(res.data);
  };

  const fetchCategories = async () => {
    const res = await axios.get(
      "http://localhost:5000/api/categories"
    );
    setCategories(res.data);
  };

  const handleSubmit = async () => {

    if (!form.name || !form.price ||
        !form.category || !form.floor) {
      alert("Fill all fields");
      return;
    }

    const payload = {
      ...form,
      price: Number(form.price)
    };

    if (editId) {
      await axios.put(
        `http://localhost:5000/api/products/${editId}`,
        payload
      );
      setEditId(null);
    } else {
      await axios.post(
        "http://localhost:5000/api/products",
        payload
      );
    }

    setForm({
      name: "",
      price: "",
      category: "",
      floor: ""
    });

    fetchProducts();
  };

  const handleDelete = async (id) => {
    await axios.delete(
      `http://localhost:5000/api/products/${id}`
    );
    fetchProducts();
  };

  const handleEdit = (p) => {
    setEditId(p._id);
    setForm({
      name: p.name,
      price: p.price,
      category: p.category,
      floor: p.floor
    });
  };

  const filteredProducts = useMemo(() => {
    return products.filter(p =>
      (p.name + p.category + p.floor)
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  }, [products, search]);

  return (
    <div className="shop-page">

      <FloatingIcons />

      <div className="shop-container">

        <h2>Shop Dashboard</h2>

        {/* ===== SEARCH ===== */}
        <input
          className="search"
          placeholder="Search products..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />

        {/* ===== FORM PANEL ===== */}
        <div className="shop-card">

          <h3>
            {editId ? "Edit Product" : "Add Product"}
          </h3>

          <div className="form-row">

            <input
              placeholder="Name"
              value={form.name}
              onChange={e =>
                setForm({ ...form, name: e.target.value })
              }
            />

            <input
              type="number"
              placeholder="Price"
              value={form.price}
              onChange={e =>
                setForm({ ...form, price: e.target.value })
              }
            />

            <select
              value={form.category}
              onChange={e =>
                setForm({
                  ...form,
                  category: e.target.value
                })
              }
            >
              <option value="">
                Select Category
              </option>

              {categories.map(c => (
                <option key={c._id} value={c.name}>
                  {c.name}
                </option>
              ))}
            </select>

            <input
              placeholder="Floor"
              value={form.floor}
              onChange={e =>
                setForm({ ...form, floor: e.target.value })
              }
            />

            <button onClick={handleSubmit}>
              {editId ? "Update" : "Add"} Product
            </button>

          </div>
        </div>

        {/* ===== TABLE PANEL ===== */}
        <div className="shop-card">

          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Price</th>
                <th>Category</th>
                <th>Floor</th>
                <th>Edit</th>
                <th>Delete</th>
              </tr>
            </thead>

            <tbody>
              {filteredProducts.map(p => (
                <tr key={p._id}>
                  <td>{p.name}</td>
                  <td>₹{p.price}</td>
                  <td>{p.category}</td>
                  <td>{p.floor}</td>

                  <td>
                    <button onClick={() => handleEdit(p)}>
                      Edit
                    </button>
                  </td>

                  <td>
                    <button
                      onClick={() =>
                        handleDelete(p._id)
                      }
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>

          </table>

        </div>

      </div>
    </div>
  );
}
