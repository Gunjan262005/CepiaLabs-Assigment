import React from "react";
import { NavLink, useNavigate } from "react-router-dom";

export default function NavBar() {
  const navigate = useNavigate();

  return (
    <nav className="navbar">
      <div className="nav-left">
        <NavLink to="/dashboard" className="brand">My Dashboard</NavLink>
      </div>

      <div className="nav-right">
        <NavLink to="/dashboard" className={({isActive}) => isActive ? "navlink active" : "navlink"}>Home</NavLink>
        <NavLink to="/dashboard/profile" className={({isActive}) => isActive ? "navlink active" : "navlink"}>Profile</NavLink>
        <NavLink to="/dashboard/settings" className={({isActive}) => isActive ? "navlink active" : "navlink"}>Settings</NavLink>
        <button className="nav-logout" onClick={() => navigate("/login")}>Logout</button>
      </div>
    </nav>
  );
}
