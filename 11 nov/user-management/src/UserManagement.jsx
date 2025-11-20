import { useEffect, useState } from "react";
import "./App.css";
import UserCard from "./UserCard";

export default function UserManagement() {
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [posts, setPosts] = useState([]);
  const [search, setSearch] = useState("");
  const [loadingUsers, setLoadingUsers] = useState(true);
  const [loadingPosts, setLoadingPosts] = useState(false);

  // 1️⃣ Fetch all users
  useEffect(() => {
    async function fetchUsers() {
      try {
        const res = await fetch("https://jsonplaceholder.typicode.com/users");
        const data = await res.json();
        setUsers(data);
      } catch (err) {
        console.log(err);
      } finally {
        setLoadingUsers(false);
      }
    }
    fetchUsers();
  }, []);

  // 2️⃣ Fetch posts when a user is selected
  useEffect(() => {
    if (!selectedUser) return;

    async function fetchPosts() {
      setLoadingPosts(true);
      const res = await fetch(
        `https://jsonplaceholder.typicode.com/posts?userId=${selectedUser.id}`
      );
      const data = await res.json();
      setPosts(data);
      setLoadingPosts(false);
    }

    fetchPosts();
  }, [selectedUser]);

  // 3️⃣ Filter users using search
  const filteredUsers = users.filter((u) =>
    u.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <h1>User Management System</h1>

      {/* SEARCH BAR */}
      <input
        type="text"
        className="search"
        placeholder="Search users..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* USERS LIST */}
      {loadingUsers ? (
        <p className="loading">Loading users...</p>
      ) : (
        <div className="user-list">
          {filteredUsers.map((user) => (
            <UserCard
              key={user.id}
              user={user}
              onClick={() => setSelectedUser(user)}
            />
          ))}
        </div>
      )}

      {/* SELECTED USER INFO */}
      {selectedUser && (
        <div className="details">
          <h2>{selectedUser.name} - Details</h2>
          <p>Email: {selectedUser.email}</p>
          <p>City: {selectedUser.address.city}</p>

          <h3>User Posts</h3>
          {loadingPosts ? (
            <p className="loading">Loading posts...</p>
          ) : (
            posts.map((p) => (
              <div key={p.id} className="post-card">
                <h4>{p.title}</h4>
                <p>{p.body}</p>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
