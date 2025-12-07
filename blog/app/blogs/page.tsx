// app/blogs/page.tsx
export const dynamic = "force-dynamic";

async function getBlogs() {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts");
  // simple error handling:
  if (!res.ok) throw new Error("Failed to fetch posts");
  return res.json();
}

export default async function BlogsPage() {
  const blogs: any[] = await getBlogs();

  return (
    <div style={{ padding: 30, maxWidth: 980, margin: "0 auto" }}>
      <h1 style={{ textAlign: "center", color: "#0f172a", fontSize: 32, marginBottom: 20 }}>
        📘 Blog Explorer
      </h1>

      <p style={{ textAlign: "center", color: "#374151", marginBottom: 22 }}>
        Example posts fetched from JSONPlaceholder API. Click Read More to open details.
      </p>

      <div>
        {blogs.map((blog) => (
          <article
            key={blog.id}
            style={{
              background: "#F8FAFF",
              padding: 18,
              marginTop: 16,
              borderRadius: 10,
              border: "1px solid #E6EEF9",
              boxShadow: "0 6px 20px rgba(10, 20, 40, 0.04)"
            }}
          >
            <h2 style={{ margin: "0 0 8px 0", color: "#0b3a8a" }}>{blog.title}</h2>

            <p style={{ margin: "0 0 12px 0", color: "#334155" }}>
              {String(blog.body).slice(0, 120)}...
            </p>

            <a
              href={`/blogs/${blog.id}`}
              style={{
                display: "inline-block",
                background: "#0b63ff",
                color: "#fff",
                padding: "8px 14px",
                borderRadius: 8,
                textDecoration: "none",
                fontWeight: 600
              }}
            >
              Read More →
            </a>
          </article>
        ))}
      </div>
    </div>
  );
}
