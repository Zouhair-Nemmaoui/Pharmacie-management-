import React from "react";
import { Link, useLocation } from "react-router-dom";
import { FiHome, FiBox, FiUsers, FiShoppingCart, FiSettings, FiSun, FiMoon } from "react-icons/fi";
import { getLinkStyle } from "./linkStyles";
import '../component.css';


export default function Sidbar({ dark = false, onToggleTheme }) {
  const loc = useLocation();

  return (
    <aside className="sid" style={{ background: dark ? "#1f5b3f" : "#2e8b57" }}>
      <div className="sid-header">
        <div className="sid-title"><i class="fa-solid fa-pills"></i> <span> Admin </span> </div>
        {typeof onToggleTheme === "function" && (
          <button onClick={onToggleTheme} className="sid-theme-btn">
            {dark ? <FiSun /> : <FiMoon />}
          </button>
        )}
      </div>

      <nav className="sid-nav">
        <Link to="/" style={getLinkStyle(loc.pathname, "/")}> <FiHome /> Dashboard</Link>
        <Link to="/medikamente" style={getLinkStyle(loc.pathname, "/medikamente")}> <FiBox /> Medikamente</Link>
        <Link to="/client" style={getLinkStyle(loc.pathname, "/client")}> <FiUsers /> Customers</Link>
        <Link to="/shop" style={getLinkStyle(loc.pathname, "/shop")}> <FiShoppingCart /> Sales</Link>
      </nav>
    </aside>
  );
}
