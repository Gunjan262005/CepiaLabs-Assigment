export default function UserCard({ user, onClick }) {
  return (
    <div className="card" onClick={onClick}>
      <h3>{user.name}</h3>
      <p>{user.email}</p>
    </div>
  );
}
