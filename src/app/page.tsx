export default function Home() {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        background: "#FAF5EC",
        color: "#17130E",
        fontFamily: "Georgia, serif",
        textAlign: "center",
        padding: "2rem",
      }}
    >
      <div>
        <h1 style={{ fontSize: "3.5rem", margin: 0 }}>Maree</h1>
        <p style={{ fontStyle: "italic", color: "#7A5230", letterSpacing: 4 }}>
          Spin in Style
        </p>
        <p style={{ fontFamily: "sans-serif", fontSize: "0.9rem", marginTop: "1.5rem" }}>
          The full Maree boutique is served by the Express app —
          <br />
          see <code>/api/health</code> for the API, or open the Vite frontend.
        </p>
      </div>
    </main>
  );
}
