export const metadata = {
  title: "Blog Explorer",
  description: "Next.js Blog Explorer Assignment",
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{
        margin: 0,
        fontFamily: "Inter, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial",
        background: "#ffffff",
        color: "#111827"
      }}>
        {children}
      </body>
    </html>
  );
}
