import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";
import "./admincss.css";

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
    return Array.from({ length: 55 }).map((_, i) => {

      const Icon =
        icons[Math.floor(Math.random() * icons.length)];

      const style = {
        left: Math.random() * 100 + "%",
        top: Math.random() * 100 + "%",
        fontSize: 18 + Math.random() * 30,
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
export default function MallAdmin() {

  // ================= Shops =================
  const [shops, setShops] = useState([]);
  const [shopForm, setShopForm] = useState({
    shopName: "",
    email: "",
    password: ""
  });
  const [shopSearch, setShopSearch] = useState("");
  const [shopEditId, setShopEditId] = useState(null);

  // ================= Categories =================
  const [categories, setCategories] = useState([]);
  const [newCat, setNewCat] = useState("");
  const [editCatId, setEditCatId] = useState(null);
  const [editCatName, setEditCatName] = useState("");

  useEffect(() => {
    fetchShops();
    fetchCategories();
  }, []);

  const fetchShops = async () => {
    const res = await axios.get(
      "http://localhost:5000/api/shops"
    );
    setShops(res.data);
  };

  const fetchCategories = async () => {
    const res = await axios.get(
      "http://localhost:5000/api/categories"
    );
    setCategories(res.data);
  };

  // ================= CRUD =================
  const handleShopSubmit = async () => {
    if (shopEditId) {
      await axios.put(
        `http://localhost:5000/api/shops/${shopEditId}`,
        shopForm
      );
      setShopEditId(null);
    } else {
      await axios.post(
        "http://localhost:5000/api/shops",
        shopForm
      );
    }
    setShopForm({ shopName: "", email: "", password: "" });
    fetchShops();
  };

  const handleShopDelete = async (id) => {
    await axios.delete(
      `http://localhost:5000/api/shops/${id}`
    );
    fetchShops();
  };

  const handleCategoryAdd = async () => {
    if (!newCat) return;
    await axios.post(
      "http://localhost:5000/api/categories",
      { name: newCat }
    );
    setNewCat("");
    fetchCategories();
  };

  const handleCategoryDelete = async (id) => {
    await axios.delete(
      `http://localhost:5000/api/categories/${id}`
    );
    fetchCategories();
  };

  // ================= Filter =================
  const filteredShops = useMemo(() => {
    return shops.filter(s =>
      (s.shopName + s.email)
        .toLowerCase()
        .includes(shopSearch.toLowerCase())
    );
  }, [shops, shopSearch]);

  return (
    <div className="admin-page">

      <FloatingIcons />

      <div className="admin-container">

        <h2>Mall Admin Dashboard</h2>

        {/* ===== SHOP PANEL ===== */}
        <div className="admin-card">

          <h3>
            {shopEditId ? "Edit Shop" : "Add Shop"}
          </h3>

          <div className="form-row">
            <input
              placeholder="Shop Name"
              value={shopForm.shopName}
              onChange={e =>
                setShopForm({
                  ...shopForm,
                  shopName: e.target.value
                })
              }
            />

            <input
              placeholder="Email"
              value={shopForm.email}
              onChange={e =>
                setShopForm({
                  ...shopForm,
                  email: e.target.value
                })
              }
            />

            <input
              placeholder="Password"
              value={shopForm.password}
              onChange={e =>
                setShopForm({
                  ...shopForm,
                  password: e.target.value
                })
              }
            />

            <button onClick={handleShopSubmit}>
              {shopEditId ? "Update" : "Add"} Shop
            </button>
          </div>

          <input
            className="search"
            placeholder="Search shop..."
            onChange={e =>
              setShopSearch(e.target.value)
            }
          />

          <table>
            <thead>
              <tr>
                <th>Shop</th>
                <th>Email</th>
                <th>Edit</th>
                <th>Delete</th>
              </tr>
            </thead>

            <tbody>
              {filteredShops.map(s => (
                <tr key={s._id}>
                  <td>{s.shopName}</td>
                  <td>{s.email}</td>

                  <td>
                    <button
                      onClick={() => {
                        setShopEditId(s._id);
                        setShopForm(s);
                      }}
                    >
                      Edit
                    </button>
                  </td>

                  <td>
                    <button
                      onClick={() =>
                        handleShopDelete(s._id)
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

        {/* ===== CATEGORY PANEL ===== */}
        <div className="admin-card">

          <h3>Category Master</h3>

          <div className="form-row">
            <input
              placeholder="New Category"
              value={newCat}
              onChange={e =>
                setNewCat(e.target.value)
              }
            />

            <button onClick={handleCategoryAdd}>
              Add Category
            </button>
          </div>

          <ul className="category-list">
            {categories.map(c => (
              <li key={c._id}>
                {c.name}

                <button
                  onClick={() =>
                    handleCategoryDelete(c._id)
                  }
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>

        </div>

      </div>
    </div>
  );
}
