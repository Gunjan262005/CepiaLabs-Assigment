"use client";

import { useState } from "react";

export default function Home() {
  const [username, setUsername] = useState("");
  const [userData, setUserData] = useState<any>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchUser = async () => {
    if (!username) return;
    setLoading(true);
    setError("");
    setUserData(null);

    try {
      const res = await fetch(`https://api.github.com/users/${username}`);

      if (res.status === 404) {
        setError("❌ User not found!");
        setLoading(false);
        return;
      }

      const data = await res.json();
      setUserData(data);
    } catch (err) {
      setError("Something went wrong");
    }

    setLoading(false);
  };

  return (
    <div
      style={{
        backgroundColor: "#ffffff",
        minHeight: "100vh",
        color: "#000",
        fontFamily: "Poppins, sans-serif",
        paddingTop: "40px",
        textAlign: "center",
      }}
    >
      {/* HEADING */}
      <h1
        style={{
          fontSize: "42px",
          fontWeight: "bold",
          color: "#1a73e8",
          textShadow: "0 0 15px rgba(26,115,232,0.5)",
          marginBottom: "40px",
        }}
      >
        GitHub Profile Fetcher
      </h1>

      {/* SEARCH BOX */}
      <div
        style={{
          backgroundColor: "#f3f4f6",
          width: "750px",
          margin: "0 auto",
          padding: "20px",
          borderRadius: "15px",
          boxShadow: "0px 0px 20px rgba(0,0,0,0.1)",
          display: "flex",
          gap: "12px",
        }}
      >
        <input
          type="text"
          placeholder="Enter GitHub Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={{
            flex: 1,
            padding: "12px 15px",
            fontSize: "17px",
            borderRadius: "10px",
            border: "1px solid #d1d5db",
            color: "#000",
            outline: "none",
          }}
        />

        <button
          onClick={fetchUser}
          style={{
            backgroundColor: "#1a73e8",
            color: "white",
            border: "none",
            padding: "12px 20px",
            borderRadius: "10px",
            fontSize: "17px",
            cursor: "pointer",
          }}
        >
          Search
        </button>
      </div>

      {/* Loading */}
      {loading && (
        <p style={{ marginTop: "20px", fontSize: "18px", color: "#1a73e8" }}>
          Fetching...
        </p>
      )}

      {/* Error */}
      {error && (
        <p style={{ marginTop: "20px", fontSize: "18px", color: "red" }}>
          {error}
        </p>
      )}

      {/* USER CARD */}
      {userData && (
        <div
          style={{
            backgroundColor: "#e8f0fe",
            width: "380px",
            margin: "40px auto",
            padding: "25px",
            borderRadius: "15px",
            boxShadow: "0px 0px 20px rgba(0,0,0,0.15)",
            textAlign: "center",
          }}
        >
          <img
            src={userData.avatar_url}
            alt="avatar"
            style={{
              width: "120px",
              height: "120px",
              borderRadius: "50%",
              border: "4px solid #1a73e8",
              marginBottom: "15px",
            }}
          />

          <h2 style={{ fontSize: "26px", fontWeight: "bold", marginBottom: "10px" }}>
            {userData.name || userData.login}
          </h2>

          <p style={{ color: "#555", marginBottom: "10px" }}>
            {userData.bio || "No bio available"}
          </p>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginTop: "15px",
              fontSize: "17px",
            }}
          >
            <p>
              <strong>Repos:</strong> {userData.public_repos}
            </p>
            <p>
              <strong>Followers:</strong> {userData.followers}
            </p>
          </div>

          {userData.location && (
            <p
              style={{
                marginTop: "15px",
                color: "#1a73e8",
                fontSize: "16px",
              }}
            >
              📍 {userData.location}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
