import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

export default function UserDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    async function fetchUser() {
      try {
        setLoading(true);
        setError(null);
        const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
        if (!res.ok) throw new Error("User not found");
        const data = await res.json();
        if (!cancelled) setUser(data);
      } catch (err) {
        if (!cancelled) setError(err.message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    fetchUser();
    return () => { cancelled = true; };
  }, [id]);

  return (
    <div className="centered">
      <div className="card wide">
        <button className="back-btn" onClick={() => navigate(-1)}>← Go Back</button>

        {loading && <p className="loading">Loading user...</p>}
        {error && <p className="error">{error}</p>}

        {!loading && user && (
          <>
            <h2>{user.name}</h2>
            <p><strong>Username:</strong> {user.username}</p>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>Phone:</strong> {user.phone}</p>
            <p><strong>Website:</strong> <a href={`http://${user.website}`} target="_blank" rel="noreferrer">{user.website}</a></p>
            <p><strong>Company:</strong> {user.company?.name}</p>
            <p><strong>Address:</strong> {user.address?.suite}, {user.address?.street}, {user.address?.city} - {user.address?.zipcode}</p>
          </>
        )}
      </div>
    </div>
  );
}
