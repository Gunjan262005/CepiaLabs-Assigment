type Props = {
  params: Promise<{ id: string }>;
};

async function getPost(id: string) {
  const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);

  if (!res.ok) throw new Error("Failed to fetch post");

  return res.json();
}

async function getUser(userId: number) {
  const res = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}`);

  if (!res.ok) throw new Error("Failed to fetch user");

  return res.json();
}

export default async function BlogDetails({ params }: Props) {
  const { id } = await params; // ✅ FIXED

  const post = await getPost(id);
  const user = await getUser(post.userId);

  return (
    <div style={{ padding: 40, maxWidth: 800, margin: "0 auto" }}>
      <a
        href="/blogs"
        style={{
          display: "inline-block",
          marginBottom: 20,
          background: "#1E40AF",
          color: "white",
          padding: "10px 18px",
          borderRadius: 8,
          textDecoration: "none",
        }}
      >
        ← Back
      </a>

      <h1 style={{ color: "#1E40AF" }}>{post.title}</h1>

      <p style={{ marginTop: 20, lineHeight: 1.7 }}>{post.body}</p>

      <div
        style={{
          marginTop: 30,
          padding: 20,
          background: "#EFF6FF",
          borderRadius: 10,
          border: "1px solid #93C5FD",
        }}
      >
        <h3 style={{ marginBottom: 10, color: "#1E3A8A" }}>👤 Author Details</h3>
        <p><strong>Name:</strong> {user.name}</p>
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>City:</strong> {user.address.city}</p>
      </div>
    </div>
  );
}
