// app/page.tsx
export default function HomePage() {
  return (
    <main style={{ padding: 40, textAlign: "center" }}>
      <h1 style={{ fontSize: 36, marginBottom: 12, color: "#1E40AF" }}>Welcome</h1>
      <p style={{ marginBottom: 20 }}>This is the starter app. Click below to go to the blog list.</p>
      <a
        href="/blogs"
        style={{
          display: "inline-block",
          background: "#1E40AF",
          color: "#fff",
          padding: "10px 18px",
          borderRadius: 8,
          textDecoration: "none",
          fontWeight: 600
        }}
      >
        Open Blogs →
      </a>
    </main>
  );
}
