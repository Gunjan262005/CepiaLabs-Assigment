import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [name, setName] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    // simple demo: after "login", navigate to dashboard
    // you could add real auth here
    navigate("/dashboard");
  };

  return (
    <div className="centered">
      <div className="card">
        <h2>Login</h2>
        <form onSubmit={handleLogin}>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your name (optional)"
            className="input"
          />
          <button className="btn" type="submit">Login</button>
        </form>
      </div>
    </div>
  );
}
