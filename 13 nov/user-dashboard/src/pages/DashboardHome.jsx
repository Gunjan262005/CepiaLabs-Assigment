import React from "react";
import { Link } from "react-router-dom";

export default function DashboardHome() {
  // small example list of users - in real app you would fetch
  const sampleUsers = [
    { id: 1, name: "Leanne Graham" },
    { id: 2, name: "Ervin Howell" },
    { id: 3, name: "Clementine Bauch" },
  ];

  return (
    <div className="card">
      <h2>Dashboard</h2>
      <p>Welcome to your dashboard. Click a user to view details (dynamic route):</p>

      <ul className="user-list">
        {sampleUsers.map((u) => (
          <li key={u.id}>
            <Link to={`/user/${u.id}`} className="link">{u.name} (view)</Link>
          </li>
        ))}
      </ul>

      <p style={{marginTop:16}}>
        Quick links:
        <br />
        <Link to="profile" className="small-link">Profile</Link> •{" "}
        <Link to="settings" className="small-link">Settings</Link>
      </p>
    </div>
  );
}
