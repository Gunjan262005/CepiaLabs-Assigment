import React from "react";
import { Outlet } from "react-router-dom";
import NavBar from "../components/NavBar";

export default function DashboardLayout() {
  return (
    <>
      <NavBar />
      <div className="container">
        {/* Nested routes will render here */}
        <Outlet />
      </div>
    </>
  );
}
